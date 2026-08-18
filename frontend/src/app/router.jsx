import { Route, Routes } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import HomePage from '../features/products/pages/HomePage';
import ProductsPage from '../features/products/pages/ProductsPage';
import ProductDetailsPage from '../features/products/pages/ProductDetailsPage';
import CartPage from '../features/cart/pages/CartPage';
import CheckoutPage from '../features/orders/pages/CheckoutPage';
import ContactPage from '../pages/ContactPage';
import AdminLoginPage from '../features/admin/pages/AdminLoginPage';
import AdminDashboardPage from '../features/admin/pages/AdminDashboardPage';
import AdminProductsPage from '../features/admin/pages/AdminProductsPage';
import AdminProductFormPage from '../features/admin/pages/AdminProductFormPage';
import AdminOrdersPage from '../features/admin/pages/AdminOrdersPage';
import AdminUsersPage from '../features/admin/pages/AdminUsersPage';
import AdminInventoryPage from '../features/admin/pages/AdminInventoryPage';
import AdminUploadsPage from '../features/admin/pages/AdminUploadsPage';
import AdminLogsPage from '../features/admin/pages/AdminLogsPage';
import AdminSettingsPage from '../features/admin/pages/AdminSettingsPage';
import AdminLayout from '../features/admin/components/AdminLayout';
import ProtectedRoute from '../features/admin/components/ProtectedRoute';

function AppRouter() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="products/:slug" element={<ProductDetailsPage />} />
        <Route path="cart" element={<CartPage />} />
        <Route path="checkout" element={<CheckoutPage />} />
        <Route path="contact" element={<ContactPage />} />
      </Route>

      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route path="/admin" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
        <Route index element={<AdminDashboardPage />} />
        <Route path="products" element={<AdminProductsPage />} />
        <Route path="products/new" element={<AdminProductFormPage />} />
        <Route path="products/:id/edit" element={<AdminProductFormPage />} />
        <Route path="orders" element={<AdminOrdersPage />} />
        <Route path="users" element={<AdminUsersPage />} />
        <Route path="inventory" element={<AdminInventoryPage />} />
        <Route path="uploads" element={<AdminUploadsPage />} />
        <Route path="logs" element={<AdminLogsPage />} />
        <Route path="settings" element={<AdminSettingsPage />} />
      </Route>
    </Routes>
  );
}

export default AppRouter;
