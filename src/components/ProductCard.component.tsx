import React from "react";
import { IoIosStar } from "react-icons/io";
import { FiShoppingCart, FiHeart, FiEye, FiShare2 } from "react-icons/fi";
import type { Product } from "../types/Product.type";
import ProductDetailModalComponent from "./ProductDetailModal.component";
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";
import { IoClose } from "react-icons/io5";

const ProductCardComponent: React.FC<{ product: Product }> = ({ product }) => {

    const [isModalOpen, setIsModalOpen] = React.useState<boolean>(false);
    const [generateModalIsOpen, setGenerateModalIsOpen] = React.useState<boolean>(false);
    const [productLink, setProductsLink] = React.useState<string>("");

    const productAddToCart = (productId: number): void => {
        console.log('[LOG]: Product adding started :', productId);
    }

    const generateLink = (productId: number, category: string, title: string): void => {
        console.log('[LOG]: Generating link :', productId);
        setGenerateModalIsOpen(true);
        setProductsLink(`http://localhost:5173/product/${productId}/${category}/${title}`);
    }

    const linkPreviewComponent = () => {

        return (

            <Dialog open={generateModalIsOpen || undefined} onClose={setGenerateModalIsOpen} className="relative z-10">

                <DialogBackdrop
                    transition
                    className="fixed inset-0 backdrop-blur-[3px] bg-black/10 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"
                />

                <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
                    <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
                        <DialogPanel
                            transition
                            className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all data-closed:translate-y-4 data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in sm:my-8 sm:w-full sm:max-w-lg data-closed:sm:translate-y-0 data-closed:sm:scale-95"
                        >
                            <div className="absolute right-3 top-4 z-100 flex h-10 w-10 items-center justify-center rounded-full bg-white border border-[#e4e4e4] text-gray-600 transition-all hover:bg-gray-50 cursor-pointer" onClick={() => setGenerateModalIsOpen(false)} aria-label="Close">
                                <IoClose />
                            </div>
                            <div className="bg-white py-4 px-3">
                                <div className="sm:flex sm:items-start">
                                    <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
                                        <DialogTitle as="h1" className="text-xl mb-5 pt-8 pl-1 font-inter-bold text-gray-900">
                                            Copy link
                                        </DialogTitle>
                                        <div className="w-full mb-5">
                                            <div onClick={() => { navigator.clipboard.writeText(productLink.replaceAll(' ', '-')); }} className="border cursor-pointer text-[14px] w-full border-gray-300 px-4 py-3 rounded-full">{productLink.replaceAll(' ', '-')}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </DialogPanel>
                    </div>
                </div>
            </Dialog>
        );
    }

    const goToPreview = () => window.location.href = `/product/${product.id}/${product.categoryName.replace(/\s+/g, '-')}/${product.title.replace(/\s+/g, '-')}`;

    return (
        <>
            <div className="group relative bg-white rounded-lg overflow-hidden hover:scale-105 transform transition-all duration-300 ease-out">

                {generateModalIsOpen && linkPreviewComponent()}

                <div className="rounded-[7px] p-3 cursor-pointer relative aspect-square mb-2" onClick={goToPreview}>

                    <img
                        src={'http://localhost:5000\\sound-crafters\\api\\v1\\' + product.imageUrl}
                        alt={product.title}
                        className="w-full h-full object-contain"
                    />

                    <div className="absolute bottom-2 left-0 bg-gray-50 rounded-full px-2.5 py-1 flex items-center gap-1">
                        <IoIosStar className="text-[#F4E32C] mb-0.5" />
                        <span className="font-inter-regular text-[12px] text-[#727272]">{product.averageRating}</span>
                        <div className="w-px h-2 bg-[#727272]" />
                        <span className="font-inter-regular text-[12px] text-[#727272]">{product.totalReviews}</span>
                    </div>

                </div>

                <div className="pb-2 cursor-pointer" onClick={goToPreview}>
                    <div className="flex gap-1 my-2">
                        <p className="bg-gray-50 text-gray-500 inline-flex px-2 py-0.5 rounded text-[12px] uppercase">{product.brandName}</p>
                        <p className="bg-gray-50 text-gray-500 inline-flex px-2 py-0.5 rounded text-[12px] uppercase">{product.categoryName}</p>
                    </div>
                    <h3 className="font-inter-medium text-[17px] text-black mt-1">{product.title}</h3>
                    <p className="font-inter-regular text-[13px] text-[#8e8e8e] mb-2 uppercase">{product.description}</p>
                    <p className="font-inter-medium text-[14px] text-black">Rs. {product?.price?.toLocaleString()} .00</p>
                </div>

                <div className="pointer-events-none absolute top-4 right-4 flex flex-col gap-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200">
                    {[{
                        icon: <FiShoppingCart className="text-gray-700 text-lg" />, label: "Add to cart", onClick: () => { productAddToCart(product.id) }
                    }, {
                        icon: <FiHeart className="text-gray-700 text-lg" />, label: "Add to wishlist", onClick: () => { }
                    }, {
                        icon: <FiEye className="text-gray-700 text-lg" />, label: "View", onClick: () => setIsModalOpen(true)
                    }, {
                        icon: <FiShare2 className="text-gray-700 text-lg" />, label: "Share", onClick: () => { generateLink(product.id, product.categoryName, product.title) }
                    }].map((action) => (
                        <button
                            key={action.label}
                            type="button"
                            onClick={action.onClick}
                            className="pointer-events-auto cursor-pointer flex h-10 w-10 items-center justify-center rounded-full bg-white border border-[#e4e4e4] transition-transform duration-200 hover:scale-105 hover:shadow-md"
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