import React from "react";
import { IoIosStar } from "react-icons/io";
import { FiShoppingCart, FiHeart, FiEye, FiShare2 } from "react-icons/fi";
import type { Product } from "../types/Product.type";
import ProductDetailModalComponent from "./ProductDetailModal.component";
import LinkPreviewComponent from "./LinkPreview.component";
import { useCart } from "../context/CartContext";

const ProductCardComponent: React.FC<{
  product: Product;
  visibleUserFunction?: boolean;
}> = ({ product, visibleUserFunction = true }) => {
  const [isModalOpen, setIsModalOpen] = React.useState<boolean>(false);
  const [generateModalIsOpen, setGenerateModalIsOpen] =
    React.useState<boolean>(false);
  const [productLink, setProductsLink] = React.useState<string>("");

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

  return (
    <>
      <div className="group relative bg-white overflow-hidden border-r border-neutral-200">
        {generateModalIsOpen && (
          <LinkPreviewComponent
            generateModalIsOpen={generateModalIsOpen}
            setGenerateModalIsOpen={setGenerateModalIsOpen}
            productLink={productLink}
          />
        )}

        <div
          className="rounded-[7px] p-10 cursor-pointer relative aspect-square mb-2"
          onClick={preview}
        >
          <img
            src={import.meta.env.VITE_IMAGE_BASE_URL + product.imageUrl}
            alt={product.title}
            className="w-full h-full object-contain"
          />

          <div className="text-xs uppercase flex gap-2 absolute top-3 left-3">
            <p className="p-2 inline-flex bg-gray-50 rounded-md">
              {product.categoryName}
            </p>
            <p className="p-2 inline-flex bg-gray-50 rounded-md">
              {product.brandName}
            </p>
          </div>

          <div className="absolute bottom-2 left-2 border border-gray-100 rounded-full px-2.5 py-1 flex items-center gap-1">
            <IoIosStar className="text-[#F4E32C] mb-0.5" />
            <span className="font-inter-regular text-[12px] text-[#727272]">
              {product.averageRating}
            </span>
            <div className="w-px h-2 bg-[#727272]" />
            <span className="font-inter-regular text-[12px] text-[#727272]">
              {product.totalReviews}
            </span>
          </div>
        </div>

        <div className="pb-2 cursor-pointer px-2" onClick={preview}>
          <h3 className="font-inter-medium text-[17px] text-black mt-1">
            {product.title}
          </h3>
          <p className="font-inter-regular text-[13px] mb-2 text-[#8e8e8e] uppercase">
            {product.description.length > 50
              ? `${product.description.slice(0, 50)}...`
              : product.description}
          </p>
          <div className="flex items-center gap-3">
            <p className="font-inter-medium text-gray-500 line-through text-sm">
              LKR{" "}
              {(product.price + 10000).toLocaleString("en-LK", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </p>
            <p className="font-inter-medium text-black">
              LKR{" "}
              {product?.price?.toLocaleString("en-LK", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </p>
          </div>
        </div>

        <div className="pointer-events-none absolute top-4 right-4 flex flex-col gap-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200">
          {visibleUserFunction &&
            [
              {
                icon: <FiShoppingCart className="text-gray-700 text-lg" />,
                label: "Add to cart",
                onClick: () => {
                  productAddToCart(String(product?.id), 1);
                },
              },
              {
                icon: <FiHeart className="text-gray-700 text-lg" />,
                label: "Add to wishlist",
                onClick: () => {},
              },
              {
                icon: <FiEye className="text-gray-700 text-lg" />,
                label: "View",
                onClick: () => setIsModalOpen(true),
              },
              {
                icon: <FiShare2 className="text-gray-700 text-lg" />,
                label: "Share",
                onClick: () => {
                  generateLink(product.id, product.categoryName, product.title);
                },
              },
            ].map((action) => (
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
};

export default ProductCardComponent;
