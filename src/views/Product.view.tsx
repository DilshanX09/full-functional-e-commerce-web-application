/* eslint-disable @typescript-eslint/no-unused-vars */
import { useState } from 'react';
import { Star, Share2, Heart, ChevronLeft, ChevronRight, Package } from 'lucide-react';
import HeaderComponent from '../components/Header.component';

import FooterComponent from '../components/Footer.component';
import PaymentOptionsComponent from '../components/PaymentOptions.component';
import BreadcrumbsComponent from '../components/Breadcrumbs.component';
import { VscVerified } from 'react-icons/vsc';

const ProductView = () => {

     const [selectedImage, setSelectedImage] = useState(0);
     const [activeTab, setActiveTab] = useState('reviews');

     const [isLoading, setIsLoading] = useState(false);

     const product = {
          category: 'Speakers',
          name: 'RCF Single Moniter M 0982',
          price: 456000.00,
          rating: 4,
          reviewCount: 289,
          images: [
               'https://m.media-amazon.com/images/I/818tz+ceSJL._AC_SL1500_.jpg',
               'https://m.media-amazon.com/images/I/81VNgJgKMIL._AC_SL1500_.jpg',
               'https://m.media-amazon.com/images/I/913mjSptxHL._AC_SL1500_.jpg',
               'https://m.media-amazon.com/images/I/91-UtWyT5yL._AC_SL1500_.jpg',
               'https://m.media-amazon.com/images/I/8191cYfOTaL._AC_SL1500_.jpg',
          ],
          description: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eius ipsam, praesentium rerum a doloribus nostrum nobis quibusdam ex voluptatum quae excepturi, magnam ratione impedit velit quod suscipit enim officia? Vero',
     };

     const specifications = {
          'Material': '80% Cotton, 20% Polyester',
          'Fit': 'Regular Fit',
          'Sleeve Length': 'Long Sleeve',
          'Closure': 'Zipper',
          'Care Instructions': 'Machine wash cold',
          'Country of Origin': 'USA',
          'Weight': '450g'
     };

     const reviews = [
          {
               id: 1,
               author: 'David Miller',
               rating: 5,
               date: 'November 28, 2024',
               verified: true,
               text: 'Perfect fit and amazing quality! The fabric is thick and warm, exactly what I needed for the winter. The color is exactly as shown in the pictures.',
               helpful: 45
          },
          {
               id: 2,
               author: 'Alex Thompson',
               rating: 4,
               date: 'November 22, 2024',
               verified: true,
               text: 'Great hoodie overall. Very comfortable and looks stylish. Only giving 4 stars because it took a while to arrive, but the product itself is excellent.',
               helpful: 32
          },
          {
               id: 3,
               author: 'Chris Anderson',
               rating: 5,
               date: 'November 18, 2024',
               verified: true,
               text: 'Absolutely love this hoodie! The fit is perfect and the material feels premium. Worth every penny. Will definitely buy more colors.',
               helpful: 56
          }
     ];

     const nextImage = () => {
          setSelectedImage((prev) => (prev + 1) % product.images.length);
     };

     const prevImage = () => {
          setSelectedImage((prev) => (prev - 1 + product.images.length) % product.images.length);
     };

     return (
          <>
               <HeaderComponent />

               <div className="min-h-screen bg-white container mx-auto text-xs py-4">



                    <div className='mb-10 mt-5 contain-contenter mx-auto px-4 lg:px-6'>

                         {isLoading && (
                              <div className='flex items-center gap-1'>
                                   <div className="animate-pulse h-6 w-16 rounded-md bg-gray-100" />
                                   <div className="animate-pulse h-6 w-16 rounded-md bg-gray-100" />
                                   <div className="animate-pulse h-6 w-16 rounded-md bg-gray-100" />
                              </div>
                         )}

                         {!isLoading && (
                              <BreadcrumbsComponent list={[{ label: 'Home', href: '/' }, { label: 'Product' }, { label: 'Speakers' }, { label: 'RCF Single Moniter M 0982' }]} />
                         )}

                    </div>

                    <div className="max-w-[1920px] mx-auto sm:px-6 pb-12">
                         <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12">
                              <div className="lg:col-span-6 xl:col-span-7 flex gap-4">

                                   <div className="flex flex-col gap-1 flex-shrink-0">

                                        {isLoading && (
                                             Array.from({ length: 4 }).map((_, index) => (
                                                  <div key={index} className="animate-pulse bg-gray-100 rounded-lg h-25 w-16 xl:w-25" />
                                             ))
                                        )}

                                        {!isLoading && product.images.map((img, idx) => (
                                             <button
                                                  key={idx}
                                                  onClick={() => setSelectedImage(idx)}
                                                  className={`w-16 xl:w-25 h-20 xl:h-25 cursor-pointer rounded-lg overflow-hidden border-2 p-3 transition-all ${selectedImage === idx ? 'border-gray-900' : 'border-gray-100'}`}
                                             >
                                                  <img src={img} alt="" className="w-full h-full object-contain" />
                                             </button>
                                        ))}

                                   </div>

                                   {isLoading && (
                                        <div className="animate-pulse bg-gray-100 rounded-2xl h-[400px] lg:h-[500px] xl:h-[600px] w-full" />
                                   )}

                                   {!isLoading && (
                                        <div className="flex-1 relative md:min-h-[300px] xl:min-h-[600px]">
                                             <div className="absolute top-4 right-4 z-10 flex flex-col gap-3 ">
                                                  <button className="w-10 h-10 xl:w-12 xl:h-12 bg-[#212121] cursor-pointer text-white rounded-full shadow-lg flex items-center justify-center  transition">
                                                       <Share2 className="w-5 h-5" />
                                                  </button>
                                                  <button className="w-10 h-10 xl:w-12 xl:h-12 bg-[#212121] cursor-pointer text-white rounded-full shadow-lg flex items-center justify-center transition">
                                                       <Heart className="w-5 h-5" />
                                                  </button>
                                             </div>
                                             <div className="relative rounded-2xl overflow-hidden h-full">
                                                  <img
                                                       src={product.images[selectedImage]}
                                                       alt={product.name}
                                                       className="w-[800px] h-[700px] object-contain p-30"
                                                  />
                                                  <button
                                                       onClick={prevImage}
                                                       className="absolute left-3 xl:left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#212121] cursor-pointer text-white rounded-full shadow-lg flex items-center justify-center transition"
                                                  >
                                                       <ChevronLeft className="w-5 h-5" />
                                                  </button>
                                                  <button
                                                       onClick={nextImage}
                                                       className="absolute right-3 xl:right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#212121] text-white rounded-full shadow-lg flex items-center justify-center cursor-pointer transition"
                                                  >
                                                       <ChevronRight className="w-5 h-5" />
                                                  </button>
                                             </div>
                                        </div>
                                   )}

                              </div>

                              <div className="lg:col-span-6 xl:col-span-5 lg:sticky lg:top-8 lg:self-start">

                                   {isLoading && (
                                        <>
                                             <div className="animate-pulse h-6 w-16 rounded-md bg-gray-100" />
                                             <div className="animate-pulse mt-3 h-10 w-3/4 rounded-md bg-gray-100 mb-5" />
                                             <div className='flex items-center gap-1 mt-1 mb-4'>
                                                  <div className="animate-pulse h-8 w-25 rounded-md bg-gray-100" />
                                                  <div className="animate-pulse h-8 w-25 rounded-md bg-gray-100" />
                                             </div>

                                             <div className='space-y-1 mb-6'>
                                                  <div className='flex items-center gap-1'>
                                                       <div className="animate-pulse h-6 w-1/4 rounded-md bg-gray-100" />
                                                       <div className="animate-pulse h-6 w-full rounded-md bg-gray-100" />
                                                  </div>

                                                  <div className='flex items-center gap-1'>
                                                       <div className="animate-pulse h-6 w-full rounded-md bg-gray-100" />
                                                       <div className="animate-pulse h-6 w-1/1 rounded-md bg-gray-100" />
                                                  </div>

                                                  <div className='flex items-center gap-1'>
                                                       <div className="animate-pulse h-6 w-full rounded-md bg-gray-100" />
                                                       <div className="animate-pulse h-6 w-1/2 rounded-md bg-gray-100" />
                                                  </div>

                                                  <div className='flex items-center gap-1'>
                                                       <div className="animate-pulse h-6 w-1/7 rounded-md bg-gray-100" />
                                                       <div className="animate-pulse h-6 w-full rounded-md bg-gray-100" />
                                                  </div>
                                             </div>

                                             <div className='flex gap-2'>
                                                  <div className="animate-pulse h-14 w-full rounded-lg bg-gray-100 mb-4" />
                                                  <div className="animate-pulse h-14 w-full rounded-lg bg-gray-100 mb-4" />
                                             </div>
                                        </>
                                   )}

                                   {!isLoading && (
                                        <>
                                             <p className="text-gray-500 text-sm mb-2">{product.category}</p>

                                             <h1 className="text-3xl xl:text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>

                                             <div className="flex items-center gap-4 mb-6 flex-wrap">
                                                  <div className="flex items-baseline gap-3">
                                                       <span className="text-3xl xl:text-2xl font-bold text-gray-900">LKR {product.price.toLocaleString()}</span>
                                                  </div>
                                                  <div className="flex items-center gap-2">
                                                       <div className="flex items-center gap-1">
                                                            <Star className={`w-4 h-4 xl:w-5 xl:h-5 fill-yellow-400 text-yellow-400`} />
                                                            <p className='text-[14px]'>(4.8)</p>
                                                       </div>
                                                       <span className="text-sm xl:text-base text-gray-600">{product.reviewCount} reviews</span>
                                                  </div>
                                             </div>

                                             <div className="mb-6">
                                                  <h3 className="font-semibold text-gray-900 mb-3 text-sm xl:text-base">Description:</h3>
                                                  <p className="text-gray-600 leading-relaxed text-sm xl:text-base">{product.description}</p>
                                             </div>

                                             <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 xl:gap-4 mb-6">
                                                  <button className="bg-[#212121] text-white py-3 xl:py-4 rounded-lg cursor-pointer font-semibold transition text-base xl:text-lg">
                                                       Add to Cart
                                                  </button>
                                                  <button className="border-2 border-gray-900 hover:bg-[#212121] hover:text-white cursor-pointer text-gray-900 py-3 xl:py-4 rounded-lg font-semibold transition text-base xl:text-lg">
                                                       Buy Now
                                                  </button>
                                             </div>

                                             <button className="text-xs xl:text-sm text-gray-600 hover:text-gray-900 underline">
                                                  <span>Delivery Terms & Condition</span>
                                             </button>

                                             <div className="mt-4">
                                                  <h3 className="font-semibold text-gray-900 mb-3 text-sm xl:text-base">Secure your payment guarantee.</h3>
                                             </div>

                                             <div className='mb-6'>
                                                  <PaymentOptionsComponent />
                                             </div>

                                             <div className="bg-gray-50 rounded-lg p-3 xl:p-4 mb-6">
                                                  <div className="flex items-start gap-3">
                                                       <Package className="w-5 h-5 text-gray-700 mt-0.5 flex-shrink-0" />
                                                       <div>
                                                            <h4 className="font-semibold text-gray-900 mb-2 text-sm xl:text-base">Return</h4>
                                                            <p className="text-xs xl:text-sm text-gray-600 mb-2">
                                                                 You have <span className="font-semibold">60 days</span> to return the item(s) using any of the following methods:
                                                            </p>
                                                            <ul className="text-xs xl:text-sm text-gray-600 space-y-1">
                                                                 <li>• Free store return</li>
                                                                 <li>• Free returns via USPS Dropoff Service</li>
                                                            </ul>
                                                       </div>
                                                  </div>
                                             </div>
                                        </>
                                   )}

                              </div>
                         </div>

                         {/* Tabs Section */}
                         <div className="mt-16">
                              <div className="border-b border-gray-200">
                                   <div className="flex gap-8 text-[15px]">
                                        <button
                                             onClick={() => setActiveTab('specifications')}
                                             className={`pb-4 font-inter-medium cursor-pointer transition relative ${activeTab === 'specifications' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900 '
                                                  }`}
                                        >
                                             Specifications
                                             {activeTab === 'specifications' && (
                                                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gray-900"></div>
                                             )}
                                        </button>

                                        <button
                                             onClick={() => setActiveTab('reviews')}
                                             className={`pb-4 font-inter-medium cursor-pointer transition relative ${activeTab === 'reviews' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'
                                                  }`}
                                        >
                                             Reviews
                                             {activeTab === 'reviews' && (
                                                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gray-900"></div>
                                             )}
                                        </button>
                                   </div>
                              </div>

                              <div className="py-8">
                                   {activeTab === 'reviews' && (
                                        <div className='flex items-start gap-12 flex-col lg:flex-row'>
                                             <div className="mb-8">

                                                  <div>
                                                       <h2 className="text-2xl font-inter-bold text-gray-900 mb-2">Customer Reviews</h2>
                                                       <div className="flex items-center gap-2">
                                                            <div className="flex">
                                                                 {[...Array(5)].map((_, i) => (
                                                                      <Star
                                                                           key={i}
                                                                           className={`w-5 h-5 ${i < product.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                                                                                }`}
                                                                      />
                                                                 ))}
                                                            </div>
                                                            <span className="text-gray-800 font-inter-regular text-[14px]">Based on ({product.reviewCount} reviews)</span>
                                                       </div>
                                                  </div>

                                                  <div className="mt-10 w-[75%] space-y-2">

                                                       {/* Row Template */}
                                                       {[
                                                            { star: 5, percent: 63 },
                                                            { star: 4, percent: 30 },
                                                            { star: 3, percent: 10 },
                                                            { star: 2, percent: 12 },
                                                            { star: 1, percent: 9 }
                                                       ].map(item => (
                                                            <div key={item.star} className="flex items-center gap-3">

                                                                 {/* Left: Star + number */}
                                                                 <div className="flex items-center gap-1 w-6">
                                                                      <p className="text-[13px]">{item.star}</p>
                                                                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                                                 </div>

                                                                 {/* Middle: Bar */}
                                                                 <div className="flex-1 h-2.5 bg-gray-100 rounded">
                                                                      <div
                                                                           className="h-2.5 bg-yellow-400 rounded-full"
                                                                           style={{ width: `${item.percent}%` }}
                                                                      />
                                                                 </div>

                                                                 {/* Right: Percent */}
                                                                 <p className="w-10 text-[13px] text-right">{item.percent}%</p>
                                                            </div>
                                                       ))}

                                                  </div>

                                                  <div className='mt-6 w-[80%]'>
                                                       <h2 className='text-lg font-inter-medium'>Share your thoughts</h2>
                                                       <p className='flex-wrap text-[13px] font-inter-regular mt-1'>If you’ve used this product, share your thoughts with other customers</p>
                                                       <button className="mt-4 border border-[#e4e4e4] w-full cursor-pointer hover:bg-gray-800 hover:text-white px-6 py-2.5 rounded-lg font-inter-regular text-sm transition">
                                                            Write a Review
                                                       </button>
                                                  </div>

                                             </div>

                                             <div className="space-y-6">
                                                  {reviews.map((review) => (
                                                       <div key={review.id} className="border-b border-gray-200 pb-6 last:border-0">
                                                            <div className="flex items-start justify-between mb-3">
                                                                 <div className="flex-1">
                                                                      <div className="flex items-center gap-3 mb-2">
                                                                           <span className="font-inter-semi-bold text-[14px] text-gray-900">{review.author}</span>
                                                                           {review.verified && (
                                                                                <span className="text-xs flex items-center gap-1 bg-green-100 font-inter-regular text-green-700 px-2 py-1 rounded">
                                                                                     <VscVerified className='text-[14px]' /> <p className='pt-0.5'>Verified Purchase</p>
                                                                                </span>
                                                                           )}
                                                                      </div>
                                                                      <div className="flex items-center gap-3">
                                                                           <div className="flex">
                                                                                {[...Array(5)].map((_, i) => (
                                                                                     <Star
                                                                                          key={i}
                                                                                          className={`w-4 h-4 ${i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                                                                                               }`}
                                                                                     />
                                                                                ))}
                                                                           </div>
                                                                           <span className="text-gray-500 text-sm font-inter-regular">{review.date}</span>
                                                                      </div>
                                                                 </div>
                                                            </div>
                                                            <p className="text-gray-700 mb-4 leading-relaxed text-[14px] font-inter-regular">{review.text}</p>
                                                            <button className="text-sm text-gray-600 hover:text-gray-900 font-inter-regular">
                                                                 Helpful ({review.helpful})
                                                            </button>
                                                       </div>
                                                  ))}
                                             </div>
                                        </div>
                                   )}

                                   {activeTab === 'specifications' && (
                                        <div>
                                             <h2 className="text-2xl font-bold text-gray-900 mb-6">Product Specifications</h2>
                                             <div className="grid md:grid-cols-2 gap-x-8 gap-y-4">
                                                  {Object.entries(specifications).map(([key, value]) => (
                                                       <div key={key} className="flex py-3 border-b border-gray-200">
                                                            <span className="font-semibold text-gray-900 w-2/5">{key}</span>
                                                            <span className="text-gray-700 w-3/5">{value}</span>
                                                       </div>
                                                  ))}
                                             </div>
                                        </div>
                                   )}
                              </div>
                         </div>
                    </div>
               </div >


               <FooterComponent />
          </>
     );
}


export default ProductView;