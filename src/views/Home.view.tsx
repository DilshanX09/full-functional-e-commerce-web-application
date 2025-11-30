
import CarouselComponent from "../components/Carousel.component";
import HeaderComponent from "../components/Header.component";
import SubHeroSectionComponent from "../components/SubHeroSection.component";
import CategoriesComponent from "../components/Categories.component";
import SpecialDealsCarouselComponent from "../components/SpecialDealsCarousel.component";
import ProductListComponent from "../components/ProductsList.component";
import ServicesComponent from "../components/Services.component";
import EventComponent from "../components/Events.component";
import CustomerFeedbackCardComponent from "../components/CustomerFeedbackCard.component";
import BrandsComponent from "../components/Brands.component";
import NewsLattersComponent from "../components/NewsLatters.component";
import FooterComponent from "../components/Footer.component";
import React from "react";
import type { Product } from "../types/Product.type";
import { toast, ToastContainer, Zoom } from "react-toastify";

const alertToastOptions = {
     position: "bottom-right" as const,
     autoClose: 2000,
     hideProgressBar: true,
     closeOnClick: true,
     pauseOnHover: false,
     draggable: true,
     theme: "dark" as const,
     transition: Zoom,
     className: "font-inter-regular text-[13px]",
};

const HomeView = () => {

     const [productsIsLoading, setProductsIsLoading] = React.useState<boolean>(false);
     const [products, setProducts] = React.useState<Product[]>([]);

     React.useEffect(() => {
          setProductsIsLoading(true);
          const loadProducts = async () => {
               await fetch('/api/products/get-all-products')
                    .then(response => {
                         if (response.ok) return response.json();
                         throw new Error('Failed to fetch products');
                    })
                    .then(data => {
                         if (data.status) setProducts(data.products);
                         return;
                    })
                    .catch(() => toast.error('Failed to load products', alertToastOptions))
                    .finally(() => setProductsIsLoading(false));
          }

          loadProducts();
     }, []);

     return (
          <div className="overflow-hidden">

               <ToastContainer
                    position="bottom-right"
                    autoClose={2000}
                    newestOnTop={true}
                    closeOnClick
                    rtl={false}
                    pauseOnFocusLoss
                    draggable
                    pauseOnHover
                    theme="dark"
                    transition={Zoom}
               />

               <HeaderComponent products={products} />
               <CarouselComponent />
               <SubHeroSectionComponent />
               <CategoriesComponent />
               <ProductListComponent
                    title="Products"
                    isLoading={productsIsLoading}
                    products={products}
               />
               <SpecialDealsCarouselComponent />
               <ProductListComponent title="Latest Products" isLoading={productsIsLoading} products={products} />
               <ServicesComponent />
               <CustomerFeedbackCardComponent />
               <EventComponent />
               <BrandsComponent />
               <NewsLattersComponent />
               <FooterComponent />
          </div>
     );

}

export default HomeView;