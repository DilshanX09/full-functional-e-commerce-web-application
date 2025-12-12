import { BrowserRouter, Route, Routes } from 'react-router-dom';
import HomeView from './views/Home.view';
import AuthenticationView from './views/Authentication.view';
import AccountVerificationView from './views/AccountVerification.view';
import { UserProvider } from './context/UserContext';
import ProfileView from './views/Profile.view';
import AdminPanelView from './views/Admin.view';
import AdminAuthenticationView from './views/AdminAuthentication.view';
import VerificationScreen from './views/admin-panel-models/admin-panel-auth-models/Verification.screen';
import ProductView from './views/Product.view';
import ChangePasswordView from './views/ChangePassword.view';
import SearchView from './views/Search.view';
import CartView from './views/Cart.view';

import './App.css';
import { CartProvider } from './context/CartContext';

const App = () => {
  return (
    <BrowserRouter>
      <UserProvider>
        <CartProvider>
          <Routes>
            <Route path="/" element={<HomeView />} />
            <Route path="/users/authenticate" element={<AuthenticationView />} />
            <Route path="/users/account-verification" element={<AccountVerificationView />} />
            <Route path="/users/profile" element={<ProfileView />} />
            <Route path="/users/change-password" element={<ChangePasswordView />} />

            <Route path="/admin-panel" element={<AdminPanelView />} />
            <Route path="/admins/authenticate" element={<AdminAuthenticationView />} />
            <Route path="/admins/verification" element={<VerificationScreen />} />

            <Route path="/product/:id/:category/:title" element={<ProductView />} />

            <Route path="/products/search/:page" element={<SearchView />} />

            <Route path="/users/cart" element={<CartView />} />

          </Routes>
        </CartProvider>
      </UserProvider>
    </BrowserRouter>
  );
}

export default App;
