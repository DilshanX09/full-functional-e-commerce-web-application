/* eslint-disable react-hooks/exhaustive-deps */
import React from "react";
import HeaderComponent from "./admin-panel-models/admin-panel-screen/admin-panel-component/Header.component";
import SidebarComponent from "./admin-panel-models/admin-panel-screen/admin-panel-component/Sidebar.component";
import DashboardScreen from "./admin-panel-models/admin-panel-screen/Dashbaord.screen";
import UserScreen from "./admin-panel-models/admin-panel-screen/User.screen";
import LatestProductsScreen from "./admin-panel-models/admin-panel-screen/LatestProducts.screen";
import ProductMetaManagement from "./admin-panel-models/admin-panel-screen/ProductMetaManagement.screen";
import ProductsRegistrationScreen from "./admin-panel-models/admin-panel-screen/ProductRegistration.screen";
import LoadingView from "./Loading.view";
import type { Brand, Category, Condition } from "../types/MetaInformation.type";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import type { Product } from "../types/Product.type";

const AdminPanelView = () => {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = React.useState<string>("Dashboard");
  const [isLoading, setIsLoading] = React.useState<boolean>(false);

  const [adminSessionIsChecking, setAdminSessionIsChecking] =
    React.useState<boolean>(true);

  const [brands, setBrands] = React.useState<Brand[]>([]);
  const [categories, setCategories] = React.useState<Category[]>([]);
  const [conditions, setConditions] = React.useState<Condition[]>([]);
  const [product, setProduct] = React.useState<Product[]>([]);

  React.useEffect(() => {
    fetch("/api/admin/session", {
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.loggedIn) {
          setAdminSessionIsChecking(false);
          fetchProductMetaInformation();
          fetchLatestProducts();
          return;
        } else {
          navigate("/admins/authenticate");
        }
      })
      .catch(() => {
        navigate("/admins/authenticate");
      });
  }, []);

  const fetchProductMetaInformation = async () => {
    setIsLoading(true);
    await fetch("/api/products/meta-information")
      .then((response) => {
        if (response.ok) return response.json();
        else if (response.status === 401) {
          navigate("/admins/authenticate");
          return;
        } else throw new Error("Network response was not ok.");
      })
      .then((data) => {
        if (data.status) {
          if (data.brands) setBrands(data.brands);
          if (data.categories) setCategories(data.categories);
          if (data.conditions) setConditions(data.conditions);
          return;
        }
      })
      .catch(() => {
        toast.error("Failed to fetch meta informations");
      })
      .finally(() => setIsLoading(false));
  };

  const fetchLatestProducts = async () => {
    setIsLoading(true);
    await fetch("/api/products/get-all-products")
      .then((response) => {
        if (response.ok) return response.json();
        else if (response.status === 401) {
          navigate("/admins/authenticate");
          return;
        } else throw new Error("Network response was not ok.");
      })
      .then((data) => {
        if (data.status) {
          console.log(data);
          setProduct(data.products);
          return;
        }
      })
      .catch(() => {
        toast.error("Failed to fetch latest products");
      })
      .finally(() => setIsLoading(false));
  };

  function renderContent() {
    switch (activeTab) {
      case "Dashboard":
        return <DashboardScreen />;
      case "Users":
        return <UserScreen />;
      case "Latest Products":
        return <LatestProductsScreen product={product} isLoading={isLoading} />;
      case "Brand & Category Management":
        return (
          <ProductMetaManagement
            brandList={brands}
            fetchMetaData={fetchProductMetaInformation}
            categoryList={categories}
          />
        );
      case "Products Registration":
        return (
          <ProductsRegistrationScreen
            brandList={brands}
            categoryList={categories}
            conditionList={conditions}
          />
        );
      default:
        return <DashboardScreen />;
    }
  }

  if (adminSessionIsChecking || isLoading) return <LoadingView />;

  return (
    <>
      <SidebarComponent activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="ml-80 flex flex-col min-h-screen">
        <HeaderComponent />
        {renderContent()}
      </div>
    </>
  );
};

export default AdminPanelView;
