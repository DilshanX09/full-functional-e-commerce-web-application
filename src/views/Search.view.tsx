import React, {
  useState,
  useEffect,
  useCallback,
  useRef,
  useMemo,
} from "react";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import HeaderComponent from "../components/Header.component";
import FooterComponent from "../components/Footer.component";
import type { Product } from "../types/Product.type";
import type { Brand, Category, Condition } from "../types/MetaInformation.type";
import FilterCheckbox from "../components/html-tag-component/FilterCheckbox.component";
import { useNavigate, useParams } from "react-router-dom";
import ToastComponent from "../components/Toast.component";
import NewslettersComponent from "../components/Newsletters.component";
import Pagination from "../components/pagination.component";
import ProductCard from "../components/ProductCardV2.component";

const formatPrice = (price: number): string =>
  price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");

type SortBy = "default" | "price_low" | "price_high" | "newest";
type FilterType = "category" | "stock" | "condition" | "price" | "brand";

/**
 * Shimmer sweep animation used inside skeleton cards.
 * Tailwind's `animate-pulse` only fades in/out — this adds a realistic
 * left-to-right highlight sweep on top of the static gray base.
 */
const ShimmerBox = ({
  className = "",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}): React.ReactElement => (
  <div
    className={`relative overflow-hidden bg-gray-100 rounded ${className}`}
    style={style}
  >
    <div
      className="absolute inset-0 -translate-x-full"
      style={{
        background:
          "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.55) 50%, transparent 100%)",
        animation: "shimmer 1.6s ease-in-out infinite",
      }}
    />
  </div>
);

