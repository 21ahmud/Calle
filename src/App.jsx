import React, { useState, useEffect, createContext } from "react";
import { 
  BrowserRouter as Router, 
  Routes, 
  Route, 
  useLocation, 
  Outlet  // Add this import
} from "react-router-dom";
import { motion } from "framer-motion";
import { 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signOut,
  updateProfile
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase-config';
import StoreHeader from "@/components/store/StoreHeader";
import StoreFooter from "@/components/store/StoreFooter";
import StoreHomePage from "@/pages/store/StoreHomePage";
import ProductsPage from "@/pages/store/ProductsPage";
import ProductDetailPage from "@/pages/store/ProductDetailPage";
import CartPage from "@/pages/store/CartPage";
import CheckoutPage from "@/pages/store/CheckoutPage";
import OrdersPage from "@/pages/store/OrdersPage";
import LoginPage from "@/pages/store/LoginPage";
import SignUpPage from "@/pages/store/SignUpPage";
import ContactPage from "@/pages/store/ContactPage";
import AboutPage from "@/pages/store/AboutPage";
import FAQsPage from "@/pages/store/FAQsPage";
import ShippingReturnsPage from "@/pages/store/ShippingReturnsPage";
import TrackOrderPage from "@/pages/store/TrackOrderPage";
import CareersPage from "@/pages/store/CareersPage";
import PressPage from "@/pages/store/PressPage";
import TermsPage from "@/pages/store/TermsPage";
import SalePage from "@/pages/store/SalePage";
import NewArrivalsPage  from "@/pages/store/NewArrivalsPage";
import BestSellersPage from "@/pages/store/BestSellersPage";
import PrivacyPage from "@/pages/store/PrivacyPage";
import FavoritesPage from "@/pages/store/FavoritesPage";
import AdminDashboard from "@/pages/admin/AdminDashboard";
import AdminProducts from "@/pages/admin/AdminProducts";
import AdminProductForm from "@/pages/admin/AdminProductForm";
import AdminUsers from "@/pages/admin/AdminUsers";
import AdminOrders from "@/pages/admin/AdminOrders";
import { Toaster } from "@/components/ui/toaster";
import ScrollToTop from "@/components/store/ScrollToTop";
import AnimatedBackground from "@/components/AnimatedBackground"; 
import { useToast } from "@/components/ui/use-toast";

export const CartContext = createContext();
export const AuthContext = createContext();

const PageWrapper = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
      className="w-full"
    >
      {children}
    </motion.div>
  );
};

