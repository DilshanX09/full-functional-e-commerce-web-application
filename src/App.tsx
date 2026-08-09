import { BrowserRouter, Route, Routes } from "react-router-dom";
import HomeView from "./views/Home.view";
import AuthenticationView from "./views/Authentication.view";
import AccountVerificationView from "./views/AccountVerification.view";
import { UserProvider } from "./context/UserContext";
import ProfileView from "./views/Profile.view";
import AdminPanelView from "./views/Admin.view";
import AdminAuthenticationView from "./views/AdminAuthentication.view";
import VerificationScreen from "./views/admin-panel-models/admin-panel-auth-models/Verification.screen";
import ProductView from "./views/Product.view";
import ChangePasswordView from "./views/ChangePassword.view";
import SearchView from "./views/Search.view";
import CartView from "./views/Cart.view";

import "./App.css";
import { CartProvider } from "./context/CartContext";
import CheckoutView from "./views/Checkout.view";
import CategoryByProductsView from "./views/CategorieByProducts.view";
import { MetaInformationProvider } from "./context/MetaInformationContext";
import InvoiceView from "./views/Invoice.view";
import { ProtectedRoute } from "./guards/ProtectedRoute.guard";
import { PublicRoute } from "./guards/PublicRoute.guard";

const App = () => {
  return (
    <BrowserRouter>
      <MetaInformationProvider>
        <UserProvider>
          <CartProvider>
            <Routes>
              <Route path="/" element={<HomeView />} />
              <Route
                path="/users/authenticate"
                element={
                  <PublicRoute>
                    <AuthenticationView />
                  </PublicRoute>
                }
              />
              <Route
                path="/users/account-verification"
                element={<AccountVerificationView />}
              />
              <Route
                path="/users/profile"
                element={
                  <ProtectedRoute>
                    <ProfileView />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/users/change-password"
                element={<ChangePasswordView />}
              />
              <Route
                path="/product/:category/:id/:title"
                element={<ProductView />}
              />
              <Route path="/products/search/:page" element={<SearchView />} />
              <Route
                path="/users/cart"
                element={
                  <ProtectedRoute>
                    <CartView />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/users/checkout"
                element={
                  <ProtectedRoute>
                    <CheckoutView />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/products/category/:category/:page"
                element={<CategoryByProductsView />}
              />
              <Route path="/order/invoice/:orderId" element={<InvoiceView />} />
              <Route path="/admin-panel" element={<AdminPanelView />} />
            </Routes>
          </CartProvider>
        </UserProvider>
      </MetaInformationProvider>

      <Routes>
        <Route
          path="/admins/authenticate"
          element={<AdminAuthenticationView />}
        />
        <Route path="/admins/verification" element={<VerificationScreen />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
