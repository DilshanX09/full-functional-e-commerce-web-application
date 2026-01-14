import { IoIosStar, IoIosStarHalf } from "react-icons/io";
import Slider from "react-slick";
import type { Product } from "../types/Product.type";

function LatestProductsList({
  className,
  products,
  isLoading,
}: {
  className?: string;
  products: Product[];
  isLoading: boolean;
}) {
  const settings = {
    dots: false,
    infinite: true,
    speed: 2000,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 1500,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          infinite: true,
          dots: false,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  const productCard = (product: Product) => {
    return (
      <div
        className="px-2 cursor-pointer"
        onClick={() => {
          window.location.href = `/product/${product.categoryName
            .replace(/\s+/g, "-")
            .toLocaleLowerCase()}/${product.id}/${product.title
            .replace(/\s+/g, "-")
            .toLocaleLowerCase()}`;
        }}
      >
        <div className="border-r border-[#e4e4e4] px-6 py-3 h-full min-h-[170px] max-h-[170px]">
          <div className="flex items-center gap-6">
            <img
              src={import.meta.env.VITE_IMAGE_BASE_URL + product.imageUrl}
              alt="product"
              className="w-[120px] h-[120px] object-cover"
            />
            <div>
              <h1 className="font-inter-medium text-lg">
                {product.title} -{" "}
                <span className="uppercase text-sm text-gray-600 text-inter-regular">
                  ( {product.conditionName} )
                </span>
              </h1>
              <p className="text-sm pt-2 uppercase">{product.description}</p>
              <div className="text-xs pt-1 flex items-center gap-2">
                <p className="uppercase bg-gray-50 inline-flex p-1 rounded-md">
                  {product.categoryName}
                </p>
                <p className="uppercase bg-gray-50 inline-flex p-1 rounded-md">
                  {product.brandName}
                </p>
              </div>
              <p className="py-1">
                <div className="flex items-center gap-1">
                  <div className="flex">
                    <IoIosStar className="text-[#F4E32C]" />
                    <IoIosStar className="text-[#F4E32C]" />
                    <IoIosStar className="text-[#F4E32C]" />
                    <IoIosStar className="text-[#F4E32C]" />
                    <IoIosStarHalf className="text-[#F4E32C]" />
                  </div>
                  <span className="font-inter-regular text-xs">
                    {product.averageRating}
                  </span>
                  <div className="w-[2px] h-3 bg-[#828282]" />
                  <span className="font-inter-regular text-xs">
                    {product.totalReviews}
                  </span>
                </div>
              </p>
              <div className="flex items-center gap-3">
                <h1 className="text-inter-medium text-sm text-gray-500 line-through">
                  LKR{" "}
                  {(product.price + 10000).toLocaleString("en-LK", {
                    maximumFractionDigits: 2,
                    minimumFractionDigits: 2,
                  })}
                </h1>
                <h1 className="text-inter-bold">
                  LKR{" "}
                  {product.price?.toLocaleString("en-LK", {
                    maximumFractionDigits: 2,
                    minimumFractionDigits: 2,
                  })}
                </h1>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className={`container mx-auto px-4 ${className}`}>
      <h1 className="text-xl font-inter-bold uppercase my-8">
        Latest Products
      </h1>
      {isLoading && (
        <div className="animate-pulse flex items-center gap-2 w-full h-[170px]">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div key={idx} className="h-45 w-100 bg-gray-100 rounded-lg mb-4" />
          ))}
        </div>
      )}
      {!isLoading && (
        <Slider {...settings} className="my-5 w-full mx-0">
          {products.slice(0, 5).map((product, idx) => (
            <div key={idx}>{productCard(product)}</div>
          ))}
        </Slider>
      )}
    </div>
  );
}

export default LatestProductsList;
