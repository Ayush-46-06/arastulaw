import { useEffect, useState } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import SearchModal from './components/layout/SearchModal';
import BCIDisclaimerModal from './components/layout/BCIDisclaimerModal';
import ProtectedRoute from './components/common/ProtectedRoute';
import SeoHead from './components/common/SeoHead';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import BlogListPage from './pages/BlogListPage';
import BlogDetailPage from './pages/BlogDetailPage';
import InternshipPage from './pages/InternshipPage';
import ContactPage from './pages/ContactPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import BlogEditorPage from './pages/admin/BlogEditorPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function NotFoundPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <SeoHead title="Page Not Found" noindex />
      <p className="text-xs font-semibold uppercase tracking-widest text-[#9A7B4F]">404</p>
      <h1 className="font-serif-brand text-4xl font-semibold text-[#1B2B48] mt-2">
        Page Not Found
      </h1>
      <p className="mt-3 text-sm text-[#5A6577]">
        The page you requested could not be found.
      </p>
      <Link
        to="/"
        className="mt-6 inline-block rounded-lg bg-[#1B2B48] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#121E33]"
      >
        Return Home
      </Link>
    </div>
  );
}

export default function App() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [disclaimerOpen, setDisclaimerOpen] = useState(() => {
    return sessionStorage.getItem('arastu_bci_accepted') !== 'true';
  });

  useEffect(() => {
    function handleShortcut(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    }
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  function handleAcceptDisclaimer() {
    sessionStorage.setItem('arastu_bci_accepted', 'true');
    setDisclaimerOpen(false);
  }

  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-[#FAF9F6]">
          <Navbar onOpenSearch={() => setSearchOpen(true)} />

          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/blog" element={<BlogListPage />} />
              <Route path="/blog/:slug" element={<BlogDetailPage />} />
              <Route path="/internship" element={<InternshipPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />

              <Route path="/admin/login" element={<AdminLoginPage />} />
              <Route
                path="/admin"
                element={
                  <ProtectedRoute>
                    <AdminDashboardPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/blogs/new"
                element={
                  <ProtectedRoute>
                    <BlogEditorPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/blogs/edit/:id"
                element={
                  <ProtectedRoute>
                    <BlogEditorPage />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>

          <Footer onOpenDisclaimer={() => setDisclaimerOpen(true)} />
          <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
          <BCIDisclaimerModal open={disclaimerOpen} onAccept={handleAcceptDisclaimer} />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}
