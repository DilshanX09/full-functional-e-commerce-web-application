import React from "react";
import HeaderComponent from "./admin-panel-models/admin-panel-screen/admin-panel-component/Header.component";
import SidebarComponent from "./admin-panel-models/admin-panel-screen/admin-panel-component/Sidebar.component"
import DashboardScreen from "./admin-panel-models/admin-panel-screen/Dashbaord.screen";
import UserScreen from "./admin-panel-models/admin-panel-screen/User.screen";
import LatestProductsScreen from "./admin-panel-models/admin-panel-screen/LatestProducts.screen";
import ProductMetaManagement from "./admin-panel-models/admin-panel-screen/ProductMetaManagement.screen";
import ProductsRegistrationScreen from "./admin-panel-models/admin-panel-screen/ProductRegistration.screen";

const AdminPanelView = () => {

     const [activeTab, setActiveTab] = React.useState<string>("Dashboard");

     const renderContent = () => {
          switch (activeTab) {
               case "Dashboard":
                    return <DashboardScreen />;
               case "Users":
                    return <UserScreen />;
               case "Latest Products":
                    return <LatestProductsScreen />;
               case "Brand & Category Management":
                    return <ProductMetaManagement />;
               case "Products Registration":
                    return <ProductsRegistrationScreen />;
               default:
                    return <DashboardScreen />;
          }
     }

     return (
          <>
               <div>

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