/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import React from "react";
import HeaderComponent from "../components/Header.component";
import { useCart } from "../context/CartContext";
import { IoCloseOutline } from "react-icons/io5";

import EmptyCartImage from '../assets/images/empty-image.png';

const CartView: React.FC = () => {

     const { loadCartItems, cartItemCount, cartItems, cartItemsIsLoading, total } = useCart();

     const [quantity, setQuantity] = React.useState<number>(1);

     React.useEffect(() => {
          loadCartItems();
     }, []);

     return (
          <>
               <HeaderComponent />

               <div className="container hidden lg:block mx-auto px-4 sm:px-6 lg:px-8 py-10">

                    <h1 className="text-xl font-inter-medium">Shopping cart</h1>
                    <p className="text-sm text-gray-600">Take a moment to review products in your cart.</p>

                    {cartItemCount !== 0 && (
                         <p className="mt-6">You currently have {cartItemCount} items in your cart.</p>
                    )}

                    {!cartItemsIsLoading && cartItemCount === 0 && (
                         <div className="col-span-full flex flex-col items-center py-10">
                              <img src={EmptyCartImage} className="w-80 mb-5" />
                              <h2 className="text-lg font-inter-medium">Your cart is currently empty.</h2>
                              <p className="text-gray-600 mt-1">You may check out all the available products and buy some in the shop.</p>
                              <button className="bg-[#212121] text-white text-xs px-4 py-2 rounded-full mt-2">RETURN TO SHOP</button>
                         </div>
                    )}

                    <div className="grid lg:grid-cols-12 gap-4 py-7">
                         <div className="lg:col-span-9 gap-2 flex flex-col">

                              <div className="grid lg:grid-cols-2 gap-2">

                                   {cartItemsIsLoading && (
                                        Array.from({ length: 4 }).map((_, index) => (
                                             <div key={index} className="border p-3 border-gray-200 rounded-lg">
                                                  <div className="flex items-start gap-3">
                                                       <div className="animate-pulse w-40 h-30 bg-gray-100 rounded-md" />
                                                       <div className="w-full">
                                                            <div className="animate-pulse w-3/4 h-4 bg-gray-100 rounded-md mb-2" />
                                                            <div className="animate-pulse w-1/2 h-4 bg-gray-100 rounded-md mb-2" />
                                                            <div className="animate-pulse w-1/4 h-4 bg-gray-100 rounded-md" />
                                                            <div className="w-full mt-6.5">
                                                                 <div className="flex justify-between">
                                                                      <div className="animate-pulse w-20 h-7 bg-gray-100 rounded" />
                                                                      <div className="ml-3 animate-pulse w-20 h-7 bg-gray-100 rounded" />
                                                                 </div>
                                                            </div>
                                                       </div>
                                                  </div>
                                             </div>
                                        ))
                                   )}

                                   {cartItems.map((item, index) => (

                                        <div key={index} className="border p-3 border-gray-200 rounded-lg relative">
                                             <div className="flex items-start gap-3">
                                                  <img src={"http://localhost:5000\\sound-crafters\\api\\v1\\" + item.imageUrl} alt={item.title} className="w-40 h-30 object-cover rounded-md" />

                                                  <IoCloseOutline className="absolute top-3 right-3 text-3xl bg-red-100 text-red-500 rounded-full p-1.5 cursor-pointer" />

                                                  <div className="w-full">

                                                       <h3 className="text-md font-inter-medium">{item.title}</h3>
                                                       <p className="text-sm text-gray-600 uppercase">{item.description}</p>
                                                       <div className="flex items-center gap-2 mt-2">
                                                            <p className="bg-gray-100 px-2 py-1 rounded-md text-xs">{item.brandName}</p>
                                                            <p className="bg-gray-100 px-2 py-1 rounded-md text-xs">{item.categoryName}</p>
                                                       </div>

                                                       <div className='mt-3 flex items-end justify-between'>

                                                            <div className='flex items-center'>
                                                                 <button onClick={() => { if (item.quantity > 1) setQuantity(item.quantity - 1) }} className="w-10 h-10 border border-gray-200 text-[15px] rounded-l-lg flex items-center justify-center cursor-pointer">-</button>
                                                                 <input
                                                                      id="quantity"
                                                                      name="quantity"
                                                                      min="1"
                                                                      value={item.quantity}
                                                                      disabled
                                                                      className="w-10 h-10 text-[14px] border-t border-b border-gray-200 text-center focus:outline-none"
                                                                 />
                                                                 <button onClick={() => setQuantity(item.quantity + 1)} className="w-10 h-10 border border-gray-200 text-[15px] rounded-r-lg flex items-center justify-center cursor-pointer">+</button>
                                                            </div>

                                                            <p className="font-inter-bold text-[15px]">LKR {item.price.toLocaleString()}</p>

                                                       </div>
                                                  </div>
                                             </div>
                                        </div>
                                   ))}

                              </div>

                         </div>

                         {cartItemCount > 0 && (

                              <div className="lg:col-span-3 border border-gray-200 p-5 rounded-lg relative">

                                   {cartItemsIsLoading && (
                                        <div className="mb-5">

                                             <div className="animate-pulse w-30 h-6 bg-gray-100" />
                                             <div className="animate-pulse w-full h-3 bg-gray-100 mt-5" />
                                             <div className="animate-pulse w-70 h-3 bg-gray-100 mt-2" />

                                             <div className="animate-pulse w-full h-10 mt-3 bg-gray-100 rounded-full" />

                                             <hr className="my-3 text-gray-200" />

                                        </div>
                                   )}

                                   {cartItemsIsLoading && (
                                        <>
                                             <div className="flex flex-col gap-3">

                                                  <div className="flex justify-between">
                                                       <div className="animate-pulse w-40 h-7 bg-gray-100 rounded" />
                                                       <div className="animate-pulse w-20 h-7 bg-gray-100 rounded" />
                                                  </div>

                                                  <div className="flex justify-between">
                                                       <div className="animate-pulse w-40 h-7 bg-gray-100 rounded" />
                                                       <div className="animate-pulse w-20 h-7 bg-gray-100 rounded" />
                                                  </div>

                                                  <div className="flex justify-between">
                                                       <div className="animate-pulse w-40 h-7 bg-gray-100 rounded" />
                                                       <div className="animate-pulse w-20 h-7 bg-gray-100 rounded" />
                                                  </div>

                                             </div>

                                             <div className="absolute bottom-5 left-5 right-5 bg-gray-100 animate-pulse p-5 rounded-full" />
                                        </>
                                   )}


                                   {!cartItemsIsLoading && cartItemCount > 0 && (
                                        <div className="mb-5 min-h-[450px]">

                                             <div>
                                                  <h2 className="text-lg font-inter-medium">Discount Code</h2>
                                                  <p className="text-sm text-gray-600 mt-1">Apply your coupon to reduce the total price instantly.</p>
                                                  <input type="text" placeholder="M56562" className="w-full p-3 px-4 mt-3 border border-gray-300 rounded-full" />
                                             </div>

                                             <div className="h-0.5 border my-6 border-gray-200" />

                                             <h2 className="text-lg font-inter-medium mt-4">Order Summary</h2>
                                             <p className="text-sm text-gray-600">Shipping and taxes calculated at checkout.</p>

                                             <div className="mt-5 flex justify-between items-center">
                                                  <span className="font-inter-medium">Total</span>
                                                  <span className="font-inter-medium">
                                                       LKR {total.toLocaleString()}
                                                  </span>
                                             </div>
                                             <div className="mt-3 flex justify-between items-center">
                                                  <span className="font-inter-medium">Delivery fee</span>
                                                  <span className="font-inter-medium">
                                                       LKR {500}
                                                  </span>
                                             </div>
                                             <div className="mt-3 flex justify-between items-center">
                                                  <span className="font-inter-medium">Tax (10%)</span>
                                                  <span className="font-inter-medium">
                                                       LKR {(total * 0.1).toLocaleString()}
                                                  </span>
                                             </div>

                                             <div className="my-6 border border-gray-200" />

                                             <div className="mt-3 flex justify-between items-center">
                                                  <span className="font-inter-medium">Subtotal</span>
                                                  <span className="font-inter-medium">
                                                       LKR {(total * 1.1 + 500).toLocaleString()}
                                                  </span>
                                             </div>

                                             <button className="absolute bottom-5 left-5 right-5 bg-[#212121] text-white py-3 rounded-full text-sm font-inter-medium">
                                                  Proceed to Checkout
                                             </button>
                                        </div>

                                   )}

                              </div>
                         )}

                    </div>
               </div>
          </>
     );
}

export default CartView;