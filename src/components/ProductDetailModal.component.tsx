'use client';

import { useState } from 'react';
import { IoIosStar } from 'react-icons/io';
import { FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import type { Product } from '../types/Product.type';
import { BiChevronRight } from 'react-icons/bi';
import PaymentOptionsComponent from './PaymentOptions.component';

interface ProductDetailModalProps {
     product: Product;
     isOpen: boolean;
     onClose: () => void;
}

const ProductDetailModalComponent = ({
     product,
     isOpen,
     onClose,
}: ProductDetailModalProps) => {


     const [currentImageIndex, setCurrentImageIndex] = useState(0);

     const images = product.imageUrls && product.imageUrls.length > 1
          ? product.imageUrls
          : product.imageUrls;

     const handlePrevImage = () => {
          setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
     };

     const handleNextImage = () => {
          setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
     };

     if (!isOpen) return null;

     console.log(product)

     return (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-[5px] p-4">
               <div className="relative w-full max-w-5xl rounded-2xl bg-white shadow-2xl">
                    <button
                         onClick={onClose}
                         className="absolute right-[-15px] top-[-15px] z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white border border-[#e4e4e4] text-gray-600 transition-all hover:bg-gray-200"
                         aria-label="Close"
                    >
                         <FiX className="text-xl" />
                    </button>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">

                         <div className="flex flex-col items-center justify-center">

                              <div className="relative w-full p-8 flex items-center justify-center min-h-[400px]">

                                   <button
                                        onClick={handlePrevImage}
                                        className="absolute left-[-17px] z-10 flex h-12 w-12 items-center justify-center rounded-full bg-black text-white transition-all hover:bg-gray-800 hover:scale-110"
                                        aria-label="Previous image"
                                   >
                                        <FiChevronLeft className="text-2xl" />
                                   </button>

                                   <img
                                        src={'http://localhost:5000/sound-crafters/api/v1/' + images[currentImageIndex]}
                                        alt={`${product.title} slide ${currentImageIndex + 1}`}
                                        className="max-h-96 max-w-full  object-contain"
                                   />

                                   {images.length > 1 && (
                                        <div className="text-sm absolute bottom-0 bg-[#212121] px-4 py-1 rounded-full font-inter-medium text-white">
                                             {currentImageIndex + 1} / {images.length}
                                        </div>
                                   )}

                                   <button
                                        onClick={handleNextImage}
                                        className="absolute right-[-17px] z-10 flex h-12 w-12 items-center justify-center rounded-full bg-black text-white transition-all hover:bg-gray-800 hover:scale-110"
                                        aria-label="Next image"
                                   >
                                        <FiChevronRight className="text-2xl" />
                                   </button>
                              </div>


                         </div>

                         <div className="flex flex-col justify-start pl-5 mt-7">

                              <div className="flex items-start justify-between gap-4">
                                   <div>
                                        <h2 className="text-3xl font-inter-bold flex gap-4 items-center text-gray-900">{product.title} <p className='text-[15px] uppercase'>( {product.categoryName} )</p> </h2>
                                   </div>

                              </div>

                              <div className='font-inter-regular flex gap-1 pt-4'>
                                   <p className='text-[13px] bg-[#212121] text-white font-inter-regular px-3 py-1 rounded-md uppercase'>{product.brandName}</p>
                                   <p className='text-[13px] bg-[#212121] text-white font-inter-regular px-3 py-1 rounded-md uppercase'>{product.categoryName}</p>
                                   <p className='text-[13px] bg-[#212121] text-white font-inter-regular px-3 py-1 rounded-md'>{product.stockDTOList?.[0]?.quantity > 0 ? 'IN STOCK' : 'OUT OF STOCK'}</p>
                                   <p className='text-[13px] bg-[#212121] text-white font-inter-regular px-3 py-1 rounded-md uppercase'>{product.conditionName}</p>
                              </div>

                              <p className="text-md font-inter-regular text-gray-700 leading-relaxed mt-5 uppercase">{product.description}</p>

                              <div className=" bg-white border max-w-[90px] mt-5 border-[#e4e4e4] rounded-full p-1 flex items-center justify-center gap-4">
                                   <IoIosStar className="text-[#F4E32C]" />
                                   <div className='flex items-center gap-1'>
                                        <span className="font-inter-regular text-[14px]">{product.averageRating}.0</span>
                                        <div className="w-[2px] h-3 mx-1 bg-[#82828257]" />
                                        <span className="font-inter-regular text-[14px]">{product.totalReviews}</span>
                                   </div>
                              </div>

                              <div className='pt-5 flex gap-11'>
                                   <h1 className='font-inter-bold text-xl'>LKR {product.stockDTOList?.[0].price.toLocaleString()} . 00</h1>
                                   <button className="inline-flex items-center gap-2 underline hover:gap-3 transition-all duration-300">
                                        <span className="font-inter-regular text-md">View Product</span>
                                        <BiChevronRight className="w-4 h-4" />
                                   </button>
                              </div>

                              <div className='flex items-center gap-2 mt-5'>
                                   <button className="w-full cursor-pointer bg-[#212121] text-white font-inter-medium py-3 rounded-md transition-colors">
                                        Add to Cart
                                   </button>
                                   <button className="w-full border-2 cursor-pointer hover:text-white border-[#212121] hover:border-transparent hover:bg-[#212121] font-inter-medium py-2.5 rounded-md transition-colors">
                                        Buy Now
                                   </button>
                              </div>

                              <div className='mt-7 mx-0'>
                                   <p className='text-sm underline'>Secure payment options available</p>
                                   <PaymentOptionsComponent className='mt-3' />
                              </div>

                         </div>
                    </div>
               </div>
          </div>
     );
};

export default ProductDetailModalComponent;
