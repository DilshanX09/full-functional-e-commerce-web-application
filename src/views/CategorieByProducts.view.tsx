import { useParams } from "react-router-dom";
import FooterComponent from "../components/Footer.component";
import HeaderComponent from "../components/Header.component";

const CategoryByProductsView = () => {

     const { category, page } = useParams();

     return (
          <>
               <HeaderComponent />

               <main className="container mx-auto px-8 mb-20 mt-10">

                    <h1 className="text-2xl font-inter-medium mb-1">Products in Category</h1>
                    <p className="text-gray-600">Your selected category is {category}</p>

                    <section className="mt-10">
                         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                              {/* Product cards would be rendered here based on the category and page */}
                              <p>Displaying products for category: {category} on page: {page}</p>
                         </div>
                    </section>

               </main>

               <FooterComponent />
          </>
     )
}

export default CategoryByProductsView;