/** Sidebar filter skeleton — mirrors the real sidebar section-by-section. */
const FilterSkeleton = (): React.ReactElement => (
  <div>
    {/* "FILTER BY" title */}
    <div className="mb-10">
      <ShimmerBox className="h-7 w-28 mb-2" />
      <ShimmerBox className="h-1 w-14 rounded-full" />
    </div>

    {/* Five filter sections */}
    {[3, 4, 1, 2, 0].map((checkboxCount, i) => (
      <div key={i} className="mb-2">
        {/* Section header row */}
        <div className="flex justify-between items-center py-3 border-b border-[#e4e4e4]">
          <ShimmerBox
            className="h-4 rounded-md"
            style={{ width: `${70 + i * 14}px` }}
          />
          <ShimmerBox className="h-4 w-4 rounded" />
        </div>

        {/* Checkbox rows — only shown for sections that normally have items */}
        {checkboxCount > 0 && (
          <div className="space-y-3 mt-4 pb-2">
            {Array.from({ length: checkboxCount }).map((_, j) => (
              <div key={j} className="flex items-center gap-2 pl-1">
                <ShimmerBox className="h-4 w-4 rounded" />
                <ShimmerBox
                  className="h-3 rounded-md"
                  style={{ width: `${50 + j * 22}px` }}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    ))}
  </div>
);

/** Single product card skeleton — shimmer image + staggered content lines. */
const ProductCardSkeleton = ({
  index,
}: {
  index: number;
}): React.ReactElement => (
  <div className="bg-white p-3" style={{ animationDelay: `${index * 60}ms` }}>
    {/* Product image area */}
    <ShimmerBox className="rounded-lg mb-4" style={{ height: "180px" }} />

    {/* Badge row */}
    <div className="flex items-center gap-2 mb-3">
      <ShimmerBox className="h-6 w-14 rounded-full" />
      <ShimmerBox className="h-6 w-16 rounded-full" />
    </div>

    {/* Title lines — three lines, each slightly shorter */}
    <div className="space-y-2 mb-3">
      <ShimmerBox className="h-3 rounded-md w-full" />
      <ShimmerBox className="h-3 rounded-md" style={{ width: "85%" }} />
      <ShimmerBox className="h-3 rounded-md" style={{ width: "65%" }} />
    </div>

    {/* Price */}
    <ShimmerBox className="h-5 rounded-md" style={{ width: "40%" }} />
  </div>
);

interface FilterSectionProps {
  label: string;
  expanded: boolean;
  onToggle: () => void;
  children: React.ReactNode;
  className?: string;
}

const FilterSection = ({
  label,
  expanded,
  onToggle,
  children,
  className = "",
}: FilterSectionProps): React.ReactElement => (
  <div className={className}>
    <button
      onClick={onToggle}
      className="w-full flex py-3 border-b border-[#e4e4e4] items-center justify-between hover:text-black transition-colors cursor-pointer"
    >
      <h4 className="font-inter-medium text-base text-black">{label}</h4>
      <MdOutlineKeyboardArrowDown
        className={`w-5 h-5 text-[#777777] transition-transform duration-700 ${
          expanded ? "rotate-180" : ""
        }`}
      />
    </button>
    <div
      className={`overflow-hidden pb-2 transition-[max-height,opacity] duration-700 ease-in-out ${
        expanded ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
      }`}
    >
      <div className="space-y-3 mt-4">{children}</div>
    </div>
  </div>
);

const SearchView = (): React.ReactNode => {
  const navigate = useNavigate();
  const { page } = useParams<{ page: string }>();

  // Stable query derived from URL search params
  const query = useMemo(
    () =>
      new URLSearchParams(window.location.search)
        .get("query")
        ?.replaceAll("-", " ") ?? "",
    // Re-derive only when the search string actually changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [window.location.search],
  );

  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedStock, setSelectedStock] = useState<string[]>([]);
  const [selectedConditions, setSelectedConditions] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([
    0, 1_000_000,
  ]);
  const [debouncedPrice, setDebouncedPrice] = useState<[number, number]>([
    0, 1_000_000,
  ]);
  const [sortBy, setSortBy] = useState<SortBy>("default");

  const [brands, setBrands] = useState<Brand[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [conditions, setConditions] = useState<Condition[]>([]);
  const [products, setProducts] = useState<Product[]>([]);

  // metaReady starts false; flips true once meta fetch completes (success or error).
  // Using a dedicated "ready" flag (not "isLoading") avoids the
  // metaInformationIsLoading true→false transition triggering an extra product fetch.
  const [metaLoading, setMetaLoading] = useState<boolean>(true);
  const [productsLoading, setProductsLoading] = useState<boolean>(true);

  const ITEMS_PER_PAGE = 25;
  const [currentPage, setCurrentPage] = useState<number>(
    page ? Number(page) : 1,
  );
  const totalPages = Math.ceil(products.length / ITEMS_PER_PAGE);
  const paginatedProducts: Product[] = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return products.slice(start, start + ITEMS_PER_PAGE);
  }, [products, currentPage]);

  // Sync URL page param → state
  useEffect(() => {
    setCurrentPage(page ? Number(page) : 1);
  }, [page]);

  const [expandedSections, setExpandedSections] = useState({
    categories: true,
    stock: true,
    price: true,
    condition: true,
    brands: true,
  });

  const toggleSection = useCallback(
    (section: keyof typeof expandedSections) =>
      setExpandedSections((prev) => ({ ...prev, [section]: !prev[section] })),
    [],
  );

  // ── Generic toggle factory (stable, avoids 4 duplicate functions)
  const makeToggle = useCallback(
    (setter: React.Dispatch<React.SetStateAction<string[]>>) =>
      (value: string) =>
        setter((prev) =>
          prev.includes(value)
            ? prev.filter((v) => v !== value)
            : [...prev, value],
        ),
    [],
  );

  // Stable toggle refs that never change identity between renders
  const toggleCategory = useMemo(
    () => makeToggle(setSelectedCategories),
    [makeToggle],
  );
  const toggleBrand = useMemo(
    () => makeToggle(setSelectedBrands),
    [makeToggle],
  );
  const toggleStock = useMemo(() => makeToggle(setSelectedStock), [makeToggle]);
  const toggleCondition = useMemo(
    () => makeToggle(setSelectedConditions),
    [makeToggle],
  );

  useEffect(() => {
    const id = setTimeout(() => setDebouncedPrice(priceRange), 500);
    return () => clearTimeout(id);
  }, [priceRange]);

  // ── Fetch meta (runs once on mount, not per query change)
  useEffect(() => {
    let cancelled = false;

    (async () => {
      setMetaLoading(true);
      try {
        const res = await fetch("/api/products/meta-information", {
      credentials: "include",  });
        if (!res.ok) throw new Error("Network response was not ok.");
        const data = await res.json();
        if (cancelled) return;
        if (data.status) {
          if (data.brands) setBrands(data.brands);
          if (data.categories) setCategories(data.categories);
          if (data.conditions) setConditions(data.conditions);
        }
      } catch (err) {
        if (!cancelled) console.error(err);
      } finally {
        if (!cancelled) setMetaLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []); // intentionally empty — meta never needs re-fetching on query change

  // ── Always-fresh filter snapshot (avoids stale closures in async fetch) ───────
  const filtersRef = useRef({
    selectedCategories,
    selectedStock,
    selectedConditions,
    selectedBrands,
    debouncedPrice,
    sortBy,
    query,
  });

  // Keep ref in sync every render (synchronous, before any effect fires)
  useEffect(() => {
    filtersRef.current = {
      selectedCategories,
      selectedStock,
      selectedConditions,
      selectedBrands,
      debouncedPrice,
      sortBy,
      query,
    };
  });

  // Blocked until meta is done so we don't fire with an empty filter list.
  // Uses AbortController for true in-flight cancellation (cleaner than the
  // `cancelled` flag approach for network requests).
  useEffect(() => {
    if (metaLoading) return;

    const controller = new AbortController();

    (async () => {
      // Only set loading to true if we aren't already loading products
      // This prevents a flicker if productsLoading was initialized to true
      setProductsLoading(true);

      const {
        selectedCategories,
        selectedStock,
        selectedConditions,
        selectedBrands,
        debouncedPrice,
        sortBy,
        query,
      } = filtersRef.current;

      try {
        const res = await fetch("/api/products/advanced-search", {
      credentials: "include",
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            categories: selectedCategories,
            stock: selectedStock,
            conditions: selectedConditions,
            brands: selectedBrands,
            priceRange: debouncedPrice,
            sortBy,
            query,
          }),
          signal: controller.signal,
        });

        if (!res.ok) throw new Error("Failed to fetch products");
        const data = await res.json();
        if (data.status) setProducts(data.products);
      } catch (err: unknown) {
        // AbortError is expected on rapid filter changes — suppress it
        if (err instanceof Error && err.name !== "AbortError") {
          console.error("Error fetching products:", err);
        }
      } finally {
        // Only clear loading if this request wasn't aborted
        if (!controller.signal.aborted) setProductsLoading(false);
      }
    })();

    return () => controller.abort();
  }, [
    metaLoading,
    selectedCategories,
    selectedStock,
    selectedConditions,
    selectedBrands,
    debouncedPrice,
    sortBy,
    query,
  ]);

  const handlePageChange = useCallback(
    (p: number) => {
      setCurrentPage(p);
      window.scrollTo(0, 280);
      const params = new URLSearchParams(window.location.search);
      navigate(`/products/search/${p}/?${params.toString()}`);
    },
    [navigate],
  );

  const hasActiveFilters = useMemo(
    () =>
      selectedCategories.length > 0 ||
      selectedStock.length > 0 ||
      selectedConditions.length > 0 ||
      selectedBrands.length > 0 ||
      priceRange[0] !== 0 ||
      priceRange[1] !== 1_000_000,
    [
      selectedCategories,
      selectedStock,
      selectedConditions,
      selectedBrands,
      priceRange,
    ],
  );

  const activeFilters = useMemo((): Array<{
    label: string;
    type: FilterType;
    value: string;
  }> => {
    const out: Array<{ label: string; type: FilterType; value: string }> = [];

    selectedCategories.forEach((c) =>
      out.push({
        label: c.charAt(0).toUpperCase() + c.slice(1),
        type: "category",
        value: c,
      }),
    );
    selectedStock.forEach((s) =>
      out.push({
        label: s === "in_stock" ? "In Stock" : "Out of Stock",
        type: "stock",
        value: s,
      }),
    );
    selectedConditions.forEach((c) =>
      out.push({
        label: c.charAt(0).toUpperCase() + c.slice(1),
        type: "condition",
        value: c,
      }),
    );
    selectedBrands.forEach((b) =>
      out.push({
        label: b.charAt(0).toUpperCase() + b.slice(1),
        type: "brand",
        value: b,
      }),
    );
    if (priceRange[0] !== 0 || priceRange[1] !== 1_000_000) {
      out.push({
        label: `LKR ${formatPrice(priceRange[0])} - LKR ${formatPrice(priceRange[1])}`,
        type: "price",
        value: "price",
      });
    }
    return out;
  }, [
    selectedCategories,
    selectedStock,
    selectedConditions,
    selectedBrands,
    priceRange,
  ]);

  const removeFilter = useCallback((type: FilterType, value: string): void => {
    switch (type) {
      case "category":
        setSelectedCategories((p) => p.filter((c) => c !== value));
        break;
      case "stock":
        setSelectedStock((p) => p.filter((s) => s !== value));
        break;
      case "condition":
        setSelectedConditions((p) => p.filter((c) => c !== value));
        break;
      case "brand":
        setSelectedBrands((p) => p.filter((b) => b !== value));
        break;
      case "price":
        setPriceRange([0, 1_000_000]);
        break;
    }
  }, []);

  return (
    <>
      <style>{`
        @keyframes shimmer {
          0%   { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
      `}</style>

      <div className="bg-white min-h-screen w-full overflow-x-hidden">
        <HeaderComponent />
        <ToastComponent />

        <div className="container mx-auto px-4 lg:px-8 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            <aside className="w-full lg:w-70 shrink-0">
              {metaLoading ? (
                <FilterSkeleton />
              ) : (
                <div className="sticky top-4">
                  <div>
                    <h3 className="font-inter-bold text-lg sm:text-2xl text-black mb-1">
                      FILTER BY
                    </h3>
                    <div className="h-1 w-14 bg-black mb-10" />
                  </div>

                  <FilterSection
                    label="Categories"
                    expanded={expandedSections.categories}
                    onToggle={() => toggleSection("categories")}
                  >
                    {categories.map((c) => (
                      <FilterCheckbox
                        key={c.id}
                        label={c.name}
                        checked={selectedCategories.includes(c.name)}
                        onChange={() => toggleCategory(c.name)}
                      />
                    ))}
                  </FilterSection>

                  <FilterSection
                    label="Brands"
                    expanded={expandedSections.brands}
                    onToggle={() => toggleSection("brands")}
                  >
                    {brands.map((b) => (
                      <FilterCheckbox
                        key={b.id}
                        label={b.name}
                        checked={selectedBrands.includes(b.name)}
                        onChange={() => toggleBrand(b.name)}
                      />
                    ))}
                  </FilterSection>

                  <FilterSection
                    label="Stock"
                    expanded={expandedSections.stock}
                    onToggle={() => toggleSection("stock")}
                  >
                    <FilterCheckbox
                      label="Available"
                      checked={selectedStock.includes("in_stock")}
                      onChange={() => toggleStock("in_stock")}
                    />
                  </FilterSection>

                  <FilterSection
                    label="Condition"
                    expanded={expandedSections.condition}
                    onToggle={() => toggleSection("condition")}
                  >
                    {conditions.map((c) => (
                      <FilterCheckbox
                        key={c.id}
                        label={c.value}
                        checked={selectedConditions.includes(c.value)}
                        onChange={() => toggleCondition(c.value)}
                      />
                    ))}
                  </FilterSection>

                  <FilterSection
                    label="Price"
                    expanded={expandedSections.price}
                    onToggle={() => toggleSection("price")}
                    className="mb-2"
                  >
                    <p className="font-inter-regular text-sm text-black mb-4">
                      LKR {formatPrice(priceRange[0])} - LKR{" "}
                      {formatPrice(priceRange[1])}
                    </p>
                    <div className="relative w-full mb-3">
                      <div className="relative h-5 w-full">
                        <div className="absolute top-1/2 -translate-y-1/2 w-full h-1 bg-[#33363F] rounded-full" />
                        <input
                          type="range"
                          min={0}
                          max={1_000_000}
                          step={1000}
                          value={priceRange[0]}
                          onChange={(e) => {
                            const v = Number(e.target.value);
                            if (v < priceRange[1])
                              setPriceRange([v, priceRange[1]]);
                          }}
                          className="absolute top-0 left-0 w-full h-5 appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#33363F] [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow-md [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:appearance-none [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-[#33363F] [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:shadow-md"
                          style={{ zIndex: priceRange[0] > 0 ? 0 : 3 }}
                        />
                        <input
                          type="range"
                          min={0}
                          max={1_000_000}
                          step={1000}
                          value={priceRange[1]}
                          onChange={(e) => {
                            const v = Number(e.target.value);
                            if (v > priceRange[0])
                              setPriceRange([priceRange[0], v]);
                          }}
                          className="absolute top-0 left-0 w-full h-5 appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#33363F] [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow-md [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:appearance-none [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-[#33363F] [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:shadow-md"
                          style={{ zIndex: priceRange[1] < 1_000_000 ? 5 : 3 }}
                        />
                      </div>
                    </div>
                  </FilterSection>

                  <p className="text-sm text-gray-500">
                    *Changes to filters are applied automatically.
                  </p>
                </div>
              )}
            </aside>

            {/* ── Product area */}
            <div className="flex-1">
              <p className="font-inter-regular text-[15px] text-[grey] mb-6 leading-relaxed">
                Discover premium audio systems engineered for crystal-clear
                sound quality. Browse speakers, amplifiers, and accessories from
                top brands with expert recommendations and competitive pricing
                today.
              </p>

              {/* Active filter chips */}
              {hasActiveFilters && (
                <div className="mb-10 mt-8 rounded-lg">
                  <div className="flex items-center gap-2 flex-wrap">
                    {activeFilters.map((filter, index) => (
                      <div
                        key={index}
                        className="bg-[#33363F] text-white px-3 pt-2 pb-1 rounded-full flex items-center gap-2 group hover:bg-[#4a4d57] transition-colors"
                      >
                        <span className="font-inter-regular text-[14px] pl-1 pb-1">
                          {filter.label}
                        </span>
                        <button
                          onClick={() =>
                            removeFilter(filter.type, filter.value)
                          }
                          className="hover:bg-white/20 rounded-full p-0.5 transition-colors"
                          aria-label={`Remove ${filter.label} filter`}
                        >
                          <svg
                            className="w-3 h-3"
                            fill="none"
                            viewBox="0 0 12 12"
                          >
                            <path
                              d="M3 3L9 9M9 3L3 9"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                            />
                          </svg>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {query && (
                <p className="font-inter-medium text-2xl text-[#020202] mb-5">
                  Search results for &ldquo;{query}&rdquo;
                </p>
              )}

              {/* Count + sort row */}
              <div className="flex flex-col sm:flex-row items-center sm:items-center justify-between gap-4 mb-5">
                {productsLoading ? (
                  <>
                    <ShimmerBox className="h-7 w-40 rounded-md" />
                    <ShimmerBox className="h-9 w-44 rounded-full" />
                  </>
                ) : (
                  <>
                    <p className="font-inter-regular text-base text-[#020202]">
                      There are {products.length} products.
                    </p>
                    <div className="bg-gray-100 px-2 py-2 rounded-full">
                      <select
                        className="bg-transparent outline-none font-inter-regular text-neutral-700"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as SortBy)}
                      >
                        <option value="default">Sort by price</option>
                        <option value="price_low">
                          Sort by: Price, Low to high
                        </option>
                        <option value="price_high">
                          Sort by: Price, High to low
                        </option>
                        <option value="newest">Sort by: Newest Arrivals</option>
                      </select>
                    </div>
                  </>
                )}
              </div>

              {/* Product grid skeleton — staggered shimmer per card */}
              {productsLoading && (
                <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-12">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <ProductCardSkeleton key={i} index={i} />
                  ))}
                </div>
              )}

              {/* Empty state — only shown when not loading */}
              {!productsLoading && products.length === 0 && (
                <p className="font-inter-regular text-center text-[#020202] mb-20">
                  No products found matching the selected filters.
                </p>
              )}

              {/* Product grid */}
              {!productsLoading && products.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mb-12">
                  {paginatedProducts.map((product) => (
                    <ProductCard product={product} key={product.id} />
                    // <ProductCardComponent key={product.id} product={product} />
                  ))}
                </div>
              )}

              <Pagination
                totalPages={totalPages}
                currentPage={currentPage}
                onPageChange={handlePageChange}
              />
            </div>
          </div>
        </div>

        <div className="mb-30" />
        <NewslettersComponent />
        <FooterComponent />
      </div>
    </>
  );
};

export default SearchView;
