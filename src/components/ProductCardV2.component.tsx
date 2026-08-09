import React, { useState } from "react";
import { FiShoppingCart, FiEye, FiShare2 } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import type { Product } from "../types/Product.type";
import { IoIosStar, IoIosStarHalf } from "react-icons/io";
import ProductDetailModalComponent from "./ProductDetailModal.component";
import LinkPreviewComponent from "./LinkPreview.component";

const ProductCard = ({
  product,
  visibleUserFunction = true,
}: {
  product: Product;
  visibleUserFunction?: boolean;
}) => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [generateModalIsOpen, setGenerateModalIsOpen] =
    useState<boolean>(false);
  const [productLink, setProductsLink] = useState<string>("");

  const { productAddToCart } = useCart();

  const generateLink = (
    productId: number,
    category: string,
    title: string,
  ): void => {
    setGenerateModalIsOpen(true);
    setProductsLink(
      `http://localhost:5173/product/${category.toLocaleLowerCase()}/${productId}/${title.toLocaleLowerCase()}`,
    );
  };

  const preview = () =>
    (window.location.href = `/product/${product.categoryName
      .replace(/\s+/g, "-")
      .toLocaleLowerCase()}/${product.id}/${product.title
      .replace(/\s+/g, "-")
      .toLocaleLowerCase()}`);

  const actions = [
    {
      icon: <FiEye className="text-gray-700 text-lg" />,
      label: "View",
      onClick: (e: React.MouseEvent) => {
        e.stopPropagation();
        setIsModalOpen(true);
      },
    },
    {
      icon: <FiShare2 className="text-gray-700 text-lg" />,
      label: "Share",
      onClick: (e: React.MouseEvent) => {
        e.stopPropagation();
        generateLink(product.id, product.categoryName, product.title);
      },
    },
  ];

  return (
    <>
      <div className="outline-none h-full pr-3 pb-3" key={product.id}>
        {generateModalIsOpen && (
          <LinkPreviewComponent
            generateModalIsOpen={generateModalIsOpen}
            setGenerateModalIsOpen={setGenerateModalIsOpen}
            productLink={productLink}
          />
        )}
        {/* Card Container: Pure white, border changes on hover */}
        <div className="group relative bg-white border border-gray-100 hover:border-gray-900 transition-colors duration-300 h-full flex flex-col cursor-pointer overflow-hidden">
          {/* Image Section - No background colors */}
          <div
            onClick={preview}
            className="relative w-full h-[260px] p-6 flex items-center justify-center bg-white"
          >
            <img
              src={import.meta.env.VITE_IMAGE_BASE_URL + product.imageUrl}
              alt={product.title}
              className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700 ease-in-out"
            />

            {/* Minimal Badge */}
            <div className="absolute top-0 left-4 bg-black rounded-b-md px-2 py-1 text-xs uppercase font-inter-medium">
              <span className="text-sm font-inter-medium text-white uppercase">
                {product.categoryName}
              </span>
            </div>

            {/* Floating Actions (Appears on Hover) */}
            <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 z-20">
              {visibleUserFunction &&
                actions.map((action) => (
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

            {/* Hover Action Button (Appears on Hover) */}
            <div className="absolute bottom-4 left-0 right-0 mx-auto w-10/12 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-out z-10">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  productAddToCart(String(product.id), 1);
                }}
                className="w-full bg-gray-900 cursor-pointer text-white py-3 text-sm font-inter-medium flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors"
              >
                <FiShoppingCart className="text-lg" />
                <span>QUICK ADD</span>
              </button>
            </div>
          </div>

          {/* Details Section */}
          <div className="p-5 flex flex-col flex-grow bg-white border-t border-gray-50">
            <h1 className="font-inter-medium text-[15px] text-gray-900 line-clamp-2 leading-snug mb-2">
              {product.title}
            </h1>

            <div className="flex items-center gap-1 mb-4 mt-auto">
              <div className="flex text-black text-[15px]">
                <IoIosStar />
                <IoIosStar />
                <IoIosStar />
                <IoIosStar />
                <IoIosStarHalf />
              </div>
              <span className="text-[11px] text-gray-400 font-inter-regular ml-1">
                ({product.totalReviews})
              </span>
            </div>

            <div className="flex items-end justify-between mt-auto">
              <div>
                <span className="block text-[14px] text-gray-500 line-through mb-0.5">
                  LKR{" "}
                  {(product.price + 10000).toLocaleString("en-LK", {
                    minimumFractionDigits: 2,
                  })}
                </span>
                <span className="block font-inter-bold text-[17px] text-gray-900">
                  LKR{" "}
                  {product.price?.toLocaleString("en-LK", {
                    minimumFractionDigits: 2,
                  })}
                </span>
              </div>
              <div className="text-xs text-gray-800 font-inter-regular uppercase">
                {product.brandName}
              </div>
            </div>
          </div>
        </div>
      </div>
      <ProductDetailModalComponent
        product={product}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
};

export default ProductCard;
