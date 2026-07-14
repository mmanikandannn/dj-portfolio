import { useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import Preloader from "./components/Preloader";
import CustomCursor from "./components/CustomCursor";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import PageTransition from "./components/PageTransition";
import WhatsAppFloat from "./components/WhatsAppFloat";
import CartToast from "./components/CartToast";
import RequireAuth from "./components/RequireAuth";

import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";

import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Booking from "./pages/Booking";
import Events from "./pages/Events";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const location = useLocation();

  return (
    <AuthProvider>
      <CartProvider>
        <Preloader onDone={() => setLoaded(true)} />
        <CustomCursor />
        <ScrollToTop />
        <Nav />
        <CartToast />

        <div className="relative bg-void">
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<PageTransition><Home /></PageTransition>} />
              <Route path="/shop" element={<PageTransition><Shop /></PageTransition>} />
              <Route path="/shop/:slug" element={<PageTransition><ProductDetails /></PageTransition>} />
              <Route path="/cart" element={<PageTransition><Cart /></PageTransition>} />
              <Route
                path="/checkout"
                element={
                  <PageTransition>
                    <RequireAuth>
                      <Checkout />
                    </RequireAuth>
                  </PageTransition>
                }
              />
              <Route path="/booking" element={<PageTransition><Booking /></PageTransition>} />
              <Route path="/events" element={<PageTransition><Events /></PageTransition>} />
              <Route path="/login" element={<PageTransition><Login /></PageTransition>} />
              <Route path="/register" element={<PageTransition><Register /></PageTransition>} />
              <Route
                path="/dashboard"
                element={
                  <PageTransition>
                    <RequireAuth>
                      <Dashboard />
                    </RequireAuth>
                  </PageTransition>
                }
              />
              <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
            </Routes>
          </AnimatePresence>
        </div>

        <Footer />
        <WhatsAppFloat />
      </CartProvider>
    </AuthProvider>
  );
}
