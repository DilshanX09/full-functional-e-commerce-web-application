'use client'
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react'
import { IoMdClose } from 'react-icons/io'
import CartProductComponent from '../components/CartProduct.component.';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import EmptyCartImage from '../assets/images/empty-image.png';

const CartModel = ({ cartIsOpen, setCartIsOpen }: { cartIsOpen: boolean, setCartIsOpen: (isOpen: boolean) => void }) => {

     const navigate = useNavigate();

     const { total, cartItems, cartItemCount } = useCart();

     return (
          <div>
               <Dialog open={cartIsOpen} onClose={setCartIsOpen} className="relative z-10">

                    <DialogBackdrop
                         transition
                         className="fixed inset-0 bg-black/20 backdrop-blur-[5px] transition-opacity duration-500 ease-in-out data-closed:opacity-0"
                    />

                    <div className="fixed inset-0 overflow-hidden">
                         <div className="absolute inset-0 overflow-hidden">
                              <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-lg lg:pl-10 sm:pl-16">
                                   <DialogPanel
                                        transition
                                        className="pointer-events-auto w-screen max-w-xl transform transition duration-500 ease-in-out data-closed:translate-x-full sm:duration-700"
                                   >
                                        <div className="flex h-full flex-col overflow-y-auto bg-white shadow-xl">
                                             <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
                                                  <div className="flex items-start justify-between">
                                                       <div className='flex flex-col'>
                                                            <DialogTitle className="text-2xl font-inter-bold text-gray-900">Shopping Cart <span className='text-lg'>( {cartItemCount} items )</span></DialogTitle>
                                                            <DialogTitle className="text-sm font-inter-regular text-gray-500">Review your items and proceed to secure checkout</DialogTitle>
                                                       </div>
                                                       <div className="ml-3 flex h-7 items-center">
                                                            <button
                                                                 type="button"
                                                                 onClick={() => setCartIsOpen(false)}
                                                                 className="relative -m-2 p-2 text-gray-400 hover:text-gray-500"
                                                            >
                                                                 <span className="absolute -inset-0.5" />
                                                                 <IoMdClose className='text-2xl cursor-pointer text-black' />
                                                            </button>
                                                       </div>
                                                  </div>

                                                  {cartItemCount === 0 && (
                                                       <div className="col-span-full flex flex-col items-center py-10">
                                                            <img src={EmptyCartImage} className="w-70 mb-5" />
                                                            <h2 className="text-xl font-inter-bold">Your cart is currently empty.</h2>
                                                            <p className="text-gray-600 mt-1 text-center">You may check out all the available products and buy some in the shop.</p>
                                                            <button className="bg-[#212121] text-white text-xs px-4 py-2 rounded-full mt-2">RETURN TO SHOP</button>
                                                       </div>
                                                  )}

                                                  <div className="mt-10">
                                                       <div className="flow-root">
                                                            <ul role="list" className="-my-6 divide-y divide-gray-200">

                                                                 {cartItems.map((product, index) => (
                                                                      <CartProductComponent key={index} cartItem={product} />
                                                                 ))}

                                                            </ul>
                                                       </div>
                                                  </div>
                                             </div>

                                             <div className="border-t border-gray-300 px-4 py-6 sm:px-6">
                                                  <div className="flex justify-between text-base font-inter-medium text-gray-900">
                                                       <p>Subtotal</p>
                                                       <p>LKR {total.toLocaleString()}</p>
                                                  </div>
                                                  <p className="mt-0.5 text-sm font-inter-regular text-gray-500">Shipping and taxes calculated at checkout.</p>
                                                  <div className="mt-6">
                                                       <Link to="/users/cart/checkout?_frm=model" className="flex items-center justify-center cursor-pointer rounded-md border border-transparent bg-[#181818] px-6 py-3 font-inter-medium text-white shadow-xs">
                                                            Checkout
                                                       </Link>
                                                  </div>
                                                  <div className="mt-6 flex justify-center text-center text-sm text-gray-500">
                                                       <button
                                                            type="button"
                                                            onClick={() => { navigate('/users/cart') }}
                                                            className="cursor-pointer font-inter-regular text-[13px] text-black" >
                                                            Continue Shopping
                                                            <span aria-hidden="true"> &rarr;</span>
                                                       </button>
                                                  </div>
                                             </div>
                                        </div>
                                   </DialogPanel>
                              </div>
                         </div>
                    </div>
               </Dialog>
          </div>
     )
}

export default CartModel;