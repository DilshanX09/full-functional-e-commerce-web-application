/* eslint-disable react-hooks/exhaustive-deps */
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
import { useNavigate } from "react-router-dom";


const AdminPanelView = () => {

     const navigate = useNavigate();

     const [activeTab, setActiveTab] = React.useState<string>("Dashboard");
     const [isLoading, setIsLoading] = React.useState<boolean>(false);

     const [checkAdminSession, setCheckAdminSession] = React.useState<boolean>(false);

     const [brands, setBrands] = React.useState<Brand[]>([]);
     const [categories, setCategories] = React.useState<Category[]>([]);
     const [conditions, setConditions] = React.useState<Condition[]>([]);


     React.useEffect(() => {
          setCheckAdminSession(true);
          fetch("/api/admin/session", {
               credentials: "include"
          })
               .then(res => res.json())
               .then(data => {
                    if (!data.loggedIn) {
                         navigate("/admins/authenticate");
                    } else {
                         setCheckAdminSession(false);
                         fetchProductMetaInformation();
                         return;
                    }
               })
               .catch(() => {
                    navigate("/admins/authenticate");
               });
     }, []);

     const fetchProductMetaInformation = async () => {
          setIsLoading(true);
          await fetch('/api/products/meta-information')
               .then(response => {
                    if (response.ok) return response.json();
                    else if (response.status === 401) {
                         // Handle unauthorized access
                         navigate('/admins/authenticate');
                         setIsLoading(false);
                         return;
                    }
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

     function renderContent() {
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
                         fetchMetaData={fetchProductMetaInformation}
                         categoryList={categories} />;
               case "Products Registration":
                    return <ProductsRegistrationScreen
                         brandList={brands}
                         categoryList={categories}
                         conditionList={conditions} />;
               default:
                    return <DashboardScreen />;
          }
     }

     if (checkAdminSession) return <LoadingView />;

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