import { useState } from 'react';
import { Lock } from 'lucide-react';
import HeaderComponent from '../components/Header.component';
import FooterComponent from '../components/Footer.component';
import { IoClose } from 'react-icons/io5';
import BreadcrumbsComponent from '../components/Breadcrumbs.component';

interface CartItem {
     id: number;
     name: string;
     quantity: number;
     price: number;
     image: string;
}

interface FormData {
     fullName: string;
     email: string;
     phone: string;
     country: string;
     city: string;
     state: string;
     zipCode: string;
     discountCode: string;
}

const CheckoutView = () => {

     const [viewMoreProducts, setViewMoreProducts] = useState<boolean>(false);
     const [deliveryMethod, setDeliveryMethod] = useState<'delivery' | 'pickup'>('delivery');
     const [formData, setFormData] = useState<FormData>({
          fullName: '',
          email: '',
          phone: '',
          country: '',
          city: '',
          state: '',
          zipCode: '',
          discountCode: ''
     });
     const [agreedToTerms, setAgreedToTerms] = useState<boolean>(false);

     const cartItems: CartItem[] = [
          {
               id: 1,
               name: 'Test product',
               quantity: 1,
               price: 20.00,
               image: '🎧'
          },
          {
               id: 2,
               name: 'Test product 2',
               quantity: 1,
               price: 25.00,
               image: '🎧'
          }, {
               id: 1,
               name: 'Test product 3',
               quantity: 1,
               price: 20.00,
               image: '🎧'
          }, {
               id: 2,
               name: 'Test product 4',
               quantity: 1,
               price: 25.00,
               image: '🎧'
          }
     ];

     const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
     const shipping = 5.00;
     const discount = -10.00;
     const total = subtotal + shipping + discount;

     const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
          setFormData({
               ...formData,
               [e.target.name]: e.target.value
          });
     };

     const handleSubmit = (e: React.FormEvent) => {
          e.preventDefault();
          console.log('Order submitted:', { ...formData, deliveryMethod, agreedToTerms });
     };

     return (
          <div className='font-inter-regular'>

               <HeaderComponent />

               <div className="container mx-auto mt-10 px-10">

                    <BreadcrumbsComponent
                         list={
                              [{ label: 'Home', href: '/' },
                              { label: 'Cart', href: '/users/cart?_frm=checkout' },
                              { label: 'Checkout', href: '/users/checkout' }]}
                    />

                    <h1 className="text-2xl font-inter-medium mt-10">Checkout</h1>
                    <p className="text-sm text-gray-600">Complete your order securely. All transactions are encrypted and protected.</p>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">

                         <div className="lg:col-span-2 mr-10">

                              <div className="rounded-2xl animate-fade-in-up">

                                   <h2 className="text-lg font-inter-regular text-slate-900 mb-6 flex items-center gap-2">
                                        Shipping Information
                                   </h2>

                                   <form onSubmit={handleSubmit} className="space-y-6">

                                        <div>
                                             <div className='flex items-center gap-2'>
                                                  <div className='animate-pulse w-[320px] h-[180px] bg-gray-100 rounded-md' />
                                                  <div className='animate-pulse w-[320px] h-[180px] bg-gray-100 rounded-md' />
                                                  <div className='animate-pulse w-[320px] h-[180px] bg-gray-100 rounded-md' />
                                             </div>
                                        </div>

                                        <div className='grid grid-cols-2 gap-5'>
                                             <div>
                                                  <label className="block text-[15px] font-inter-regular text-gray-700">Address Line 1 <span className='text-red-500'>*</span></label>
                                                  <input
                                                       type="text"
                                                       className="mt-1 block w-full border-b border-gray-200 py-1 text-[15px] font-inter-regular outline-none sm:text-sm"
                                                       placeholder="Street address, P.O. box, company name, c/o"
                                                  />
                                             </div>
                                             <div>
                                                  <label className="block text-[15px] font-inter-regular text-gray-700">Address Line 2</label>
                                                  <input
                                                       type="text"
                                                       className="mt-1 block w-full border-b border-gray-200 py-1 text-[15px] font-inter-regular outline-none sm:text-sm"
                                                       placeholder="Street address, P.O. box, company name, c/o"
                                                  />
                                             </div>
                                        </div>


                                        <div className='grid grid-cols-2 gap-5 mt-5'>
                                             <div>
                                                  <label className="block text-[15px] font-inter-regular text-gray-700">Province <span className="text-red-500">*</span></label>
                                                  <select

                                                       className="w-full border-b mt-2 font-inter-regular text-[14px] border-gray-200 py-2 text-gray-900 outline-none" >
                                                       <option value={0}>Select Province</option>
                                                  </select>
                                             </div>
                                             <div>
                                                  <label className="block text-[15px] font-inter-regular text-gray-700">City <span className="text-red-500">*</span></label>
                                                  <select
                                                       className="w-full border-b mt-2 font-inter-regular text-[14px] border-gray-200 py-2 text-gray-900 outline-none ">
                                                       <option value={0} >Select City</option>
                                                  </select>
                                             </div>
                                        </div>



                                        <div className='grid grid-cols-2 gap-5 mt-5'>
                                             <div>
                                                  <label className="block text-[15px] font-inter-regular text-gray-700">Postal Code <span className="text-red-500">*</span></label>
                                                  <input

                                                       type="text"
                                                       className="mt-1 block w-full border-b border-gray-200 py-1 text-[15px] font-inter-regular outline-none sm:text-sm"
                                                       placeholder="000000"
                                                  />
                                             </div>
                                             <div>
                                                  <label className="block text-[15px] font-inter-regular text-gray-700">Mobile <span className="text-red-500">*</span></label>
                                                  <input

                                                       type="text"
                                                       className="mt-1 block w-full border-b border-gray-200 py-1 text-[15px] font-inter-regular outline-none sm:text-sm"
                                                       placeholder="+00 - 000 - 000"
                                                  />
                                             </div>
                                        </div>

                                        <div className='space-y-2'>
                                             <div className="flex items-center gap-3 pt-5">
                                                  <input
                                                       type="checkbox"
                                                       id="terms"
                                                       className="w-4 h-4 rounded border-1 border-slate-200 accent-[#212121] cursor-pointer"
                                                  />
                                                  <label htmlFor="terms" className="text-[14px] text-slate-600 cursor-pointer">
                                                       Set to default address, if you want to change it later you can do it in your profile settings.
                                                  </label>
                                             </div>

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
                                        Check your products
                                   </h2>

                                   <div className="space-y-4 mb-6">

                                        {cartItems.slice(0, 2).map((item, index) => (
                                             <div
                                                  key={item.id}
                                                  className={`flex gap-4 pb-4 border-b border-slate-200 animate-fade-in-up stagger-${index + 3}`}
                                             >
                                                  <div className="w-16 h-16 bg-slate-100 rounded-xl flex items-center justify-center text-3xl">
                                                       {item.image}
                                                  </div>
                                                  <div className="flex-1">
                                                       <h3 className="font-semibold text-slate-900 mb-1">{item.name}</h3>
                                                       <p className="text-sm text-slate-500">Quantity: {item.quantity}x</p>
                                                  </div>
                                                  <div className="text-right">
                                                       <p className="font-semibold text-slate-900">LKR {item.price.toFixed(2)}</p>
                                                  </div>
                                             </div>
                                        ))}

                                   </div>

                                   <div className='mb-6' onClick={() => setViewMoreProducts(true)}>
                                        <p className='text-sm underline cursor-pointer'>View more products..</p>
                                   </div>

                                   <div className="mb-6">
                                        <div>
                                             <h2 className="text-lg font-inter-medium">Discount Code</h2>
                                             <input type="text" placeholder="M56562" className="w-full p-3 px-4 mt-3 border border-gray-300 rounded-full" />
                                        </div>
                                   </div>

                                   <div className="space-y-3 mb-6 pb-6 border-b border-slate-200">
                                        <div className="flex justify-between">
                                             <span>Subtotal</span>
                                             <span className="font-medium">${subtotal.toFixed(2)}</span>
                                        </div>
                                        <div className="flex justify-between">
                                             <span>Shipping</span>
                                             <span className="font-medium">${shipping.toFixed(2)}</span>
                                        </div>
                                        <div className="flex justify-between">
                                             <span>Tax (2%)</span>
                                             <span className="font-medium">-${Math.abs(discount).toFixed(2)}</span>
                                        </div>
                                   </div>

                                   <div className="flex justify-between items-center mb-6">
                                        <span className="text-xl font-inter-bold text-slate-900">Total</span>
                                        <span className="text-2xl font-inter-bold text-slate-900">${total.toFixed(2)}</span>
                                   </div>

                                   <button
                                        onClick={handleSubmit}
                                        disabled={!agreedToTerms}
                                        className={`w-full py-4 rounded-xl font-inter-semibold text-lg ${agreedToTerms
                                             ? 'bg-[#212121] text-white cursor-pointer'
                                             : 'bg-slate-100 text-slate-800 cursor-not-allowed'
                                             }`}
                                   >
                                        Pay Now
                                   </button>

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
               </div>

               {viewMoreProducts && (
                    <div className="fixed backdrop-blur-[5px] bg-black/10 inset-0 flex items-center justify-center z-50">
                         <div className="bg-white min-h-[700px] overflow-y-scroll rounded-lg p-6 w-10/12 max-w-2xl relative">

                              <div
                                   onClick={() => setViewMoreProducts(false)}
                                   className="absolute right-3 top-4 z-100 flex h-10 w-10 items-center justify-center rounded-full bg-white border border-[#e4e4e4] text-gray-600 transition-all hover:bg-gray-50 cursor-pointer"
                              >
                                   <IoClose />
                              </div>

                              <h2 className="text-xl font-inter-medium mb-10">All Products in Cart</h2>
                              <div className="max-h-96 overflow-y-auto">

                                   {cartItems.map((item) => (
                                        <div key={item.id} className="flex items-center gap-4 mb-4">
                                             <div className="w-16 h-16 bg-slate-100 rounded-xl flex items-center justify-center text-3xl">
                                                  {item.image}
                                             </div>
                                             <div className="flex-1">
                                                  <h3 className="font-semibold text-slate-900 mb-1">{item.name}</h3>
                                                  <p className="text-sm text-slate-500">Quantity: {item.quantity}x</p>
                                             </div>
                                             <div className="text-right">
                                                  <span className="font-inter-semibold text-slate-900">LKR {(item.price * item.quantity).toFixed(2)}</span>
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