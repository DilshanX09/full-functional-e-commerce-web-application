import Slider from "react-slick";
import type { Product } from "../types/Product.type";
import { useNavigate, type NavigateFunction } from "react-router-dom";
import ProductCard from "./ProductCardV2.component";

function LatestProductsList({
  className,
  products,
  isLoading,
}: {
  className?: string;
  products: Product[];
  isLoading: boolean;
}) {
  const navigation: NavigateFunction = useNavigate();

  const settings = {
    dots: false,
    infinite: true,
    speed: 700,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    pauseOnHover: true,
    cssEase: "cubic-bezier(0.87, 0, 0.13, 1)",
    responsive: [
      { breakpoint: 1280, settings: { slidesToShow: 3 } },
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <div className={`container mx-auto px-4 lg:px-8 ${className}`}>
      <div className="flex items-center justify-between my-10">
        <h1 className="text-xl font-inter-bold text-gray-900 tracking-wider">
          NEW ARRIVALS
        </h1>
        <button
          onClick={() => navigation("/products/search/1")}
          className="text-sm font-inter-medium text-gray-500 hover:text-gray-900 transition-colors uppercase tracking-widest"
        >
          View All
        </button>
      </div>

      {isLoading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div
              key={idx}
              className="animate-pulse flex flex-col border border-gray-100 h-[420px] p-5"
            >
              <div className="w-full h-[220px] bg-gray-100 mb-6" />
              <div className="h-4 w-3/4 bg-gray-100 mb-3" />
              <div className="h-4 w-1/2 bg-gray-100 mb-6" />
              <div className="mt-auto h-6 w-1/3 bg-gray-100" />
            </div>
          ))}
        </div>
      )}

      {!isLoading && (
        <div className="-mx-3">
          <Slider {...settings} className="w-full pb-8 latest-products-slider">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </Slider>
        </div>
      )}
    </div>
  );
}

export default LatestProductsList;
