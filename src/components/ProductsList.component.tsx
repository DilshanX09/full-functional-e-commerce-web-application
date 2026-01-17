import type { Product } from "../types/Product.type";
import ProductCardComponent from "./ProductCard.component";

interface ProductsListProps {
  title?: string;
  isLoading?: boolean;
  products?: Product[];
  className?: string;
  visibleUserFunction?: boolean;
}

const ProductListComponent = ({
  title = undefined,
  isLoading = true,
  products = [],
  className,
  visibleUserFunction = true,
}: ProductsListProps) => {
  return (
    <div className={`container mx-auto ${className}`}>
      {title && (
        <h1 className="text-xl font-inter-bold uppercase my-8">{title}</h1>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-12">
        {isLoading &&
          Array.from({ length: 10 }).map((_, idx) => (
            <div key={idx} className="animate-pulse bg-white rounded-lg">
              <div className="bg-gray-100 rounded-lg h-70 mb-4" />
              <div className="flex items-center gap-1 mb-3">
                <div className="h-7 bg-gray-100 rounded-md w-16" />
                <div className="h-7 bg-gray-100 rounded-md w-16" />
              </div>
              <div className="h-3 bg-gray-100 rounded-md w-full mb-1" />
              <div className="h-3 bg-gray-100 rounded-md w-full mb-1" />
              <div className="h-3 bg-gray-100 rounded-md w-full mb-3" />
              <div className="h-5 bg-gray-100 rounded-md w-1/2" />
            </div>
          ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-5 mb-12 border border-neutral-200 divide-y divide-neutral-100">
        {!isLoading &&
          products.map((product) => (
            <ProductCardComponent
              key={product.id}
              product={product}
              visibleUserFunction={visibleUserFunction}
            />
          ))}
      </div>
    </div>
  );
};

export default ProductListComponent;
