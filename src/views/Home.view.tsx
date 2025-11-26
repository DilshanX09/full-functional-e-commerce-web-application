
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

const HomeView = () => {

     return (
          <div className="overflow-hidden">
               <HeaderComponent />
               <CarouselComponent />
               <SubHeroSectionComponent />
               <CategoriesComponent />
               <ProductListComponent title="Products" />
               <SpecialDealsCarouselComponent />
               <ProductListComponent title="Latest Products" />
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