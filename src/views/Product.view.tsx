/* eslint-disable react-hooks/exhaustive-deps */

import React, { useState } from 'react';
import { Star, Share2, Heart, ChevronLeft, ChevronRight, Package } from 'lucide-react';
import HeaderComponent from '../components/Header.component';

import FooterComponent from '../components/Footer.component';
import PaymentOptionsComponent from '../components/PaymentOptions.component';
import BreadcrumbsComponent from '../components/Breadcrumbs.component';
import { VscVerified } from 'react-icons/vsc';
import { useParams } from 'react-router-dom';
import type { Product, Review, ReviewSummary } from '../types/Product.type';
import { toast, Zoom } from 'react-toastify';
import ToastComponent from '../components/Toast.component';
import ProductListComponent from '../components/ProductsList.component';
import LinkPreviewComponent from '../components/LinkPreview.component';
import { useCart } from '../context/CartContext';

const alertToastOptions = {
     position: "bottom-right" as const,
     autoClose: 2000,
     hideProgressBar: true,
     closeOnClick: true,
     pauseOnHover: false,
     draggable: true,
     theme: "dark" as const,
     transition: Zoom,
     className: "font-inter-regular text-[13px]",
};

const ProductView = () => {

     const [selectedImage, setSelectedImage] = useState(0);
     const [activeTab, setActiveTab] = useState('specifications');
     const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
     const [quantity, setQuantity] = useState<number>(1);

     const { category, title, id } = useParams();

     const { productAddToCart, productIsAdding } = useCart();

     const [isLoading, setIsLoading] = useState<boolean>(false);
     const [reviewsIsLoading, setReviewsIsLoading] = useState<boolean>(false);
     const [relatedProductsIsLoading, setRelatedProductsIsLoading] = useState<boolean>(false);
     const [product, setProduct] = useState<Product>();
     const [reviewList, setReviewList] = useState<Review[]>([]);
     const [reviewSummary, setReviewSummary] = useState<ReviewSummary>({} as ReviewSummary);
     const [showMoveButtons, setShowMoveButtons] = useState<boolean>(false);

     const [generateModalIsOpen, setGenerateModalIsOpen] = React.useState<boolean>(false);
     const [productLink, setProductsLink] = React.useState<string>("");

     React.useEffect(() => {
          setIsLoading(true);
          setReviewsIsLoading(true);
          fetchProductInformation();
          fetchProductReviews();
          fetchRelatedProducts();
          return;
     }, []);

     const fetchProductInformation = async (): Promise<void> => {
          console.log('[LOG]: fetching product information: ' + id);

          await fetch(`/api/products/product-information/${id}`)
               .then(response => {
                    if (response.ok) return response.json();
                    throw new Error('Failed to fetch product information');
               })
               .then(data => {
                    if (data.status) setProduct(data.product);
                    else toast.error(data.message, alertToastOptions);
                    return;
               })
               .catch(() => toast.error('Failed to fetch product information', alertToastOptions))
               .finally(() => setIsLoading(false));
     }

     const fetchProductReviews = async (): Promise<void> => {
          console.log('[LOG]: fetching product reviews: ' + id);
          await fetch(`/api/products/product-reviews/${id}`)
               .then(response => {
                    if (response.ok) return response.json();
                    throw new Error('Failed to fetch product reviews');
               })
               .then(data => {
                    if (data.status) {
                         setReviewList(data.reviews);
                         setReviewSummary(JSON.parse(data.summery));
                    } else toast.error(data.message, alertToastOptions);
                    return;
               })
               .catch(() => toast.error('Failed to fetch product reviews', alertToastOptions))
               .finally(() => setReviewsIsLoading(false));
     }

     const fetchRelatedProducts = async (): Promise<void> => {
          setRelatedProductsIsLoading(true);
          console.log('[LOG]: fetching related products: ' + id);
          await fetch(`/api/products/related-products/${id}`)
               .then(response => {
                    if (response.ok) return response.json();
                    throw new Error('Failed to fetch related products');
               })
               .then(data => {
                    if (data.status) setRelatedProducts(data.products);
                    else toast.error(data.message, alertToastOptions);
                    return;
               })
               .catch(() => toast.error('Failed to fetch related products', alertToastOptions))
               .finally(() => setRelatedProductsIsLoading(false));
     }

     const generateLink = (): void => {
          setGenerateModalIsOpen(true);
          setProductsLink(window.location.href);
     }

     const ReviewRangeComponent = ({ starsCount, percentage }: { starsCount: number; percentage: number }) => {
          return (
               <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1 w-6">
                         <p className="text-[13px]">{starsCount}</p>
                         <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    </div>

                    <div className="flex-1 h-2.5 bg-gray-100 rounded">
                         <div
                              className="h-2.5 bg-yellow-400 rounded-full"
                              style={{ width: `${(percentage) || 0}%` }}
                         />
                    </div>

                    <p className="w-10 text-[13px] text-right">{Math.round((percentage) || 0)}%</p>
               </div>
          );
     }

     const nextImage = () => {
          setSelectedImage((prev) => (prev + 1) % (product?.imageUrls.length || 0));
     };

     const prevImage = () => {
          setSelectedImage((prev) => (prev - 1 + (product?.imageUrls.length || 0)) % (product?.imageUrls.length || 0));
     };

     return (
          <>
               <HeaderComponent />

               <ToastComponent />

               {generateModalIsOpen && (
                    <LinkPreviewComponent
                         generateModalIsOpen={generateModalIsOpen}
                         setGenerateModalIsOpen={setGenerateModalIsOpen}
                         productLink={productLink}
                    />
               )}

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
                              <BreadcrumbsComponent list={[{ label: 'Home', href: '/' }, { label: 'Product' }, { label: category?.replaceAll('-', ' ') || '' }, { label: title?.replaceAll('-', ' ') || '' }]} />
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

                                        {!isLoading && product?.imageUrls.map((img, idx) => (
                                             <button
                                                  key={idx}
                                                  onClick={() => setSelectedImage(idx)}
                                                  className={`w-16 xl:w-25 h-20 xl:h-25 cursor-pointer rounded-lg overflow-hidden border-2 p-3 transition-all ${selectedImage === idx ? 'border-gray-900' : 'border-gray-100'}`}
                                             >
                                                  <img src={'http://localhost:5000\\sound-crafters\\api\\v1\\' + img} alt="" className="w-full h-full object-contain" />
                                             </button>
                                        ))}

                                   </div>

                                   {isLoading && (
                                        <div className="animate-pulse bg-gray-100 rounded-2xl h-[400px] lg:h-[500px] xl:h-[600px] w-full" />
                                   )}

                                   {!isLoading && (
                                        <div className="flex-1 relative md:min-h-[300px] xl:min-h-[600px]">
                                             <div className="absolute top-4 right-4 z-10 flex flex-col gap-3 ">
                                                  <button onClick={generateLink} className="w-10 h-10 xl:w-12 xl:h-12 bg-[#212121] cursor-pointer text-white rounded-full flex items-center justify-center  transition">
                                                       <Share2 className="w-5 h-5" />
                                                  </button>
                                                  <button className="w-10 h-10 xl:w-12 xl:h-12 bg-[#212121] cursor-pointer text-white rounded-full flex items-center justify-center transition">
                                                       <Heart className="w-5 h-5" />
                                                  </button>
                                             </div>
                                             <div className="relative rounded-2xl overflow-hidden h-full transition-all flex justify-center items-center" onMouseEnter={() => setShowMoveButtons(true)} onMouseLeave={() => setShowMoveButtons(false)}>
                                                  <img
                                                       src={'http://localhost:5000\\sound-crafters\\api\\v1\\' + product?.imageUrls[selectedImage]}
                                                       alt={product?.title}
                                                       className="w-[800px] h-[700px] object-contain px-10"
                                                  />
                                                  <button
                                                       onClick={prevImage}
                                                       className={`absolute left-3 xl:left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#212121] cursor-pointer text-white rounded-full shadow-lg flex items-center justify-center transition ${showMoveButtons ? 'block' : 'hidden'}`}
                                                  >
                                                       <ChevronLeft className="w-5 h-5" />
                                                  </button>
                                                  <button
                                                       onClick={nextImage}
                                                       className={`absolute right-3 xl:right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#212121] text-white rounded-full shadow-lg flex items-center justify-center cursor-pointer transition ${showMoveButtons ? 'block' : 'hidden'}`}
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
                                             <p className="text-gray-500 text-sm mb-2">{product?.categoryName}</p>

                                             <h1 className="text-3xl xl:text-4xl font-bold text-gray-900 mb-4">{product?.title}</h1>

                                             <div className="flex items-center gap-4 mb-6 flex-wrap">
                                                  <div className="flex items-baseline gap-3">
                                                       <span className="text-3xl xl:text-2xl font-bold text-gray-900">LKR {product?.price?.toLocaleString()}</span>
                                                  </div>
                                                  <div className="flex items-center gap-2">
                                                       <div className="flex items-center gap-1">
                                                            <Star className={`w-4 h-4 xl:w-5 xl:h-5 fill-yellow-400 text-yellow-400`} />
                                                            <p className='text-[14px]'>({parseFloat((product?.averageRating || 0).toFixed(1))})</p>
                                                       </div>
                                                       <span className="text-sm xl:text-base text-gray-600">{product?.totalReviews} reviews</span>
                                                  </div>
                                             </div>

                                             <div className="mb-6">
                                                  <p className="text-gray-600 leading-relaxed text-sm xl:text-base">{product?.description}</p>
                                             </div>

                                             <div>
                                                  <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
                                                  <div className='flex items-center'>
                                                       <button onClick={() => { if (quantity > 1) setQuantity(quantity - 1) }} className="w-10 h-10 border border-gray-200 text-[15px] rounded-l-lg flex items-center justify-center cursor-pointer">-</button>
                                                       <input
                                                            id="quantity"
                                                            name="quantity"
                                                            min="1"
                                                            value={quantity}
                                                            disabled
                                                            className="w-10 h-10 text-[14px] border-t border-b border-gray-200 text-center focus:outline-none"
                                                       />
                                                       <button onClick={() => setQuantity(quantity + 1)} className="w-10 h-10 border border-gray-200 text-[15px] rounded-r-lg flex items-center justify-center cursor-pointer">+</button>
                                                  </div>
                                             </div>

                                             <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 xl:gap-4 mb-6 mt-5">
                                                  <button className="bg-[#212121] text-white py-3 xl:py-4 rounded-lg cursor-pointer font-semibold transition text-base xl:text-lg" onClick={() => productAddToCart(id || '', quantity)}>
                                                       {productIsAdding ? 'Adding...' : 'Add to Cart'}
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
                                                       <h2 className="text-lg font-inter-medium text-gray-900 mb-4">Customer Reviews</h2>
                                                       <div className="flex items-center gap-2">

                                                            {reviewsIsLoading && (
                                                                 <div className='flex gap-2'>
                                                                      <div className="animate-pulse h-6 w-30 rounded-md bg-gray-100" />
                                                                      <div className="animate-pulse h-6 w-30 rounded-md bg-gray-100" />
                                                                 </div>
                                                            )}

                                                            {!reviewsIsLoading && (
                                                                 <>
                                                                      <div className="flex">
                                                                           {[...Array(5)].map((_, i) => (
                                                                                <Star
                                                                                     key={i}
                                                                                     className={`w-5 h-5 ${i < (product?.averageRating || 0) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                                                                                          }`}
                                                                                />
                                                                           ))}
                                                                      </div>
                                                                      <span className="text-gray-800 font-inter-regular text-[14px]">Based on ({product?.totalReviews} reviews)</span>
                                                                 </>
                                                            )}
                                                       </div>
                                                  </div>

                                                  <div className="mt-10 w-[90%] space-y-2">

                                                       {reviewsIsLoading && (
                                                            Array.from({ length: 5 }).map((_, index) => (
                                                                 <div key={index} className="flex items-center gap-3">
                                                                      <div className="animate-pulse h-6 w-8 rounded-md bg-gray-100" />
                                                                      <div className="animate-pulse h-6 w-full rounded-md bg-gray-100" />
                                                                      <div className="animate-pulse h-6 w-10 rounded-md bg-gray-100" />
                                                                 </div>

                                                            ))
                                                       )}

                                                       {!reviewsIsLoading &&
                                                            <>
                                                                 <ReviewRangeComponent starsCount={5} percentage={reviewSummary.stars5} />
                                                                 <ReviewRangeComponent starsCount={4} percentage={reviewSummary.stars4} />
                                                                 <ReviewRangeComponent starsCount={3} percentage={reviewSummary.stars3} />
                                                                 <ReviewRangeComponent starsCount={2} percentage={reviewSummary.stars2} />
                                                                 <ReviewRangeComponent starsCount={1} percentage={reviewSummary.stars1} />
                                                            </>
                                                       }

                                                  </div>

                                                  <div className='mt-6 w-[90%]'>
                                                       <h2 className='text-lg font-inter-medium'>Share your thoughts</h2>
                                                       <p className='flex-wrap text-[13px] font-inter-regular mt-1'>If you’ve used this product, share your thoughts with other customers</p>
                                                       <button className="mt-4 border border-[#e4e4e4] w-full cursor-pointer hover:bg-gray-800 hover:text-white px-6 py-2.5 rounded-lg font-inter-regular text-sm transition">
                                                            Write a Review
                                                       </button>
                                                  </div>

                                             </div>

                                             <div className="space-y-6 w-full">

                                                  {reviewsIsLoading && (
                                                       <div className="space-y-6 w-full">
                                                            {Array.from({ length: 3 }).map((_, index) => (
                                                                 <div key={index} className="border-b border-gray-100 pb-6 last:border-0">
                                                                      <div className="flex items-start justify-between mb-3">
                                                                           <div className="flex-1">
                                                                                <div className="flex items-center gap-3 mb-2">
                                                                                     <div className="animate-pulse h-6 w-32 rounded-md bg-gray-100" />
                                                                                     <div className="animate-pulse h-5 w-20 rounded-md bg-gray-100" />
                                                                                </div>
                                                                                <div className="flex items-center gap-3">
                                                                                     <div className="flex">
                                                                                          {Array.from({ length: 5 }).map((_, i) => (
                                                                                               <div key={i} className="animate-pulse h-4 w-4 rounded-md bg-gray-100 mr-1" />
                                                                                          ))}
                                                                                     </div>
                                                                                     <div className="animate-pulse h-5 w-24 rounded-md bg-gray-100" />
                                                                                </div>
                                                                           </div>
                                                                      </div>
                                                                      <div className="animate-pulse h-16 rounded-md bg-gray-100 mb-4" />
                                                                      <div className="animate-pulse h-5 w-20 rounded-md bg-gray-100" />
                                                                 </div>
                                                            ))}
                                                       </div>
                                                  )}

                                                  {!reviewsIsLoading && reviewList.length === 0 && (
                                                       <div className='flex flex-col items-center justify-center mt-12'>
                                                            <h3 className='text-lg font-inter-medium text-gray-900 mb-2'>No Reviews Yet</h3>
                                                            <p className='text-[14px] font-inter-regular text-gray-600'>Be the first to write a review for this product.</p>
                                                       </div>
                                                  )}

                                                  {!reviewsIsLoading &&
                                                       reviewList.length > 0 && reviewList.map((review) => (
                                                            <div key={review.id} className="border-b border-gray-200 pb-6 last:border-0">
                                                                 <div className="flex items-start justify-between mb-3">
                                                                      <div className="flex-1">
                                                                           <div className="flex items-center gap-3 mb-2">
                                                                                <span className="font-inter-semi-bold text-[14px] text-gray-900">{review.customerName}</span>
                                                                                {review.verifiedPurchase && (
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
                                                                                <span className="text-gray-500 text-sm font-inter-regular">{review.createdAt}</span>
                                                                           </div>
                                                                      </div>
                                                                 </div>
                                                                 <p className="text-gray-700 leading-relaxed text-[14px] font-inter-regular">{review.comment}</p>
                                                            </div>
                                                       ))
                                                  }

                                             </div>
                                        </div>
                                   )}

                                   {activeTab === 'specifications' && (
                                        <div className='max-w-[80%] mx-auto'>
                                             <h2 className="text-lg font-inter-medium text-gray-900 mb-6">Product Specifications</h2>
                                             <div dangerouslySetInnerHTML={{ __html: product?.specifications || <div>no specifications available</div> }} className='__html_content prose prose-sm max-w-none' />
                                        </div>
                                   )}

                              </div>
                         </div>
                    </div>

                    {relatedProducts.length > 0 && (
                         <ProductListComponent title="You may also like" isLoading={relatedProductsIsLoading} products={relatedProducts} />
                    )}

                    {relatedProducts.length === 0 && (
                         <div className='my-10'>
                              <h1 className='text-lg text-inter-medium text-center'>Related products not found</h1>
                         </div>
                    )}


               </div >

               <FooterComponent />
          </>
     );
}


export default ProductView;