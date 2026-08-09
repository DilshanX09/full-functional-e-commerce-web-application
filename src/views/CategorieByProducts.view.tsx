/* eslint-disable react-hooks/exhaustive-deps */
import { useParams } from "react-router-dom";
import FooterComponent from "../components/Footer.component";
import HeaderComponent from "../components/Header.component";
import React from "react";
import type { Product } from "../types/Product.type";
import ProductListComponent from "../components/ProductsList.component";
import BreadcrumbsComponent from "../components/Breadcrumbs.component";

const CategoryByProductsView = () => {
  const { category } = useParams();

  const [products, setProducts] = React.useState<Product[]>([]);
  const [isLoading, setIsLoading] = React.useState<boolean>(false);

  const loadCategoryProducts = async (): Promise<void> => {
    setIsLoading(true);
    await fetch(`/api/products/get-all-products?category=${category}`, {
      credentials: "include",  })
      .then((response) => response.json())
      .then((data) => {
        if (data.status) setProducts(data.products);
        return;
      })
      .catch((error) => {
        console.error("Error fetching category products:", error);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  React.useEffect(() => {
    loadCategoryProducts();
  }, [category]);

  return (
    <>
      <HeaderComponent />
      <div className="container mx-auto px-8 mt-10">
        <BreadcrumbsComponent
          list={[
            { label: "Home", href: "/" },
            { label: "Categories" },
            { label: category || "", href: `/products/category/${category}/1` },
          ]}
        />
      </div>

      <main className="container mx-auto px-8 mb-20 mt-10">
        <h1 className="text-xl font-inter-medium mb-1">Products in Category</h1>
        <p className="text-gray-600">Your selected category is {category}</p>

        {products.length === 0 && !isLoading && (
          <p className="mt-20 text-gray-500 text-center text-xl">
            No products found in this category.
          </p>
        )}

        <ProductListComponent products={products} isLoading={isLoading} />
      </main>
      <FooterComponent />
    </>
  );
};

export default CategoryByProductsView;
