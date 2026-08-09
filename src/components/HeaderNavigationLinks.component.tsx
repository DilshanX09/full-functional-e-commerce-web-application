import React from "react";
import type { Product } from "../types/Product.type";
import { FaArrowRightLong } from "react-icons/fa6";
import { IoClose } from "react-icons/io5";
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import { useLocation, useNavigate } from "react-router-dom";
import { useMetaInformation } from "../context/MetaInformationContext";

const NavigationLinks = ({ products }: { products: Product[] }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const navScrollRef = React.useRef<HTMLDivElement | null>(null);
  const isDraggingRef = React.useRef<boolean>(false);
  const [openMenu, setOpenMenu] = React.useState<string | null>(null);

  const { brands, categories, isLoading } = useMetaInformation();
  const isHomeActive = location.pathname === "/";
  const isDealsActive =
    location.pathname === "/" && location.hash === "#special-deals";
  const featuredProducts = React.useMemo(
    () => products.slice(0, 4),
    [products],
  );
  const hasFeaturedProducts = featuredProducts.length > 0;
  const isAnyMenuOpen = openMenu !== null;
  const isShopActive =
    !isAnyMenuOpen && location.pathname.startsWith("/products/search");
  const isCategoriesActive =
    openMenu === "categories" ||
    (!isAnyMenuOpen && location.pathname.startsWith("/products/category"));
  const isProductsActive =
    openMenu === "products" ||
    (!isAnyMenuOpen && location.pathname.startsWith("/product/"));

  const activeTabClass = "bg-neutral-900 text-white shadow-sm shadow-black/10";

  const tabClassName = (isActive: boolean) =>
    `inline-flex items-center rounded-full px-3 py-2 transition-colors duration-200 ${
      isActive ? activeTabClass : "hover:bg-neutral-100"
    }`;
  return (
    <>
      <div className="md:block border-neutral-100 dark:border-neutral-700 my-2">
        <div ref={navScrollRef} className={`container mx-auto px-4`}>
          <div className="inline-flex text-sm font-inter-medium py-5 md:py-4 md:rounded-full">
            <div className="flex items-center space-x-3">
              <nav className="flex items-center cursor-pointer space-x-5 relative">
                <button
                  type="button"
                  onClick={() => navigate("/")}
                  className={tabClassName(isHomeActive)}
                >
                  HOME
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/products/search/1")}
                  className={tabClassName(isShopActive)}
                >
                  SHOP
                </button>
                <div className="relative">
                  <button
                    type="button"
                    onClick={(e) => {
                      if (isDraggingRef.current) {
                        e.preventDefault();
                        return;
                      }
                      e.preventDefault();
                      setOpenMenu(
                        openMenu === "categories" ? null : "categories",
                      );
                    }}
                    className={tabClassName(isCategoriesActive)}
                  >
                    CATEGORIES
                  </button>
                </div>

                <div className="relative">
                  <a
                    href="#"
                    onClick={(e) => {
                      if (isDraggingRef.current) {
                        e.preventDefault();
                        return;
                      }
                      e.preventDefault();
                      setOpenMenu(openMenu === "products" ? null : "products");
                    }}
                    className={tabClassName(isProductsActive)}
                  >
                    PRODUCTS
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => navigate("/#special-deals")}
                  className={tabClassName(isDealsActive)}
                >
                  DEALS
                </button>
              </nav>
            </div>
            {/* <div className="items-center md:hidden text-gray-500 cursor-pointer underline font-inter-medium space-x-2 hidden lg:flex">
              <span
                onClick={() => {
                  window.location.href = "/products/search/1";
                }}
              >
                Deep Search
              </span>
            </div> */}
          </div>
        </div>
      </div>

      <Dialog
        open={openMenu !== null}
        onClose={() => setOpenMenu(null)}
        className="relative z-50"
      >
        <DialogBackdrop
          transition
          className="fixed inset-0 bg-black/20 backdrop-blur-[5px] transition-opacity duration-150 ease-out data-closed:opacity-0"
        />

        <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
          <div className="flex min-h-full items-start justify-center px-4 py-6 sm:px-6 sm:py-8">
            <DialogPanel
              transition
              className="relative mt-20 w-full max-w-5xl overflow-y-auto no-scrollbar rounded-3xl border border-neutral-200 bg-white shadow-xl shadow-black/10 transform-gpu transition-[opacity,transform] duration-150 ease-out data-closed:opacity-0 data-closed:translate-y-2 data-closed:scale-[0.98]"
            >
              <div className="flex items-center justify-between border-b border-neutral-100 px-5 py-4 sm:px-6">
                <div>
                  <DialogTitle className="text-lg font-inter-bold uppercase text-neutral-900">
                    {openMenu === "categories"
                      ? "Browse Categories"
                      : "Latest Products"}
                  </DialogTitle>
                  <p className="text-sm text-neutral-500">
                    {openMenu === "categories"
                      ? "Explore brands, categories and curated collections."
                      : "See the newest products without leaving the page."}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setOpenMenu(null)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 text-neutral-700 transition-colors hover:bg-neutral-100"
                  aria-label="Close modal"
                >
                  <IoClose className="text-xl" />
                </button>
              </div>

              <div className="p-4 sm:p-5">
                {openMenu === "categories" ? (
                  <div className="grid gap-8 lg:grid-cols-5">
                    <div className="lg:col-span-2">
                      <h4 className="text-lg font-inter-bold mb-6 uppercase">
                        All categories
                      </h4>
                      <ul className="text-sm text-neutral-700 space-y-2">
                        {isLoading &&
                          Array.from({ length: 6 }).map((_, index) => (
                            <li
                              key={index}
                              className="h-7 bg-gray-200 animate-pulse rounded-md w-[200px]"
                            />
                          ))}

                        {!isLoading &&
                          categories.map((c) => (
                            <li key={c.name}>
                              <a
                                href="#"
                                className="block rounded-lg px-2 py-1 font-inter-regular transition-colors hover:bg-neutral-100 hover:text-primary"
                              >
                                {c.name}
                              </a>
                            </li>
                          ))}
                      </ul>
                    </div>

                    <div className="lg:col-span-2">
                      <h4 className="text-lg font-inter-bold mb-6 uppercase">
                        Featured Collections
                      </h4>
                      <ul className="text-sm font-inter-regular text-neutral-700 space-y-2">
                        <li>
                          <a
                            href="#"
                            className="block rounded-lg px-2 py-1 transition-colors hover:bg-neutral-100 hover:text-primary"
                          >
                            Studio Essentials
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            className="block rounded-lg px-2 py-1 transition-colors hover:bg-neutral-100 hover:text-primary"
                          >
                            Live Sound
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            className="block rounded-lg px-2 py-1 transition-colors hover:bg-neutral-100 hover:text-primary"
                          >
                            Podcasting
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            className="block rounded-lg px-2 py-1 transition-colors hover:bg-neutral-100 hover:text-primary"
                          >
                            Home Recording
                          </a>
                        </li>
                      </ul>
                    </div>

                    <div className="lg:col-span-1 pb-4">
                      <h4 className="text-sm font-inter-medium mb-3 uppercase">
                        Top Brands
                      </h4>
                      <div className="flex flex-wrap font-inter-medium gap-2">
                        {isLoading &&
                          Array.from({ length: 6 }).map((_, index) => (
                            <div
                              key={index}
                              className="h-8 bg-gray-200 animate-pulse rounded-md w-18"
                            />
                          ))}

                        {!isLoading &&
                          brands.map((item, index) => (
                            <a
                              key={index}
                              href="#"
                              className="rounded-full border border-neutral-200 bg-white px-3 py-2 uppercase transition-colors hover:bg-neutral-900 hover:text-white"
                            >
                              {item.name}
                            </a>
                          ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    {isLoading && (
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                        {Array.from({ length: 4 }).map((_, index) => (
                          <div
                            key={index}
                            className="rounded-2xl border border-gray-200 p-3"
                          >
                            <div className="h-32 bg-gray-200 animate-pulse rounded-xl" />
                            <div className="h-5 bg-gray-200 animate-pulse rounded-md w-2/3 mt-4" />
                            <div className="h-4 bg-gray-200 animate-pulse rounded-md w-full mt-2" />
                            <div className="h-4 bg-gray-200 animate-pulse rounded-md w-1/2 mt-2" />
                          </div>
                        ))}
                      </div>
                    )}

                    {!isLoading && hasFeaturedProducts && (
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                        {featuredProducts.map((p) => (
                          <a
                            key={p.id}
                            href="#"
                            className="group rounded-2xl border border-gray-200 bg-white p-3 transition-colors hover:border-neutral-300 hover:bg-neutral-50"
                          >
                            <div className="overflow-hidden rounded-xl bg-neutral-50">
                              <img
                                loading="lazy"
                                decoding="async"
                                className="h-32 w-full object-cover"
                                src={
                                  import.meta.env.VITE_IMAGE_BASE_URL +
                                  p.imageUrls?.[0]
                                }
                                alt={p.title}
                              />
                            </div>

                            <div className="mt-4 text-sm">
                              <div className="text-neutral-900 font-inter-medium text-base line-clamp-1">
                                {p.title}
                              </div>
                              <div className="text-neutral-600 uppercase text-[12px] mt-1 line-clamp-2 min-h-8">
                                {p.description}
                              </div>
                              <div className="flex flex-wrap gap-2 mt-3">
                                <div className="text-xs inline-flex px-2 py-1 rounded-full font-inter-regular uppercase bg-gray-50 text-gray-600 border border-gray-100">
                                  {p.brandName}
                                </div>
                                <div className="text-xs inline-flex px-2 py-1 rounded-full font-inter-regular uppercase bg-gray-50 text-gray-600 border border-gray-100">
                                  {p.categoryName}
                                </div>
                              </div>
                              <div className="text-[15px] mt-3 text-neutral-800 font-inter-bold">
                                LKR {p.price?.toLocaleString()}
                              </div>
                            </div>
                          </a>
                        ))}
                      </div>
                    )}

                    {!isLoading && !hasFeaturedProducts && (
                      <div className="flex items-center justify-center px-6 py-14 text-center">
                        <div className="max-w-md">
                          <p className="text-lg font-inter-medium text-neutral-900">
                            No featured products available
                          </p>
                          <p className="text-sm text-neutral-500">
                            The catalog did not return any products for this
                            panel yet.
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              setOpenMenu(null);
                              navigate("/products/search/1");
                            }}
                            className="mt-5 inline-flex items-center hover:cursor-pointer gap-2 rounded-full bg-neutral-900 px-4 py-3 text-sm font-inter-medium text-white transition-colors hover:bg-neutral-700"
                          >
                            Browse products <FaArrowRightLong />
                          </button>
                        </div>
                      </div>
                    )}

                    <p className="sm:hidden font-inter-medium mt-6 underline text-sm inline-flex gap-3 items-center">
                      Continue Shopping <FaArrowRightLong />
                    </p>
                  </>
                )}
              </div>
            </DialogPanel>
          </div>
        </div>
      </Dialog>
    </>
  );
};

export default NavigationLinks;
