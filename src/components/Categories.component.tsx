import React from "react";
import type { Category } from "../types/MetaInformation.type";

const CategoriesComponent = () => {

     const [categories, setCategories] = React.useState<Category[]>([]);
     const [isLoading, setIsLoading] = React.useState<boolean>(true);

     React.useEffect(() => {

          setIsLoading(true);

          const loadCategories = async () => {
               await fetch('/api/products/categories')
                    .then(response => {
                         if (response.ok) return response.json();
                         else throw new Error('Network response was not ok.');
                    })
                    .then(data => {
                         if (data.status) {
                              console.log(data);
                              if (data.categories) setCategories(data.categories);
                              setIsLoading(false);
                              return;
                         }
                    })
                    .catch(() => {
                         return;
                    });
          }

          loadCategories();
     }, []);

     const loadingAnimation = () => {
          return (
               <div className="flex animate-pulse space-x-2">
                    {Array.from({ length: 5 }).map((_, index) => (
                         <div key={index} className="h-12 w-40 rounded-full bg-gray-200" />
                    ))}
               </div>
          )
     }

     return (
          <div className="container mx-auto px-4 lg:px-8">
               <h1 className="text-lg font-inter-medium uppercase my-8">Categories</h1>
               <div className="uppercase font-inter-regular flex items-center gap-3 my-4 cursor-pointer flex-wrap gap-y-2">
                    {isLoading && loadingAnimation()}
                    {!isLoading && categories.map((category) => (
                         <div key={category.id} className="px-4 py-2 border border-gray-300 rounded-full hover:bg-gray-100 transition">
                              {category.name}
                         </div>
                    ))}
               </div>
          </div>
     );
}
export default CategoriesComponent