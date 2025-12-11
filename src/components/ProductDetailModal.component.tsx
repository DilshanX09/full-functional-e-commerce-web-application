'use client';

import { useState } from 'react';
import { IoIosArrowRoundBack, IoIosArrowRoundForward, IoIosStar } from 'react-icons/io';
import { FiX } from 'react-icons/fi';
import type { Product } from '../types/Product.type';
import PaymentOptionsComponent from './PaymentOptions.component';
import { useCart } from '../context/CartContext';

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


     const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);
     const [showMoveButtons, setShowMoveButtons] = useState<boolean>(false);
     const [quantity, setQuantity] = useState<number>(1);

     const { productAddToCart, productIsAdding } = useCart();

     const images = product.imageUrls && product.imageUrls.length > 1
          ? product.imageUrls
          : product.imageUrls;

     const handlePrevImage = (): void => {
          setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
     };

     const handleNextImage = (): void => {
          setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
     };

     if (!isOpen) return null;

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

                         <div className="flex flex-col p-3 items-center justify-center" onMouseEnter={() => setShowMoveButtons(true)} onMouseLeave={() => setShowMoveButtons(false)}>

                              <div className="relative w-full flex p-2 items-center justify-center min-h-[400px]">

                                   <button
                                        onClick={handlePrevImage}
                                        className={`absolute left-[-17px] z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white hover:text-white cursor-pointer text-black transition-all hover:bg-[#212121] hover:scale-110 ${showMoveButtons ? 'block' : 'hidden'}`}
                                        aria-label="Previous image"
                                   >
                                        <IoIosArrowRoundBack className="text-3xl" />
                                   </button>

                                   <img
                                        src={'http://localhost:5000/sound-crafters/api/v1/' + images[currentImageIndex]}
                                        alt={`${product.title} slide ${currentImageIndex + 1}`}
                                        className="max-h-full max-w-full object-cover"
                                   />

                                   {images.length > 1 && (
                                        <div className="text-sm absolute bottom-0 bg-[#212121] px-4 py-1 rounded-full font-inter-medium text-white">
                                             {currentImageIndex + 1} / {images.length}
                                        </div>
                                   )}

                                   <button
                                        onClick={handleNextImage}
                                        className={`absolute right-[-17px] z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white hover:text-white cursor-pointer text-black transition-all hover:bg-[#212121] hover:scale-110 ${showMoveButtons ? 'block' : 'hidden'}`}
                                        aria-label="Next image"
                                   >
                                        <IoIosArrowRoundForward className="text-3xl" />
                                   </button>
                              </div>


                         </div>

                         <div className="flex flex-col justify-start pl-5 mt-7">

                              <div className="flex items-start gap-4">
                                   <div>
                                        <h2 className="text-3xl font-inter-bold flex gap-4 items-center text-gray-900">{product.title} <p className='text-[15px] uppercase'>( {product.categoryName} )</p> </h2>
                                   </div>
                                   <div className="bg-gray-50 border border-gray-100 px-2 py-1 rounded-full max-w-[90px] flex items-center justify-center gap-2">
                                        <IoIosStar className="text-[#F4E32C]" />
                                        <div className='flex items-center gap-1'>
                                             <span className="font-inter-regular text-[14px]">{product.averageRating}</span>
                                             <div className="w-[2px] h-3 mx-1 bg-gray-300" />
                                             <span className="font-inter-regular text-[14px]">{product.totalReviews}</span>
                                        </div>
                                   </div>
                              </div>

                              <div className='font-inter-regular flex gap-1 pt-4'>
                                   <p className='text-[12px] bg-gray-50 border border-gray-100 font-inter-regular px-3 py-1 rounded-md uppercase'>{product.brandName}</p>
                                   <p className='text-[12px] bg-gray-50 border border-gray-100 font-inter-regular px-3 py-1 rounded-md uppercase'>{product.categoryName}</p>
                                   <p className='text-[12px] bg-gray-50 border border-gray-100 font-inter-regular px-3 py-1 rounded-md'>{product.quantity > 0 ? 'IN STOCK' : 'OUT OF STOCK'}</p>
                                   <p className='text-[12px] bg-gray-50 border border-gray-100 font-inter-regular px-3 py-1 rounded-md uppercase'>{product.conditionName}</p>
                              </div>

                              <div className='pt-5 flex gap-11'>
                                   <h1 className='font-inter-bold text-xl'>LKR {product.price?.toLocaleString()}</h1>
                              </div>

                              <p className="text-md font-inter-regular text-gray-700 leading-relaxed mt-3 uppercase">{product.description}</p>

                              <div className='mt-4'>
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

                              <div className='flex items-center gap-2 mt-5'>
                                   <button onClick={() => { productAddToCart(product.id.toString(), quantity); }} className="w-full cursor-pointer bg-[#212121] text-white font-inter-medium py-3 rounded-md transition-colors">
                                        {productIsAdding ? 'Adding...' : 'Add to Cart'}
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
