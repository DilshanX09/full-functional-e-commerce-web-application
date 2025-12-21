/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState } from 'react';
import { Lock } from 'lucide-react';
import HeaderComponent from '../components/Header.component';
import FooterComponent from '../components/Footer.component';
import { IoClose } from 'react-icons/io5';
import BreadcrumbsComponent from '../components/Breadcrumbs.component';
import type { UserAddress } from '../types/User.type';
import { useUser } from '../context/UserContext';
import AddressCardComponent from '../components/AddressCard.component';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { toastComponentOptions } from '../util/Toast.options';
import ToastComponent from '../components/Toast.component';
import { IoMdInformationCircleOutline } from 'react-icons/io';
import { useCart } from '../context/CartContext';
import LoadingView from './Loading.view';
import { useMetaInformation } from '../context/MetaInformationContext';
import { isAuthorize } from '../util/Authorize.util';
import EmptyCartImage from '../assets/images/empty-image.png';

const CheckoutView = () => {

     const { userId } = useUser();
     const { provinces, cities } = useMetaInformation();
     const { cartItems, cartItemsIsLoading, total, cartItemCount, refreshCart } = useCart();


     const [pageIsLoading, setPageIsLoading] = React.useState<boolean>(true);

     const [userAddresses, setUserAddresses] = React.useState<UserAddress[]>([]);

     const [addressIsLoading, setAddressIsLoading] = React.useState<boolean>(true);
     const [viewMoreProducts, setViewMoreProducts] = useState<boolean>(false);
     const [agreedToTerms, setAgreedToTerms] = useState<boolean>(false);

     const [newAddressInformation, setNewAddressInformation] = React.useState<UserAddress>({} as UserAddress);


     const handleSubmit = async () => {

          const payload = {
               lineOne: newAddressInformation.lineOne || null,
               lineTwo: newAddressInformation.lineTwo || null,
               provinceId: newAddressInformation.provinceId || 0,
               cityId: newAddressInformation.cityId || 0,
               postalCode: newAddressInformation.postalCode || null,
               mobile: newAddressInformation.mobile || null,
               userId: userId
          }

          await fetch('/api/checkout/process', {
               method: 'POST',
               headers: { 'Content-Type': 'application/json' },
               body: JSON.stringify(payload)
          })
               .then(response => {
                    if (response.ok) return response.json();
                    else throw new Error('Network response was not ok.');
               })
               .then(data => {
                    if (data.status) {
                         toast.success(data.message, toastComponentOptions);
                         loadUserAddresses();
                         refreshCart();
                         return;
                    }
                    else toast.error(data.message, toastComponentOptions);
               })
               .catch(() => toast.error('Internal server error. Please try again later.', toastComponentOptions));
     }

     const loadUserAddresses = async (): Promise<void> => {
          await fetch(`/api/users/addresses/${userId}`)
               .then(response => {
                    if (response.ok) return response.json();
                    else throw new Error('Network response was not ok.');
               })
               .then(data => {
                    if (data.status) {
                         setUserAddresses(data.addresses);
                         setAddressIsLoading(false);
                    } else {
                         toast.error(data.message, toastComponentOptions);
                    }
               })
               .catch(() => {
                    toast.error('Failed to fetch user addresses. Please try again later.', toastComponentOptions);
               });
     }

     React.useEffect(() => {
          setPageIsLoading(true);
          if (isAuthorize()) {
               loadUserAddresses();
               setPageIsLoading(false);
               return;
          } else window.location.href = '/';
     }, [])

     if (pageIsLoading) return <LoadingView />

     return (
          <div className='font-inter-regular'>

               <HeaderComponent />
               <ToastComponent />

               <div className="container mx-auto mt-5 px-10">

                    <div className='bg-gray-50 rounded-md px-4 py-2 inline-block'>
                         <BreadcrumbsComponent
                              list={
                                   [{ label: 'Home', href: '/' },
                                   { label: 'Cart', href: '/users/cart?_frm=checkout' },
                                   { label: 'Checkout', href: '/users/checkout' }]}
                         />
                    </div>

                    <h1 className="text-2xl font-inter-medium mt-5">Checkout</h1>
                    <p className="text-sm text-gray-600">Complete your order securely. All transactions are encrypted and protected.</p>

                    {cartItemCount === 0 && (
                         <div className="col-span-full flex flex-col items-center pb-40 pt-20">
                              <img src={EmptyCartImage} className="w-70 mb-5" />
                              <h2 className="text-xl font-inter-bold">Cannot proceed to checkout, your cart is empty..!</h2>
                              <p className="text-gray-600 mt-1 text-center">You may check out all the available products and buy some in the shop.</p>
                              <Link to="/products/search/1" className='bg-[#212121] cursor-pointer text-white text-xs px-4 py-2 rounded-full mt-2'>
                                   RETURN TO SHOP
                              </Link>
                         </div>
                    )}

                    {cartItemCount !== 0 && (
                         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">

                              <div className="lg:col-span-2 mr-10">

                                   <div className="rounded-2xl animate-fade-in-up">

                                        <h2 className="text-lg font-inter-regular text-slate-900 mb-6 flex items-center gap-2">
                                             Shipping Information
                                        </h2>

                                        <form className="space-y-6">

                                             {addressIsLoading && (
                                                  <div>
                                                       <div className='flex items-center gap-2'>
                                                            <div className='animate-pulse w-[320px] h-[180px] bg-gray-100 rounded-md' />
                                                            <div className='animate-pulse w-[320px] h-[180px] bg-gray-100 rounded-md' />
                                                            <div className='animate-pulse w-[320px] h-[180px] bg-gray-100 rounded-md' />
                                                       </div>
                                                  </div>
                                             )}

                                             {userAddresses.length > 0 && !addressIsLoading && (
                                                  <div className='grid grid-cols-1 md:grid-cols-2 gap-2'>
                                                       {!addressIsLoading &&
                                                            userAddresses.map((address, index) => (
                                                                 <AddressCardComponent
                                                                      key={index}
                                                                      address={address}
                                                                      index={index}
                                                                      className='text-[14px]'
                                                                      editable={false}
                                                                 />
                                                            ))
                                                       }
                                                  </div>
                                             )}

                                             <div className='bg-blue-50 text-blue-400 rounded-md px-3 py-2 text-sm inline-flex'>
                                                  <p className='flex items-center gap-2'>
                                                       <IoMdInformationCircleOutline /> Important: Your order will ship to your default address. Your can update default address go to your profile ,
                                                       <Link to={'/users/profile?tab=addresses'}>
                                                            <span className='underline'>Click here</span>
                                                       </Link>
                                                  </p>
                                             </div>

                                             {userAddresses.length === 0 && !addressIsLoading && (
                                                  <div className='pt-5'>
                                                       <div className='grid grid-cols-2 gap-5'>
                                                            <div>
                                                                 <label className="block text-[15px] font-inter-regular text-gray-700">Address Line 1 <span className='text-red-500'>*</span></label>
                                                                 <input
                                                                      type="text"
                                                                      value={newAddressInformation.lineOne}
                                                                      onChange={(e) => setNewAddressInformation({ ...newAddressInformation, lineOne: e.target.value })}
                                                                      className="mt-1 block w-full border-b border-gray-200 py-1 text-[15px] font-inter-regular outline-none sm:text-sm"
                                                                      placeholder="Street address, P.O. box, company name, c/o"
                                                                 />
                                                            </div>
                                                            <div>
                                                                 <label className="block text-[15px] font-inter-regular text-gray-700">Address Line 2</label>
                                                                 <input
                                                                      type="text"
                                                                      value={newAddressInformation.lineTwo}
                                                                      onChange={(e) => setNewAddressInformation({ ...newAddressInformation, lineTwo: e.target.value })}
                                                                      className="mt-1 block w-full border-b border-gray-200 py-1 text-[15px] font-inter-regular outline-none sm:text-sm"
                                                                      placeholder="Street address, P.O. box, company name, c/o"
                                                                 />
                                                            </div>
                                                       </div>

                                                       <div className='grid grid-cols-2 gap-5 mt-5'>
                                                            <div>
                                                                 <label className="block text-[15px] font-inter-regular text-gray-700">Province <span className="text-red-500">*</span></label>
                                                                 <select
                                                                      value={newAddressInformation.provinceId}
                                                                      onChange={(e) => setNewAddressInformation({ ...newAddressInformation, provinceId: parseInt(e.target.value) })}
                                                                      className="w-full border-b mt-2 font-inter-regular text-[14px] border-gray-200 py-2 text-gray-900 outline-none" >
                                                                      <option value={0} >Select Province</option>
                                                                      {provinces.map((item, index) => (
                                                                           <option value={item.id} key={index} >{item.name}</option>
                                                                      ))}
                                                                 </select>
                                                            </div>
                                                            <div>
                                                                 <label className="block text-[15px] font-inter-regular text-gray-700">City <span className="text-red-500">*</span></label>
                                                                 <select
                                                                      value={newAddressInformation.cityId}
                                                                      onChange={(e) => setNewAddressInformation({ ...newAddressInformation, cityId: parseInt(e.target.value) })}
                                                                      className="w-full border-b mt-2 font-inter-regular text-[14px] border-gray-200 py-2 text-gray-900 outline-none ">
                                                                      <option value={0} >Select City</option>
                                                                      {cities.map((item, index) => (
                                                                           <option value={item.id} key={index} >{item.name}</option>
                                                                      ))}
                                                                 </select>
                                                            </div>
                                                       </div>

                                                       <div className='grid grid-cols-2 gap-5 mt-5'>
                                                            <div>
                                                                 <label className="block text-[15px] font-inter-regular text-gray-700">Postal Code <span className="text-red-500">*</span></label>
                                                                 <input
                                                                      value={newAddressInformation.postalCode}
                                                                      onChange={(e) => setNewAddressInformation({ ...newAddressInformation, postalCode: e.target.value })}
                                                                      type="text"
                                                                      className="mt-1 block w-full border-b border-gray-200 py-1 text-[15px] font-inter-regular outline-none sm:text-sm"
                                                                      placeholder="000000"
                                                                 />
                                                            </div>
                                                            <div>
                                                                 <label className="block text-[15px] font-inter-regular text-gray-700">Mobile <span className="text-red-500">*</span></label>
                                                                 <input
                                                                      value={newAddressInformation.mobile}
                                                                      onChange={(e) => setNewAddressInformation({ ...newAddressInformation, mobile: e.target.value })}
                                                                      type="text"
                                                                      className="mt-1 block w-full border-b border-gray-200 py-1 text-[15px] font-inter-regular outline-none sm:text-sm"
                                                                      placeholder="+00 - 000 - 000"
                                                                 />
                                                            </div>
                                                       </div>
                                                  </div>
                                             )}

                                             <div className='space-y-2'>
                                                  <div className="flex items-center gap-3">
                                                       <input
                                                            type="checkbox"
                                                            id="terms"
                                                            checked={agreedToTerms}
                                                            onChange={(e) => setAgreedToTerms(e.target.checked)}
                                                            className="w-4 h-4 rounded border-1 border-slate-200 accent-[#212121] cursor-pointer"
                                                       />
                                                       <label htmlFor="terms" className="text-[14px] text-slate-600 cursor-pointer">
                                                            I have read and agree to the{' '}
                                                            <a href="#" className="text-blue-600 hover:text-blue-700 underline font-medium">
                                                                 Terms and Conditions
                                                            </a>
                                                       </label>
                                                  </div>
                                             </div>

                                        </form>
                                   </div>
                              </div>

                              <div className="lg:col-span-1 mb-20">

                                   <div className="rounded-2xl animate-slide-in-right sticky top-0">
                                        <h2 className="text-xl font-inter-medium text-slate-900 mb-6">
                                             Check your products ( {cartItemCount} )
                                        </h2>

                                        <div className="space-y-4 mb-6">

                                             {cartItemsIsLoading && (
                                                  <div className='space-y-2'>
                                                       <div className='animate-pulse w-full h-17 bg-gray-50 rounded-md' />
                                                       <div className='animate-pulse w-full h-17 bg-gray-50 rounded-md' />
                                                  </div>
                                             )}

                                             {cartItems.slice(0, 2).map((item, index) => (
                                                  <div
                                                       key={item.cartId}
                                                       className={`flex gap-4 pb-4 border-b border-slate-200 animate-fade-in-up stagger-${index + 3}`}
                                                  >
                                                       <div className="w-16 h-16 bg-slate-100 rounded-xl flex items-center justify-center text-3xl">
                                                            <img src={"http://localhost:5000\\sound-crafters\\api\\v1\\" + item.imageUrl} alt={item.title} className="w-full h-full" />
                                                       </div>
                                                       <div className="flex-1 mt-2">
                                                            <h3 className="font-semibold text-slate-900 mb-1">{item.title}</h3>
                                                            <p className="text-sm text-slate-500">Quantity: {item.quantity}x</p>
                                                       </div>
                                                       <div className="text-right mt-2">
                                                            <p className="font-semibold text-slate-900">LKR {item.price.toLocaleString()}</p>
                                                       </div>
                                                  </div>
                                             ))}

                                        </div>

                                        {cartItemCount > 1 && (
                                             <div className='mb-6' onClick={() => setViewMoreProducts(true)}>
                                                  <p className='text-sm underline cursor-pointer'>View more products..</p>
                                             </div>
                                        )}

                                        <div className="mb-6">
                                             <div>
                                                  <h2 className="text-lg font-inter-medium">Discount Code</h2>
                                                  <input type="text" placeholder="M56562" className="w-full p-3 px-4 mt-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-[#212121]" />
                                             </div>
                                        </div>

                                        <div className="space-y-3 mb-6 pb-6 border-b border-slate-200">

                                             {cartItemsIsLoading && (
                                                  <div className='space-y-2'>
                                                       <div className='animate-pulse flex justify-between items-center'>
                                                            <div className='w-24 h-7 bg-gray-100 rounded' />
                                                            <div className='w-20 h-7 bg-gray-100 rounded' />
                                                       </div>
                                                       <div className='animate-pulse flex justify-between items-center'>
                                                            <div className='w-24 h-7 bg-gray-100 rounded' />
                                                            <div className='w-20 h-7 bg-gray-100 rounded' />
                                                       </div>
                                                       <div className='animate-pulse flex justify-between items-center'>
                                                            <div className='w-24 h-7 bg-gray-100 rounded' />
                                                            <div className='w-20 h-7 bg-gray-100 rounded' />
                                                       </div>
                                                  </div>
                                             )}

                                             {!cartItemsIsLoading && cartItemCount !== 0 && (
                                                  <div className='space-y-2'>
                                                       <div className="flex justify-between">
                                                            <span>Subtotal</span>
                                                            <span className="font-medium">LKR {total.toLocaleString()}</span>
                                                       </div>
                                                       <div className="flex justify-between">
                                                            <span>Shipping</span>
                                                            <span className="font-medium">LKR {(2500).toLocaleString()}</span>
                                                       </div>
                                                       <div className="flex justify-between">
                                                            <span>Discount</span>
                                                            <span className="font-medium">N / A</span>
                                                       </div>
                                                  </div>
                                             )}

                                        </div>

                                        {cartItemsIsLoading && cartItemCount === 0 && (
                                             <div className='space-y-2 mb-5'>
                                                  <div className='animate-pulse flex justify-between items-center'>
                                                       <div className='w-24 h-7 bg-gray-100 rounded' />
                                                       <div className='w-20 h-7 bg-gray-100 rounded' />
                                                  </div>
                                             </div>
                                        )}

                                        {!cartItemsIsLoading && cartItemCount !== 0 && (
                                             <div className="flex justify-between items-center mb-6">
                                                  <span className="text-xl font-inter-bold text-slate-900">Total</span>
                                                  <span className="text-2xl font-inter-bold text-slate-900">LKR {(total + 2500).toLocaleString()}</span>
                                             </div>
                                        )}

                                        {cartItemsIsLoading && (
                                             <div className='animate-pulse w-full h-18 rounded-md bg-gray-100' />
                                        )}

                                        {!cartItemsIsLoading && cartItemCount !== 0 && (
                                             <button
                                                  onClick={handleSubmit}
                                                  disabled={!agreedToTerms}
                                                  className={`w-full py-4 rounded-xl font-inter-medium text-lg ${agreedToTerms
                                                       ? 'bg-[#212121] text-white cursor-pointer'
                                                       : 'bg-slate-100 text-slate-500 cursor-not-allowed'
                                                       }`}
                                             >
                                                  Pay Now
                                             </button>
                                        )}

                                        <div className="mt-6 p-4 bg-slate-100 rounded-xl">
                                             <div className="flex items-center gap-2 mb-2">
                                                  <Lock className="w-4 h-4 text-slate-600" />
                                                  <span className="text-sm font-inter-medium text-slate-900">Secure Checkout - SSL Encrypted</span>
                                             </div>
                                             <p className="text-xs text-slate-600 leading-relaxed">
                                                  Ensuring your financial and personal details are secure during every transaction.
                                             </p>
                                        </div>

                                   </div>
                              </div>
                         </div>
                    )}

               </div>

               {viewMoreProducts && (
                    <div className="fixed backdrop-blur-[5px] bg-black/10 inset-0 flex items-center justify-center z-50">
                         <div className="bg-white min-h-[700px] overflow-y-auto rounded-lg p-6 w-10/12 max-w-2xl relative">

                              <div
                                   onClick={() => setViewMoreProducts(false)}
                                   className="absolute right-3 top-4 z-100 flex h-10 w-10 items-center justify-center rounded-full bg-white border border-[#e4e4e4] text-gray-600 transition-all hover:bg-gray-50 cursor-pointer"
                              >
                                   <IoClose />
                              </div>

                              <h2 className="text-xl font-inter-medium mb-10">All Products in Cart</h2>
                              <div className="max-h-96">

                                   {cartItemsIsLoading && (
                                        <div className='space-y-2'>
                                             <div className='animate-pulse w-full h-17 bg-gray-50 rounded-md' />
                                             <div className='animate-pulse w-full h-17 bg-gray-50 rounded-md' />
                                             <div className='animate-pulse w-full h-17 bg-gray-50 rounded-md' />
                                             <div className='animate-pulse w-full h-17 bg-gray-50 rounded-md' />
                                             <div className='animate-pulse w-full h-17 bg-gray-50 rounded-md' />
                                             <div className='animate-pulse w-full h-17 bg-gray-50 rounded-md' />
                                        </div>
                                   )}

                                   {cartItems.map((item, index) => (
                                        <div
                                             key={item.cartId}
                                             className={`flex gap-4 pb-4 pt-4 border-b border-slate-200 animate-fade-in-up stagger-${index + 3}`}
                                        >
                                             <div className="w-16 h-16 bg-slate-100 rounded-xl flex items-center justify-center text-3xl">
                                                  <img src={"http://localhost:5000\\sound-crafters\\api\\v1\\" + item.imageUrl} alt={item.title} className="w-full h-full" />
                                             </div>
                                             <div className="flex-1 mt-2">
                                                  <h3 className="font-semibold text-slate-900 mb-1">{item.title}</h3>
                                                  <p className="text-sm text-slate-500">Quantity: {item.quantity}x</p>
                                             </div>
                                             <div className="text-right mt-2">
                                                  <p className="font-semibold text-slate-900">LKR {item.price.toLocaleString()}</p>
                                             </div>
                                        </div>
                                   ))}

                              </div>
                         </div>
                    </div>
               )}

               <FooterComponent />
          </div>
     );
}

export default CheckoutView;