import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from '../../context/AuthContext.jsx';
import AdminLayout from '../../layouts/AdminLayout.jsx';
import PageLoader from '../../components/ui/PageLoader.jsx';
import Login from './Login.jsx';
import Dashboard from './Dashboard.jsx';
import ResourcePage from './ResourcePage.jsx';
import ProductsPage from './ProductsPage.jsx';
import GalleryPage from './GalleryPage.jsx';
import AccountPage from './AccountPage.jsx';
import ContentEditor, { ContentIndex } from './ContentPage.jsx';
import HelpArticle, { HelpIndex } from './HelpPage.jsx';

function RequireAuth({ children }) {
  const { admin, checking } = useAuth();
  const location = useLocation();
  if (checking) return <PageLoader />;
  if (!admin) return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />;
  return children;
}

export default function AdminApp() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="login" element={<Login />} />
        <Route element={<RequireAuth><AdminLayout /></RequireAuth>}>
          <Route index element={<Dashboard />} />
          <Route path=":resource" element={<ResourcePage />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="gallery" element={<GalleryPage />} />
          <Route path="account" element={<AccountPage />} />
          <Route path="content" element={<ContentIndex />} />
          <Route path="content/:section" element={<ContentEditor />} />
          <Route path="help" element={<HelpIndex />} />
          <Route path="help/:slug" element={<HelpArticle />} />
        </Route>
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    </AuthProvider>
  );
}
