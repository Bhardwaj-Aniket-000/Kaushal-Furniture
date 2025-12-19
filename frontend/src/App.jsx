import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";
import { useEffect } from "react";
import { initializeMockData } from "./data/mockData";
import { AnimatePresence } from "framer-motion";

// Layout Components
import Header from "./components/AnimatedHeader";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminLayout from "./components/AdminLayout";

// Animated Components
import GlobalEffects from "./components/animated/GlobalEffects";
import AnimatedNavbar from "./components/animated/AnimatedNavbar";
import AnimatedFooter from "./components/animated/AnimatedFooter";
import PageTransition from "./components/animated/PageTransition";

// Public Pages
import Home from "./pages/HomeAnimated";
import HomeFullyAnimated from "./pages/HomeFullyAnimated";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import About from "./pages/About";
import Manufacturing from "./pages/Manufacturing";
import Contact from "./pages/Contact";
import Gallery from "./pages/Gallery";
import Clients from "./pages/Clients";

// Admin Pages
import AdminLogin from "./pages/admin/AdminLogin";
import Dashboard from "./pages/admin/Dashboard";
import ProductsManagement from "./pages/admin/ProductsManagement";
import InquiriesManagement from "./pages/admin/InquiriesManagement";
import CategoriesManagement from "./pages/admin/CategoriesManagement";
import ClientsManagement from "./pages/admin/ClientsManagement";
import GalleryManagement from "./pages/admin/GalleryManagement";
import SettingsPage from "./pages/admin/SettingsPage";
import ThemeSettings from "./pages/admin/ThemeSettings";

function App() {
  useEffect(() => {
    // Initialize mock data on app load
    initializeMockData();
  }, []);

  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <Routes>
            {/* Public Routes */}
            <Route
              path="/*"
              element={
                <div className="relative bg-[#1E293B] min-h-screen">
                  <GlobalEffects />
                  <AnimatedNavbar />
                  <main className="flex-1">
                    <AnimatePresence mode="wait">
                      <Routes>
                        <Route
                          path="/"
                          element={
                            <PageTransition>
                              <HomeFullyAnimated />
                            </PageTransition>
                          }
                        />
                        <Route
                          path="/products"
                          element={
                            <PageTransition>
                              <Products />
                            </PageTransition>
                          }
                        />
                        <Route
                          path="/products/:id"
                          element={
                            <PageTransition>
                              <ProductDetails />
                            </PageTransition>
                          }
                        />
                        <Route
                          path="/about"
                          element={
                            <PageTransition>
                              <About />
                            </PageTransition>
                          }
                        />
                        <Route
                          path="/manufacturing"
                          element={
                            <PageTransition>
                              <Manufacturing />
                            </PageTransition>
                          }
                        />
                        <Route
                          path="/contact"
                          element={
                            <PageTransition>
                              <Contact />
                            </PageTransition>
                          }
                        />
                        <Route
                          path="/gallery"
                          element={
                            <PageTransition>
                              <Gallery />
                            </PageTransition>
                          }
                        />
                        <Route
                          path="/clients"
                          element={
                            <PageTransition>
                              <Clients />
                            </PageTransition>
                          }
                        />
                      </Routes>
                    </AnimatePresence>
                  </main>
                  <AnimatedFooter />
                </div>
              }
            />

            {/* Admin Login */}
            <Route path="/admin/login" element={<AdminLogin />} />

            {/* Admin Routes */}
            <Route
              path="/admin/*"
              element={
                <ProtectedRoute>
                  <AdminLayout>
                    <Routes>
                      <Route
                        path="/"
                        element={<Navigate to="/admin/dashboard" replace />}
                      />
                      <Route path="/dashboard" element={<Dashboard />} />
                      <Route
                        path="/products"
                        element={<ProductsManagement />}
                      />
                      <Route
                        path="/inquiries"
                        element={<InquiriesManagement />}
                      />
                      <Route
                        path="/categories"
                        element={<CategoriesManagement />}
                      />
                      <Route path="/clients" element={<ClientsManagement />} />
                      <Route path="/gallery" element={<GalleryManagement />} />
                      <Route path="/settings" element={<SettingsPage />} />
                      <Route path="/theme" element={<ThemeSettings />} />
                    </Routes>
                  </AdminLayout>
                </ProtectedRoute>
              }
            />

            {/* 404 Route */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