const AppContent = () => {
  const location = useLocation();
  const { toast } = useToast();
  const [darkMode, setDarkMode] = useState(() => {
    // Initialize dark mode IMMEDIATELY from localStorage or system preference
    const savedMode = localStorage.getItem("storeDarkMode");
    if (savedMode !== null) {
      return JSON.parse(savedMode);
    }
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  const [cart, setCart] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Apply dark mode class synchronously on mount and when darkMode changes
  useEffect(() => {
    const htmlElement = document.documentElement;
    
    if (darkMode) {
      htmlElement.classList.add('dark');
      htmlElement.style.colorScheme = 'dark';
    } else {
      htmlElement.classList.remove('dark');
      htmlElement.style.colorScheme = 'light';
    }
    
    // Save to localStorage
    localStorage.setItem("storeDarkMode", JSON.stringify(darkMode));
  }, [darkMode]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          const userDoc = await getDoc(doc(db, 'users', user.uid));
          
          if (userDoc.exists()) {
            setCurrentUser({
              uid: user.uid,
              email: user.email,
              name: user.displayName || userDoc.data()?.name,
              ...userDoc.data()
            });
          } else {
            setCurrentUser({
              uid: user.uid,
              email: user.email,
              name: user.displayName || user.email
            });
          }
          
          try {
            const cartDoc = await getDoc(doc(db, 'carts', user.uid));
            if (cartDoc.exists()) {
              setCart(cartDoc.data().items || []);
            } else {
              setCart([]);
            }
          } catch (cartError) {
            console.log('Cart not found, starting with empty cart');
            setCart([]);
          }
        } catch (error) {
          console.error('Error loading user data:', error);
          setCurrentUser({
            uid: user.uid,
            email: user.email,
            name: user.displayName || user.email
          });
          setCart([]);
        }
      } else {
        setCurrentUser(null);
        setCart([]);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    const saveCart = async () => {
      if (currentUser && cart) {
        try {
          await setDoc(doc(db, 'carts', currentUser.uid), {
            items: cart,
            updatedAt: new Date().toISOString()
          });
        } catch (error) {
          console.error('Error saving cart:', error);
        }
      }
    };

    if (!loading && currentUser) {
      saveCart();
    }
  }, [cart, currentUser, loading]);

  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);
  };

  const addToCart = (product, quantity = 1) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      let newCart;
      if (existingItem) {
        newCart = prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      } else {
        newCart = [...prevCart, { ...product, quantity }];
      }
      toast({
        title: `${product.name} added to cart!`,
        description: `Quantity: ${quantity}. Total items in cart: ${newCart.reduce((sum, item) => sum + item.quantity, 0)}`,
        className: "bg-store-primary text-white border-store-primary shadow-lg",
      });
      return newCart;
    });
  };

  const updateQuantity = (productId, quantity) => {
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === productId ? { ...item, quantity: Math.max(0, quantity) } : item
      ).filter(item => item.quantity > 0)
    );
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
    toast({
      title: "Item removed from cart.",
      variant: "destructive",
    });
  };

  const clearCart = () => {
    setCart([]);
    toast({
      title: "Cart cleared.",
      description: "Your shopping cart is now empty.",
    });
  };

  const login = async (email, password) => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      toast({ 
        title: `Welcome back, ${userCredential.user.displayName || userCredential.user.email}!`, 
        className: "bg-store-secondary text-white border-store-secondary shadow-lg" 
      });
      return userCredential;
    } catch (error) {
      throw error;
    }
  };

  const signup = async (email, password, name) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      
      await updateProfile(userCredential.user, { displayName: name });
      
      try {
        await setDoc(doc(db, 'users', userCredential.user.uid), {
          name,
          email,
          role: 'user',
          createdAt: new Date().toISOString()
        });
      } catch (firestoreError) {
        console.error('Error creating user document:', firestoreError);
      }
      
      toast({ 
        title: `Account created for ${name}!`, 
        className: "bg-store-secondary text-white border-store-secondary shadow-lg" 
      });
      return userCredential;
    } catch (error) {
      throw error;
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      setCart([]);
      toast({ title: "You've been logged out." });
    } catch (error) {
      console.error('Logout error:', error);
      toast({ 
        title: "Error logging out", 
        description: "Please try again.",
        variant: "destructive" 
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-black">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 dark:border-white"></div>
          <p className="text-sm text-gray-600 dark:text-gray-400">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ currentUser, login, signup, logout }}>
      <CartContext.Provider value={{ cart, addToCart, updateQuantity, removeFromCart, clearCart }}>
        <div className="flex flex-col min-h-screen bg-white dark:bg-black text-black dark:text-white selection:bg-store-accent selection:text-white">
          <AnimatedBackground />
          <StoreHeader darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
          <ScrollToTop />
          <main className="flex-grow relative z-10 pt-16 md:pt-20">
            <Routes location={location}>
              <Route path="/" element={<PageWrapper><StoreHomePage /></PageWrapper>} />
              <Route path="/products" element={<PageWrapper><ProductsPage /></PageWrapper>} />
              <Route path="/products/:productId" element={<PageWrapper><ProductDetailPage /></PageWrapper>} />
              <Route path="/cart" element={<PageWrapper><CartPage /></PageWrapper>} />
              <Route path="/checkout" element={<PageWrapper><CheckoutPage /></PageWrapper>} />
              <Route path="/orders" element={<PageWrapper><OrdersPage /></PageWrapper>} />
              <Route path="/login" element={<PageWrapper><LoginPage /></PageWrapper>} />
              <Route path="/signup" element={<PageWrapper><SignUpPage /></PageWrapper>} />
              <Route path="/contact" element={<PageWrapper><ContactPage /></PageWrapper>} />
              <Route path="/about" element={<PageWrapper><AboutPage /></PageWrapper>} />
              <Route path="/faq" element={<PageWrapper><FAQsPage /></PageWrapper>} />
              <Route path="/shipping" element={<PageWrapper><ShippingReturnsPage /></PageWrapper>} />
              <Route path="/track-order" element={<PageWrapper><TrackOrderPage /></PageWrapper>} />
              <Route path="/careers" element={<PageWrapper><CareersPage /></PageWrapper>} />
              <Route path="/press" element={<PageWrapper><PressPage /></PageWrapper>} />
              <Route path="/terms" element={<PageWrapper><TermsPage /></PageWrapper>} />
              <Route path="/new" element={<PageWrapper><NewArrivalsPage /></PageWrapper>} />
              <Route path="/best-sellers" element={<PageWrapper><BestSellersPage /></PageWrapper>} />
              <Route path="/sale" element={<PageWrapper><SalePage /></PageWrapper>} />
              <Route path="/privacy" element={<PageWrapper><PrivacyPage /></PageWrapper>} />
              <Route path="/favorites" element={<PageWrapper><FavoritesPage /></PageWrapper>} />
              
              {/* Admin routes - nested structure */}
              <Route path="/admin" element={<AdminDashboard />}>
                <Route index element={<PageWrapper><AdminProducts /></PageWrapper>} />
                <Route path="dashboard" element={<PageWrapper><AdminProducts /></PageWrapper>} />
                <Route path="products" element={<PageWrapper><AdminProducts /></PageWrapper>} />
                <Route path="products/new" element={<PageWrapper><AdminProductForm /></PageWrapper>} />
                <Route path="products/edit/:id" element={<PageWrapper><AdminProductForm /></PageWrapper>} />
                <Route path="orders" element={<PageWrapper><AdminOrders /></PageWrapper>} />
                <Route path="users" element={<PageWrapper><AdminUsers /></PageWrapper>} />
              </Route>
              
              <Route path="*" element={<PageWrapper><StoreHomePage /></PageWrapper>} />
            </Routes>
          </main>
          <StoreFooter />
          <Toaster />
        </div>
      </CartContext.Provider>
    </AuthContext.Provider>
  );
};

const App = () => {
  return (
    <Router
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true
      }}
    >
      <AppContent />
    </Router>
  );
};

export default App;