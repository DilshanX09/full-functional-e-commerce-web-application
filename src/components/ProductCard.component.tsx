import { useState } from "react";
import { IoIosStar } from "react-icons/io";
import { FiShoppingCart, FiHeart, FiEye, FiShare2 } from "react-icons/fi";
import type { Product } from "../types/Product.type";
import ProductDetailModalComponent from "./ProductDetailModal.component";

const ProductCardComponent = ({ product }: { product: Product }) => {

    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

    const imageUrl = product.imageUrls[0] || '';
    console.log('http://localhost:5000/sound-crafters/api/v1/' + imageUrl)

    return (
        <>
            <div className="group relative bg-white rounded-lg overflow-hidden">

                <div className="rounded-[7px] p-2 relative aspect-square mb-2">
                    <img
                        src={'http://localhost:5000\\sound-crafters\\api\\v1\\' + imageUrl}
                        alt={product.title}
                        className="w-full h-full p-5 object-contain"
                    />

                    <div className="absolute bottom-2 left-0 bg-[#212121] rounded-full px-2.5 py-1 flex items-center gap-1">
                        <IoIosStar className="text-[#F4E32C] mb-0.5" />
                        <span className="font-inter-regular text-[12px] text-[#b9b8b8]">{product.averageRating}</span>
                        <div className="w-px h-2 bg-[#b9b8b8]" />
                        <span className="font-inter-regular text-[12px] text-[#b9b8b8]">{product.totalReviews}</span>
                    </div>
                </div>

                <div className="pb-2">
                    <div className="flex gap-1 my-2">
                        <p className="bg-[#212121] text-white inline-flex px-2 py-0.5 rounded text-[12px] uppercase">{product.brandName}</p>
                        <p className="bg-[#212121] text-white inline-flex px-2 py-0.5 rounded text-[12px] uppercase">{product.categoryName}</p>
                    </div>
                    <h3 className="font-inter-medium text-[17px] text-black mt-1">{product.title}</h3>
                    <p className="font-inter-regular text-[13px] text-[#8e8e8e] mb-2 uppercase">{product.description}</p>
                    <p className="font-inter-medium text-[14px] text-black">Rs. {product.stockDTOList?.[0]?.price.toLocaleString()} .00</p>
                </div>

                <div className="pointer-events-none absolute top-4 right-4 flex flex-col gap-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                    {[{
                        icon: <FiShoppingCart className="text-gray-700 text-lg" />, label: "Add to cart", onClick: () => { }
                    }, {
                        icon: <FiHeart className="text-gray-700 text-lg" />, label: "Add to wishlist", onClick: () => { }
                    }, {
                        icon: <FiEye className="text-gray-700 text-lg" />, label: "View", onClick: () => setIsModalOpen(true)
                    }, {
                        icon: <FiShare2 className="text-gray-700 text-lg" />, label: "Share", onClick: () => { }
                    }].map((action) => (
                        <button
                            key={action.label}
                            type="button"
                            onClick={action.onClick}
                            className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full bg-white border border-[#e4e4e4] transition-transform duration-200 hover:scale-105 hover:shadow-md"
                            aria-label={action.label}
                        >
                            {action.icon}
                        </button>
                    ))}
                </div>
            </div>
            <ProductDetailModalComponent
                product={product}
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </>
    );
}

export default ProductCardComponent;