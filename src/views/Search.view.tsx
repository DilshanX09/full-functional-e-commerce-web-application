import React from 'react';
import { MdOutlineKeyboardArrowDown } from 'react-icons/md';
import HeaderComponent from '../components/Header.component';
import BreadcrumbsComponent from '../components/Breadcrumbs.component';
import FooterComponent from '../components/Footer.component';
import BrandsComponent from '../components/Brands.component';
import NewsLattersComponent from '../components/Newsletters.component';
import ProductCardComponent from '../components/ProductCard.component';
import type { Product } from '../types/Product.type';
import type { Brand, Category, Condition } from '../types/MetaInformation.type';
import FilterCheckbox from '../components/html-tag-component/FilterCheckbox.component';
import { useNavigate, useParams } from 'react-router-dom';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import ToastComponent from '../components/Toast.component';

const formatPrice = (price: number) => {
     return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

const SearchView: React.FC = () => {

     const navigate = useNavigate();
     const { page } = useParams<{ page: string }>();

     const [selectedCategories, setSelectedCategories] = React.useState<string[]>([]);
     const [selectedStock, setSelectedStock] = React.useState<string[]>([]);
     const [selectedConditions, setSelectedConditions] = React.useState<string[]>([]);
     const [selectedBrands, setSelectedBrands] = React.useState<string[]>([]);
     const [priceRange, setPriceRange] = React.useState<[number, number]>([0, 1000000]);
     const [sortBy, setSortBy] = React.useState<'default' | 'price_low' | 'price_high' | 'newest'>('default');

     const [brands, setBrands] = React.useState<Brand[]>([]);
     const [categories, setCategories] = React.useState<Category[]>([]);
     const [conditions, setConditions] = React.useState<Condition[]>([]);

     const [productsIsLoading, setProductsIsLoading] = React.useState<boolean>(false);
     const [metaInformationIsLoading, setMetaInformationIsLoading] = React.useState<boolean>(false);
     const [products, setProducts] = React.useState<Product[]>([]);

     React.useEffect(() => {
          if (page) setCurrentPage(Number(page));
          return () => setCurrentPage(1);
     }, [page]);

     const fetchProducts = async () => {
          setProductsIsLoading(true);
          await fetch('/api/products/get-all-products')
               .then(response => {
                    if (response.ok) return response.json();
                    throw new Error('Failed to fetch products');
               })
               .then(data => {
                    if (data.status) setProducts(data.products);
                    return;
               })
               .catch((error) => console.error('Failed to load products', error))
               .finally(() => setProductsIsLoading(false));
     }

     const fetchProductMetaInformation = async () => {
          setMetaInformationIsLoading(true);
          await fetch('/api/products/meta-information')
               .then(response => {
                    if (response.ok) return response.json();
                    else throw new Error('Network response was not ok.');
               })
               .then(data => {
                    if (data.status) {
                         if (data.brands) setBrands(data.brands);
                         if (data.categories) setCategories(data.categories);
                         if (data.conditions) setConditions(data.conditions);
                         return;
                    }
               })
               .catch(error => { console.log(error); })
               .finally(() => setMetaInformationIsLoading(false));
     }

     React.useEffect(() => {
          fetchProducts();
          fetchProductMetaInformation();
     }, []);

     const productsSearch = async () => {

          setProductsIsLoading(true);
          const params = new URLSearchParams(window.location.search);

          const payload = {
               categories: selectedCategories,
               stock: selectedStock,
               conditions: selectedConditions,
               brands: selectedBrands,
               priceRange,
               sortBy,
               query: params.get('query')?.replaceAll('-', ' ')
          }

          await fetch('/api/products/advanced-search', {
               'method': 'POST',
               'headers': { 'Content-Type': 'application/json' },
               'body': JSON.stringify(payload)
          })
               .then(response => {
                    if (response.ok) return response.json();
                    else throw new Error('Failed to fetch products');
               })
               .then(data => {
                    if (data.status) setProducts(data.products);
                    return;
               })
               .catch(error => console.error('Error fetching products:', error))
               .finally(() => setProductsIsLoading(false));

     }

     const itemsPerpage: number = 25;
     const [currentPage, setCurrentPage] = React.useState<number>(1);
     const totalPages: number = Math.ceil(products.length / itemsPerpage);
     const start: number = (currentPage - 1) * itemsPerpage;
     const paginatedProducts: Product[] = products.slice(start, start + itemsPerpage);

     const handlePageChange = (page: number) => {
          setCurrentPage(page);
          window.scrollTo(280, 280);
          const params = new URLSearchParams(window.location.search);
          navigate('/products/search/' + page + '/?' + params.toString());
     }

     const [expandedSections, setExpandedSections] = React.useState<{
          categories: boolean;
          stock: boolean;
          price: boolean;
          condition: boolean;
          brands: boolean;
     }>({ categories: true, stock: true, price: true, condition: true, brands: true });

     const toggleSection = (section: 'categories' | 'stock' | 'price' | 'condition' | 'brands') => {
          setExpandedSections(prev => ({
               ...prev,
               [section]: !prev[section]
          }));
     };

     const toggleCategory = (category: string) => {
          setSelectedCategories(prev =>
               prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category]
          );
     };

     const toggleBrand = (brand: string) => {
          setSelectedBrands(prev =>
               prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
          );
     }

     const toggleStock = (stock: string) => {
          setSelectedStock(prev =>
               prev.includes(stock) ? prev.filter(s => s !== stock) : [...prev, stock]
          );
     };

     const toggleCondition = (condition: string) => {
          setSelectedConditions(prev =>
               prev.includes(condition) ? prev.filter(c => c !== condition) : [...prev, condition]
          );
     };

     const hasActiveFilters = selectedCategories.length > 0 || selectedStock.length > 0 || selectedConditions.length > 0 || selectedBrands.length > 0 || (priceRange[0] !== 0 || priceRange[1] !== 1000000);

     const getActiveFilters = () => {

          const filters: Array<{ label: string, type: 'category' | 'stock' | 'condition' | 'price' | 'brand', value: string }> = [];

          selectedCategories.forEach(c => {
               filters.push({
                    label: c.charAt(0).toUpperCase() + c.slice(1),
                    type: 'category',
                    value: c
               });
          });

          selectedStock.forEach(s => {
               filters.push({
                    label: s === 'in_stock' ? 'In Stock' : 'Out of Stock',
                    type: 'stock',
                    value: s
               });
          });

          selectedConditions.forEach(c => {
               filters.push({
                    label: c.charAt(0).toUpperCase() + c.slice(1),
                    type: 'condition',
                    value: c
               });
          });

          selectedBrands.forEach(b => {
               filters.push({
                    label: b.charAt(0).toUpperCase() + b.slice(1),
                    type: 'brand',
                    value: b
               });
          });

          if (priceRange[0] !== 0 || priceRange[1] !== 1000000) {
               filters.push({
                    label: `LKR ${formatPrice(priceRange[0])} - LKR ${formatPrice(priceRange[1])}`,
                    type: 'price',
                    value: 'price'
               });
          }

          return filters;
     };

     const removeFilter = (type: 'category' | 'stock' | 'condition' | 'price' | 'brand', value: string) => {
          if (type === 'category') {
               setSelectedCategories(prev => prev.filter(c => c !== value));
          } else if (type === 'stock') {
               setSelectedStock(prev => prev.filter(s => s !== value));
          } else if (type === 'condition') {
               setSelectedConditions(prev => prev.filter(c => c !== value));
          } else if (type === 'brand') {
               setSelectedBrands(prev => prev.filter(b => b !== value));
          } else if (type === 'price') {
               setPriceRange([0, 1000000]);
          }
     };

     return (

          <div className="bg-white min-h-screen w-full overflow-x-hidden">

               <HeaderComponent />

               <ToastComponent />

               <div className="bg-[#f9f9f9] py-6">
                    <div className="container mx-auto px-4 lg:px-8">
                         <div className="flex items-center justify-between">
                              <h2 className="font-inter-medium text-lg sm:text-2xl text-black">SHOP</h2>
                              <BreadcrumbsComponent list={[{ label: 'Home', href: '/' }, { label: 'Search' }]} />
                         </div>
                    </div>
               </div>

               <div className="container mx-auto px-4 lg:px-8 py-8">
                    <div className="flex flex-col lg:flex-row gap-8">

                         <aside className="w-full lg:w-70 shrink-0">

                              {metaInformationIsLoading && (
                                   <div className='animate-pulse'>
                                        {Array.from({ length: 5 }).map((_, index) => (
                                             <div key={index} className="h-13 bg-gray-100 rounded-md mb-2"></div>
                                        ))}
                                   </div>
                              )}

                              {!metaInformationIsLoading && (

                                   <div className="sticky top-4">

                                        <div>
                                             <h3 className="font-inter-bold text-lg sm:text-2xl text-black mb-1">FILTER BY</h3>
                                             <div className="h-1 w-14 bg-black mb-10" />
                                        </div>

                                        <div>
                                             <button
                                                  onClick={() => toggleSection('categories')}
                                                  className="w-full flex py-3 border-b border-[#e4e4e4] items-center justify-between hover:text-black transition-colors cursor-pointer"
                                             >
                                                  <h4 className="font-inter-regular text-base text-[#777777]">Categories</h4>
                                                  <MdOutlineKeyboardArrowDown
                                                       className={`w-5 h-5 text-[#777777] transition-transform duration-700 ${expandedSections.categories ? 'rotate-180' : ''}`}
                                                  />
                                             </button>
                                             <div className={`overflow-hidden pb-2 transition-[max-height,opacity] duration-700 ease-in-out ${expandedSections.categories ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}>

                                                  <div className="space-y-3 mt-4">

                                                       {categories.map((category) => (
                                                            <FilterCheckbox
                                                                 key={category.id}
                                                                 label={`${category.name}`}
                                                                 checked={selectedCategories.includes(category.name)}
                                                                 onChange={() => toggleCategory(category.name)}
                                                            />
                                                       ))}

                                                  </div>
                                             </div>
                                        </div>

                                        <div>
                                             <button
                                                  onClick={() => toggleSection('brands')}
                                                  className="w-full flex py-2 border-b border-[#e4e4e4] items-center justify-between hover:text-black transition-colors cursor-pointer"
                                             >
                                                  <h4 className="font-inter-regular text-base text-[#777777]">Brands</h4>
                                                  <MdOutlineKeyboardArrowDown
                                                       className={`w-5 h-5 text-[#777777] transition-transform duration-700 ${expandedSections.brands ? 'rotate-180' : ''}`}
                                                  />
                                             </button>
                                             <div className={`overflow-hidden pb-2 transition-[max-height,opacity] duration-700 ease-in-out ${expandedSections.brands ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}>

                                                  <div className="space-y-3 mt-4">

                                                       {brands.map((brand) => (
                                                            <FilterCheckbox
                                                                 key={brand.id}
                                                                 label={`${brand.name}`}
                                                                 checked={selectedBrands.includes(brand.name)}
                                                                 onChange={() => toggleBrand(brand.name)}
                                                            />
                                                       ))}

                                                  </div>
                                             </div>
                                        </div>

                                        <div>
                                             <button
                                                  onClick={() => toggleSection('stock')}
                                                  className="w-full py-3 border-b border-[#e4e4e4] flex items-center justify-between hover:text-black transition-colors cursor-pointer"
                                             >
                                                  <h4 className="font-inter-regular text-base text-[#777777]">Stock</h4>
                                                  <MdOutlineKeyboardArrowDown
                                                       className={`w-5 h-5 text-[#777777] transition-transform duration-700 ${expandedSections.stock ? 'rotate-180' : ''}`}
                                                  />
                                             </button>
                                             <div className={`overflow-hidden mb-2 transition-[max-height,opacity] duration-700 ease-in-out ${expandedSections.stock ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}>
                                                  <div className="space-y-3 mt-4">

                                                       <FilterCheckbox
                                                            label="Available"
                                                            checked={selectedStock.includes('in_stock')}
                                                            onChange={() => toggleStock('in_stock')}
                                                       />

                                                  </div>
                                             </div>
                                        </div>

                                        <div>
                                             <button
                                                  onClick={() => toggleSection('condition')}
                                                  className="w-full py-3 border-b border-[#e4e4e4] flex items-center justify-between hover:text-black transition-colors cursor-pointer"
                                             >
                                                  <h4 className="font-inter-regular text-base text-[#777777]">Condition</h4>
                                                  <MdOutlineKeyboardArrowDown
                                                       className={`w-5 h-5 text-[#777777] transition-transform duration-700 ${expandedSections.condition ? 'rotate-180' : ''}`}
                                                  />
                                             </button>
                                             <div className={`overflow-hidden pb-2 transition-[max-height,opacity] duration-700 ease-in-out ${expandedSections.condition ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}>
                                                  <div className="space-y-3 mt-4">


                                                       {conditions.map((condition) => (
                                                            <FilterCheckbox
                                                                 key={condition.id}
                                                                 label={`${condition.value}`}
                                                                 checked={selectedConditions.includes(condition.value)}
                                                                 onChange={() => toggleCondition(condition.value)}
                                                            />
                                                       ))}

                                                  </div>
                                             </div>
                                        </div>

                                        <div className="mb-2">
                                             <button
                                                  onClick={() => toggleSection('price')}
                                                  className="w-full py-3 border-b border-[#e4e4e4] flex items-center justify-between hover:text-black transition-colors cursor-pointer mb-4"
                                             >
                                                  <h4 className="font-inter-regular text-base text-[#777777]">Price</h4>
                                                  <MdOutlineKeyboardArrowDown
                                                       className={`w-5 h-5 text-[#777777] transition-transform duration-700 ${expandedSections.price ? 'rotate-180' : ''}`}
                                                  />
                                             </button>
                                             <div className={`overflow-hidden transition-[max-height,opacity] duration-700 ease-in-out ${expandedSections.price ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}>
                                                  <div>
                                                       <p className="font-inter-regular text-sm text-black mb-4">
                                                            LKR {formatPrice(priceRange[0])} - LKR {formatPrice(priceRange[1])}
                                                       </p>
                                                       <div className="relative w-full mb-3">

                                                            <div className="relative h-5 w-full">

                                                                 <div className="absolute top-1/2 -translate-y-1/2 w-full h-1 bg-[#33363F] rounded-full" />

                                                                 <input
                                                                      type="range"
                                                                      min={0}
                                                                      max={1000000}
                                                                      step={1000}
                                                                      value={priceRange[0]}
                                                                      onChange={(e) => {
                                                                           const newMin = Number(e.target.value);
                                                                           if (newMin < priceRange[1]) {
                                                                                setPriceRange([newMin, priceRange[1]]);
                                                                           }
                                                                      }}
                                                                      className="absolute top-0 left-0 w-full h-5 appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#33363F] [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow-md [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:appearance-none [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-[#33363F] [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:shadow-md"
                                                                      style={{ zIndex: priceRange[0] > 0 ? 0 : 3 }}
                                                                 />

                                                                 {/* Max range input */}
                                                                 <input
                                                                      type="range"
                                                                      min={0}
                                                                      max={1000000}
                                                                      step={1000}
                                                                      value={priceRange[1]}
                                                                      onChange={(e) => {
                                                                           const newMax = Number(e.target.value);
                                                                           if (newMax > priceRange[0]) {
                                                                                setPriceRange([priceRange[0], newMax]);
                                                                           }
                                                                      }}
                                                                      className="absolute top-0 left-0 w-full h-5 appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#33363F] [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow-md [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:appearance-none [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-[#33363F] [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:shadow-md"
                                                                      style={{ zIndex: priceRange[1] < 1000000 ? 5 : 3 }}
                                                                 />
                                                            </div>
                                                       </div>
                                                  </div>
                                             </div>
                                        </div>

                                        <button onClick={productsSearch} className='bg-[#212121] text-white px-4 py-2 rounded'>FILTER</button>

                                   </div>
                              )}

                         </aside>

                         <div className="flex-1">

                              <p className="font-inter-regular text-[15px] text-[grey] mb-6 leading-relaxed">
                                   Discover premium audio systems engineered for crystal-clear sound quality. Browse speakers, amplifiers, and accessories from top brands with expert recommendations and competitive pricing today.</p>

                              {hasActiveFilters && (
                                   <div className="mb-10 mt-8 rounded-lg">
                                        <div className="flex items-center gap-2 flex-wrap">
                                             {getActiveFilters().map((filter, index) => (
                                                  <div
                                                       key={index}
                                                       className="bg-[#33363F] text-white px-3 py-1.5 rounded-full flex items-center gap-2 group hover:bg-[#4a4d57] transition-colors"
                                                  >
                                                       <span className="font-inter-regular text-[14px] pl-1 pb-1">{filter.label}</span>
                                                       <button
                                                            onClick={() => removeFilter(filter.type, filter.value)}
                                                            className="hover:bg-white/20 rounded-full p-0.5 transition-colors"
                                                            aria-label={`Remove ${filter.label} filter`}
                                                       >
                                                            <svg className="w-3 h-3" fill="none" viewBox="0 0 12 12">
                                                                 <path d="M3 3L9 9M9 3L3 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                                                            </svg>
                                                       </button>
                                                  </div>
                                             ))}
                                        </div>
                                   </div>
                              )}

                              <div className="flex flex-col sm:flex-row items-center sm:items-center justify-between gap-4 mb-5">

                                   {productsIsLoading && (
                                        <div className="h-7 w-40 bg-gray-200 rounded-md animate-pulse"></div>
                                   )}

                                   {!productsIsLoading && (
                                        <p className="font-inter-regular text-base text-[#020202]">
                                             There are {products.length} products.
                                        </p>
                                   )}

                                   {productsIsLoading && (
                                        <div className="h-7 w-40 bg-gray-200 rounded-md animate-pulse"></div>
                                   )}

                                   {!productsIsLoading && (
                                        <div className='bg-gray-100 px-2 py-2 rounded-full'>
                                             <select className='bg-transparent outline-none font-inter-regular text-neutral-700' value={sortBy} onChange={(e) => setSortBy(e.target.value as 'default' | 'price_low' | 'price_high' | 'newest')}>
                                                  <option defaultChecked value="default">Sort by price</option>
                                                  <option value="price_low">Sort by: Price, Low to high</option>
                                                  <option value="price_high">Sort by: Price, High to low</option>
                                                  <option value="newest">Sort by: Newest Arrivals</option>
                                             </select>
                                        </div>
                                   )}

                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-12">
                                   {productsIsLoading && (
                                        Array.from({ length: 10 }).map((_, index) => (
                                             <div key={index} className="animate-pulse bg-white rounded-lg">
                                                  <div className="bg-gray-200 rounded-lg h-70 mb-4" />
                                                  <div className="flex items-center gap-1 mb-3">
                                                       <div className="h-7 bg-gray-200 rounded-md w-16" />
                                                       <div className="h-7 bg-gray-200 rounded-md w-16" />
                                                  </div>
                                                  <div className="h-3 bg-gray-200 rounded-md w-full mb-1" />
                                                  <div className="h-3 bg-gray-200 rounded-md w-full mb-1" />
                                                  <div className="h-3 bg-gray-200 rounded-md w-full mb-3" />
                                                  <div className="h-5 bg-gray-200 rounded-md w-1/2" />
                                             </div>
                                        ))
                                   )}
                              </div>

                              {products.length === 0 && (
                                   <p className="font-inter-regular text-center text-[#020202]">
                                        No products found matching the selected filters.
                                   </p>
                              )}

                              {!productsIsLoading && (
                                   <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-12">
                                        {paginatedProducts.map((product) => (
                                             <ProductCardComponent key={product.id} product={product} />
                                        ))}
                                   </div>
                              )}

                              <Pagination totalPages={totalPages} currentPage={currentPage} onPageChange={(page) => handlePageChange(page)} />

                         </div>
                    </div>
               </div>

               <BrandsComponent />

               <NewsLattersComponent />

               <FooterComponent />

          </div>
     );
}

interface PaginationProps {
     currentPage: number;
     totalPages: number;
     onPageChange: (page: number) => void;
}

const Pagination = ({ currentPage, totalPages, onPageChange }: PaginationProps) => {
     return (
          <div className="flex items-center justify-center gap-2 mt-4">
               <button
                    className="p-3 border border-gray-200 rounded-full"
                    disabled={currentPage === 1}
                    onClick={() => onPageChange(currentPage - 1)}
               >
                    <FiArrowLeft className={`${currentPage === 1 && 'text-gray-400'}`} />
               </button>

               {[...Array(totalPages)].map((_, index) => {
                    const page = index + 1;
                    return (
                         <button
                              key={page}
                              className={`border px-4 py-2 rounded-full border-gray-200 ${currentPage === page && "bg-[#212121] text-white"}`}
                              onClick={() => onPageChange(page)}
                         >
                              {page}
                         </button>
                    );
               })}

               <button
                    className="p-3 border border-y border-r border-gray-200 rounded-full"
                    disabled={currentPage === totalPages}
                    onClick={() => onPageChange(currentPage + 1)}
               >
                    <FiArrowRight className={`${currentPage === totalPages && 'text-gray-400'}`} />
               </button>
          </div>
     );
};
export default SearchView;