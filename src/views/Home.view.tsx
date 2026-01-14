import HeaderComponent from "../components/Header.component";
import HeroComponent from "../components/Hero.component";
import CategoriesComponent from "../components/Categories.component";
import SpecialDealsCarouselComponent from "../components/SpecialDealsCarousel.component";
import ProductListComponent from "../components/ProductsList.component";
import ServicesComponent from "../components/Services.component";
import EventComponent from "../components/Events.component";
import CustomerFeedbackCardComponent from "../components/CustomerFeedbackCard.component";
import BrandsComponent from "../components/Brands.component";
import FooterComponent from "../components/Footer.component";
import React from "react";
import type { Product } from "../types/Product.type";
import { toast } from "react-toastify";
import NewslettersComponent from "../components/Newsletters.component";
import ToastComponent from "../components/Toast.component";
import { toastComponentOptions } from "../util/Toast.options";
import StaticCategoriesComponent from "../components/StaticCategories.component";
import LatestProductsList from "../components/LatestProductsList.component";

const HomeView = () => {
  const [productsIsLoading, setProductsIsLoading] =
    React.useState<boolean>(false);
  const [products, setProducts] = React.useState<Product[]>([]);

  React.useEffect(() => {
    setProductsIsLoading(true);
    const loadProducts = async () => {
      await fetch("/api/products/get-all-products")
        .then((response) => {
          if (response.ok) return response.json();
          throw new Error("Failed to fetch products");
        })
        .then((data) => {
          if (data.status) {
            setProducts(data.products);
            setProductsIsLoading(false);
            return;
          }
        })
        .catch(() =>
          toast.error("Failed to load products", toastComponentOptions)
        );
    };

    loadProducts();
  }, []);

  return (
    <div className="overflow-hidden">
      <ToastComponent />
      <HeaderComponent />
      <HeroComponent />
      <StaticCategoriesComponent />
      <LatestProductsList
        className="mb-15"
        products={products}
        isLoading={productsIsLoading}
      />
      {/* <CategoriesComponent /> */}
      <ProductListComponent
        isLoading={productsIsLoading}
        products={products}
        title="Products"
      />
      <SpecialDealsCarouselComponent />
      <ProductListComponent isLoading={productsIsLoading} products={products} />
      <ServicesComponent />
      <CustomerFeedbackCardComponent />
      <EventComponent />
      <BrandsComponent />
      <NewslettersComponent />
      <FooterComponent />
    </div>
  );
};

export default HomeView;
