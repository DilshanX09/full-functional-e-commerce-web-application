import HeaderComponent from "../components/Header.component";
import ProductListComponent from "../components/ProductsList.component";
import ServicesComponent from "../components/Services.component.tsx";
import EventComponent from "../components/Events.component";
import CustomerFeedbackCardComponent from "../components/CustomerFeedbackCard.component";
import FooterComponent from "../components/Footer.component.tsx";
import React from "react";
import type { Product } from "../types/Product.type";
// import { toast } from "react-toastify";
import ToastComponent from "../components/Toast.component";
// import { toastComponentOptions } from "../util/Toast.options";
import StaticCategoriesComponent from "../components/StaticCategories.component";
import LatestProductsList from "../components/LatestProductsList.component";
import NewslettersComponent from "../components/Newsletters.component.tsx";
import CarouselComponent from "../components/Carousel.component.tsx";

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
        .catch(
          () => console.log("Failed to load products"),
          // toast.error("Failed to load products", toastComponentOptions),
        );
    };

    loadProducts();
  }, []);

  return (
    <div className="overflow-hidden">
      <ToastComponent />
      <HeaderComponent />
      <CarouselComponent />

      {/* <HeroComponent /> */}

      <StaticCategoriesComponent />

      <LatestProductsList
        className="mb-15"
        products={products}
        isLoading={productsIsLoading}
      />

      <ProductListComponent
        className="px-8"
        isLoading={productsIsLoading}
        products={products}
      />

      {/* <SpecialDealsCarouselComponent /> */}

      {/* <ProductListComponent
        className="px-8"
        isLoading={productsIsLoading}
        products={products}
      /> */}

      <CustomerFeedbackCardComponent />

      {/* <BrandsComponent /> */}

      <EventComponent />
      <ServicesComponent />
      <NewslettersComponent />
      <FooterComponent />
    </div>
  );
};

export default HomeView;
