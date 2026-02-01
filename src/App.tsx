import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from './components/AppLayout'
import { AdminLayout } from './components/AdminLayout'
import { ProtectedRoute } from './components/ProtectedRoute'
import { CallbackPage } from './pages/CallbackPage'
import { AdminOrdersPage } from './pages/admin/AdminOrdersPage'
import { AdminProductsPage } from './pages/admin/AdminProductsPage'
import { AppHomePage } from './pages/admin/AppHomePage'
import { CheckOrderPage } from './pages/public/CheckOrderPage'
import { CheckoutPage } from './pages/public/CheckoutPage'
import { ProductPage } from './pages/public/ProductPage'
import { StorefrontPage } from './pages/public/StorefrontPage'

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Navigate to="/t/demo-shop" replace />} />
      <Route path="/callback" element={<CallbackPage />} />

      <Route path="/t/:tenantSlug" element={<AppLayout />}>
        <Route index element={<StorefrontPage />} />
        <Route path="p/:productSlug" element={<ProductPage />} />
        <Route path="checkout/:productSlug" element={<CheckoutPage />} />
        <Route path="check-order" element={<CheckOrderPage />} />
      </Route>

      <Route
        path="/app"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AppHomePage />} />
        <Route path=":tenantSlug/products" element={<AdminProductsPage />} />
        <Route path=":tenantSlug/orders" element={<AdminOrdersPage />} />
      </Route>
    </Routes>
  </BrowserRouter>
)

export default App
