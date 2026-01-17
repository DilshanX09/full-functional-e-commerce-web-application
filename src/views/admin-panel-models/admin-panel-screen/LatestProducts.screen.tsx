import BreadcrumbsComponent from "../../../components/Breadcrumbs.component";
import type { Product } from "../../../types/Product.type";
import ProductListComponent from "../../../components/ProductsList.component";
import React from "react";
import Pagination from "../../../components/pagination.component";

interface LatestProducts {
  product: Product[];
  isLoading: boolean;
}

const LatestProductsScreen: React.FC<LatestProducts> = ({
  product,
  isLoading,
}) => {
  const productPerPage: number = 10;
  const [currentPage, setCurrentPage] = React.useState<number>(1);

  const indexOfLastProduct: number = currentPage * productPerPage;
  const indexOfFirstProduct: number = indexOfLastProduct - productPerPage;
  const currentProducts: Product[] = product.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );

  return (
    <>
      <div className="px-22 my-10">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-inter-bold uppercase">
              Latest Products
            </h1>
            <p className="font-inter-regular text-gray-600 text-sm">
              Just launched products
            </p>
          </div>
          <BreadcrumbsComponent
            list={[{ label: "Products" }, { label: "Latest Products" }]}
          />
        </div>
        <p className="mt-5 max-w-4xl">
          Manage the latest products listed on the platform from this panel.
          Here you can view, monitor, and organize newly launched items to
          ensure they meet quality standards and are properly showcased to
          users.
        </p>
      </div>

      <ProductListComponent
        products={currentProducts}
        isLoading={isLoading}
        visibleUserFunction={false}
      />

      <Pagination
        className="mb-20"
        totalPages={Math.ceil(product.length / productPerPage)}
        currentPage={currentPage}
        onPageChange={(page) => setCurrentPage(page)}
      />
    </>
  );
};

export default LatestProductsScreen;
