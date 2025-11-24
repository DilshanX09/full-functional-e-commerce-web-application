import React from "react";
import HeaderComponent from "./admin-panel-models/admin-panel-screen/admin-panel-component/Header.component";
import SidebarComponent from "./admin-panel-models/admin-panel-screen/admin-panel-component/Sidebar.component"
import DashboardScreen from "./admin-panel-models/admin-panel-screen/Dashbaord.screen";
import UserScreen from "./admin-panel-models/admin-panel-screen/User.screen";
import LatestProductsScreen from "./admin-panel-models/admin-panel-screen/LatestProducts.screen";
import ProductMetaManagement from "./admin-panel-models/admin-panel-screen/ProductMetaManagement.screen";
import ProductsRegistrationScreen from "./admin-panel-models/admin-panel-screen/ProductRegistration.screen";
import LoadingView from "./Loading.view";
import type { Brand, Category, Condition } from "../types/MetaInformation.type";


const AdminPanelView = () => {

     const [activeTab, setActiveTab] = React.useState<string>("Dashboard");
     const [isLoading, setIsLoading] = React.useState<boolean>(false);

     const [brands, setBrands] = React.useState<Brand[]>([]);
     const [categories, setCategories] = React.useState<Category[]>([]);
     const [conditions, setConditions] = React.useState<Condition[]>([]);

     React.useEffect(() => {
          const fetchProductMetaInformation = async () => {
               setIsLoading(true);
               await fetch('/api/products/meta-information')
                    .then(response => {
                         if (response.ok) return response.json();
                         else throw new Error('Network response was not ok.');
                    })
                    .then(data => {
                         if (data.status) {
                              if (data.brands) setBrands(data.brands);
                              if (data.categories) setCategories(data.categories);
                              if (data.conditions) setConditions(data.conditions);
                              setIsLoading(false);
                              return;
                         } else {
                              setIsLoading(false)
                              return;
                         }
                    })
                    .catch(error => {
                         console.log(error);
                         setIsLoading(false);
                         return;
                    });
          }

          fetchProductMetaInformation();
     }, []);

     const renderContent = () => {
          switch (activeTab) {
               case "Dashboard":
                    return <DashboardScreen />;
               case "Users":
                    return <UserScreen />;
               case "Latest Products":
                    return <LatestProductsScreen />;
               case "Brand & Category Management":
                    return <ProductMetaManagement
                         brandList={brands}
                         categoryList={categories}
                    />;
               case "Products Registration":
                    return <ProductsRegistrationScreen
                         brandList={brands}
                         categoryList={categories}
                         conditionList={conditions}
                    />;
               default:
                    return <DashboardScreen />;
          }
     }

     return (
          <>
               <div>

                    {isLoading && <LoadingView />}

                    <SidebarComponent activeTab={activeTab} setActiveTab={setActiveTab} />

                    <div className="ml-80 flex flex-col min-h-screen">

                         <HeaderComponent />

                         {renderContent()}

                    </div>
               </div>
          </>
     );
}

export default AdminPanelView;