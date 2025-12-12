import React from 'react';
import type { Product } from '../types/Product.type';
import { FaArrowRightLong } from 'react-icons/fa6';
import { HiOutlineBars3BottomRight } from 'react-icons/hi2';
import { IoClose } from 'react-icons/io5';
import { useNavigate } from 'react-router-dom';
import type { Brand, Category } from '../types/MetaInformation.type';

const HeaderNavigationLinksComponent = ({ products }: { products: Product[] }) => {

     const navigate = useNavigate();
     const navScrollRef = React.useRef<HTMLDivElement | null>(null);
     const isDown = React.useRef<boolean>(false);
     const startX = React.useRef<number>(0);
     const scrollLeft = React.useRef<number>(0);
     const [dragging, setDragging] = React.useState<boolean>(false);
     const isDraggingRef = React.useRef<boolean>(false);

     const menuRef = React.useRef<HTMLDivElement | null>(null);
     const menuButtonRef = React.useRef<HTMLButtonElement | null>(null);
     const productsMenuRef = React.useRef<HTMLDivElement | null>(null);
     const productsButtonRef = React.useRef<HTMLAnchorElement | null>(null);
     const [openMenu, setOpenMenu] = React.useState<string | null>(null);

     const [isLoading, setIsLoading] = React.useState<boolean>(false);
     const [brands, setBrands] = React.useState<Brand[]>([]);
     const [categories, setCategories] = React.useState<Category[]>([]);

     React.useEffect(() => {
          fetchProductMetaInformation();
     }, []);

     const fetchProductMetaInformation = async () => {
          setIsLoading(true);
          await fetch('/api/products/meta-information')
               .then(response => {
                    if (response.ok) return response.json();
                    else throw new Error('Network response was not ok.');
               })
               .then(data => {
                    if (data.status) {
                         if (data.brands) setBrands(data.brands);
                         if (data.categories) setCategories(data.categories);
                         return;
                    }
               })
               .catch(error => {
                    console.log(error);
                    return;
               }).finally(() => setIsLoading(false));
     }

     const onMouseDownNav = (e: React.MouseEvent) => {
          if (!navScrollRef.current) return;
          isDown.current = true;
          isDraggingRef.current = false;
          startX.current = e.pageX - (navScrollRef.current.offsetLeft || 0);
          scrollLeft.current = navScrollRef.current.scrollLeft;
     };

     const onMouseMoveNav = (e: React.MouseEvent) => {
          if (!isDown.current || !navScrollRef.current) return;
          e.preventDefault();
          const x = e.pageX - (navScrollRef.current.offsetLeft || 0);
          const dx = x - startX.current;

          if (!isDraggingRef.current && Math.abs(dx) > 6) {
               isDraggingRef.current = true;
               setDragging(true);
               navScrollRef.current.classList.add('cursor-grabbing');
          }
          if (isDraggingRef.current) {
               const walk = dx * 1;
               navScrollRef.current.scrollLeft = scrollLeft.current - walk;
          }
     };

     const onMouseUpNav = () => {
          isDown.current = false;
          setDragging(false);
          if (navScrollRef.current) navScrollRef.current.classList.remove('cursor-grabbing');
          setTimeout(() => { isDraggingRef.current = false; }, 0);
     };

     const onTouchStartNav = (e: React.TouchEvent) => {
          if (!navScrollRef.current) return;
          isDown.current = true;
          setDragging(true);
          startX.current = e.touches[0].pageX - (navScrollRef.current.offsetLeft || 0);
          scrollLeft.current = navScrollRef.current.scrollLeft;
     };

     const onTouchMoveNav = (e: React.TouchEvent) => {
          if (!isDown.current || !navScrollRef.current) return;
          const x = e.touches[0].pageX - (navScrollRef.current.offsetLeft || 0);
          const walk = (x - startX.current) * 1;
          navScrollRef.current.scrollLeft = scrollLeft.current - walk;
     };

     const onTouchEndNav = () => {
          isDown.current = false;
          setDragging(false);
     };

     React.useEffect(() => {
          const onDocClick = (e: MouseEvent) => {
               const target = e.target as Node;
               if (!openMenu) return;
               if (menuRef.current && menuRef.current.contains(target)) return;
               if (menuButtonRef.current && menuButtonRef.current.contains(target)) return;
               if (productsMenuRef.current && productsMenuRef.current.contains(target)) return;
               if (productsButtonRef.current && productsButtonRef.current.contains(target)) return;
               setOpenMenu(null);
          };
          document.addEventListener('mousedown', onDocClick);
          return () => document.removeEventListener('mousedown', onDocClick);
     }, [openMenu]);

     return (
          <>
               <div className="md:block border-t border-neutral-100 border-b dark:border-neutral-700">
                    <div
                         ref={navScrollRef}
                         onMouseDown={onMouseDownNav}
                         onMouseMove={onMouseMoveNav}
                         onMouseUp={onMouseUpNav}
                         onMouseLeave={onMouseUpNav}
                         onTouchStart={onTouchStartNav}
                         onTouchMove={onTouchMoveNav}
                         onTouchEnd={onTouchEndNav}
                         className={`container no-scrollbar overflow-x-auto mx-auto px-4 sm:px-6 lg:px-8 py-4 ${dragging ? 'cursor-grabbing' : 'cursor-grab'}`}
                    >
                         <div className="flex justify-between items-center text-sm font-inter-medium">
                              <div className="flex items-center space-x-8">
                                   <button className="flex items-center space-x-2 transition-colors">
                                        <HiOutlineBars3BottomRight className='text-2xl mt-1 cursor-pointer' />

                                        <select className='text-[14px] outline-none pr-5 font-inter-regular'>

                                             <option className="text-left">SHOP BY CATEGORY</option>

                                             {categories.map((c, index) => (
                                                  <option key={index} className="text-left">{c.name}</option>
                                             ))}

                                        </select>

                                   </button>
                                   <div className="w-px h-5 bg-neutral-300 dark:bg-neutral-600"></div>
                                   <nav className="flex items-center cursor-pointer space-x-8 relative">

                                        <p onClick={() => navigate('/')}>HOME</p>
                                        <a href="#">SHOP</a>
                                        <div className="relative">
                                             <button ref={menuButtonRef} onClick={(e) => { if (isDraggingRef.current) { e.preventDefault(); return; } e.preventDefault(); setOpenMenu(openMenu === 'categories' ? null : 'categories'); }} className="inline-flex items-center cursor-pointer">
                                                  CATEGORIES
                                             </button>
                                             <div
                                                  ref={menuRef}
                                                  className={`fixed w-full h-screen top-0 border-b border-[#e4e4e4] bg-white lg:border-none lg:mx-0 left-0 z-50 transition-all duration-200 ease-out ${openMenu === 'categories' ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-2 pointer-events-none'}`}>
                                                  <div className="md:grid cursor-pointer mt-10 lg:grid-cols-5 md:gap-6 md:p-6 md:bg-white">

                                                       <IoClose className='text-2xl absolute right-5 top-5'
                                                            onClick={(e) => { if (isDraggingRef.current) { e.preventDefault(); return; } e.preventDefault(); setOpenMenu(openMenu === 'categories' ? null : 'categories'); }}
                                                       />

                                                       <div className='mt-4 md:mt-0 ml-4 md:ml-0'>
                                                            <h4 className="text-lg font-inter-bold mb-6 uppercase">Shop by category</h4>
                                                            <ul className="text-sm text-neutral-700 space-y-2">

                                                                 {isLoading && (
                                                                      Array.from({ length: 6 }).map((_, index) => (
                                                                           <li key={index} className="h-7 bg-gray-200 animate-pulse rounded-md w-[200px]" />
                                                                      ))
                                                                 )}

                                                                 {!isLoading && categories.map((c) => (
                                                                      <li key={c.name}>
                                                                           <a
                                                                                href="#"
                                                                                className="block font-inter-regular hover:text-primary"
                                                                           >
                                                                                {c.name}
                                                                           </a>
                                                                      </li>
                                                                 ))}
                                                            </ul>
                                                       </div>

                                                       <div className='mt-4 md:mt-0 ml-4 md:ml-0'>
                                                            <h4 className="text-lg font-inter-bold mb-6 uppercase">Featured Collections</h4>
                                                            <ul className="text-sm font-inter-regular text-neutral-700 space-y-2">
                                                                 <li><a href="#" className="block hover:text-primary">Studio Essentials</a></li>
                                                                 <li><a href="#" className="block hover:text-primary">Live Sound</a></li>
                                                                 <li><a href="#" className="block hover:text-primary">Podcasting</a></li>
                                                                 <li><a href="#" className="block hover:text-primary">Home Recording</a></li>
                                                            </ul>
                                                       </div>

                                                       <div className='mt-4 md:mt-0 ml-4 md:ml-0 pb-4'>
                                                            <h4 className="text-sm font-inter-medium mb-3 uppercase">Top Brands</h4>
                                                            <div className="flex flex-wrap font-inter-medium gap-1 mb-3">

                                                                 {isLoading && (
                                                                      Array.from({ length: 6 }).map((_, index) => (
                                                                           <div key={index} className="h-8 bg-gray-200 animate-pulse rounded-md w-18" />
                                                                      ))
                                                                 )}

                                                                 {!isLoading && brands.map((item, index) => (
                                                                      <a key={index} href="#" className="px-3 py-2 bg-neutral-100 rounded uppercase">{item.name}</a>
                                                                 ))}

                                                            </div>
                                                       </div>

                                                  </div>
                                             </div>
                                        </div>

                                        <div className="relative">
                                             <a ref={productsButtonRef} href="#" onClick={(e) => { if (isDraggingRef.current) { e.preventDefault(); return; } e.preventDefault(); setOpenMenu(openMenu === 'products' ? null : 'products'); }} className="inline-flex items-center cursor-pointer">
                                                  PRODUCTS
                                             </a>
                                             <div ref={productsMenuRef} className={`fixed cursor-pointer overflow-y-scroll m-0 left-0 top-0 w-full border-b border-[#e4e4e4] h-screen bg-white p-6 z-50 transition-all duration-200 ease-out ${openMenu === 'products' ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-2 pointer-events-none'}`}>

                                                  <IoClose className='text-2xl absolute right-5 top-5'
                                                       onClick={(e) => { if (isDraggingRef.current) { e.preventDefault(); return; } e.preventDefault(); setOpenMenu(openMenu === 'products' ? null : 'products'); }}
                                                  />

                                                  <h4 className="text-xl uppercase font-inter-bold mb-6">Latest products</h4>

                                                  <div className='flex items-center gap-16 overflow-x-auto' onMouseLeave={() => { }}>

                                                       <div className="hidden space-y-3 lg:grid lg:grid-cols-4 lg:gap-2 lg:space-y-0">

                                                            {isLoading && (
                                                                 Array.from({ length: 4 }).map((_, index) => (
                                                                      <div className='flex gap-2' key={index}>
                                                                           <div className="w-40 h-40 bg-gray-200 animate-pulse rounded-md" />
                                                                           <div>
                                                                                <div className="h-5 bg-gray-200 animate-pulse rounded-md w-[100px] mt-2" />
                                                                                <div className="h-6 bg-gray-200 animate-pulse rounded-md w-[200px] mt-1" />
                                                                                <div className='flex items-center gap-1 mt-2'>
                                                                                     <div className="h-5 bg-gray-200 animate-pulse rounded-md w-[45px]" />
                                                                                     <div className="h-5 bg-gray-200 animate-pulse rounded-md w-[45px]" />
                                                                                </div>
                                                                                <div className="h-6 bg-gray-200 animate-pulse rounded-md w-[150px] mt-4" />
                                                                           </div>
                                                                      </div>
                                                                 ))
                                                            )}

                                                            {!isLoading && products.map(p => (
                                                                 <a key={p.id} href="#" className="flex items-center border border-gray-200 rounded-lg">
                                                                      <img className="w-40 h-40 object-cover p-2" src={'http://localhost:5000\\sound-crafters\\api\\v1\\' + p.imageUrls?.[0]} alt={p.title} />
                                                                      <div className="text-sm">
                                                                           <div className="text-neutral-900 font-inter-medium text-lg">{p.title}</div>
                                                                           <div className="text-neutral-600 uppercase text-[13px] mt-1">{p.description}</div>
                                                                           <div className='flex gap-1 items-center'>
                                                                                <div className="text-xs inline-flex px-2 py-1 rounded-md mt-1 font-inter-regular uppercase bg-gray-50 text-gray-600 border border-gray-100">{p.brandName}</div>
                                                                                <div className="text-xs inline-flex px-2 py-1 rounded-md mt-1 font-inter-regular uppercase bg-gray-50 text-gray-600 border border-gray-100">{p.categoryName}</div>
                                                                           </div>
                                                                           <div className="text-[15px] mt-2 text-neutral-800 font-inter-bold">LKR {p.price?.toLocaleString()}</div>
                                                                      </div>
                                                                 </a>
                                                            ))}
                                                       </div>
                                                            
                                                  </div>

                                                  <p className='font-inter-medium mt-4 underline text-lg inline-flex gap-3 items-center'>Continue Shopping <FaArrowRightLong /></p>

                                             </div>
                                        </div>

                                        <a href="#">DEALS</a>

                                   </nav>
                              </div>
                              <div className="items-center md:hidden text-gray-500 cursor-pointer underline font-inter-medium space-x-2 hidden lg:flex">
                                   <span onClick={() => { window.location.href = "/products/search/1" }}>Deep Search</span>
                              </div>
                         </div>
                    </div >
               </div >
          </>
     );
}

export default HeaderNavigationLinksComponent;