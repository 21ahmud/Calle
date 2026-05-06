import React, { useState, useEffect, useContext, useRef } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sun, Moon, Menu, X, ShoppingCart, Search, User,
  LogOut, Settings, ShoppingBag, ChevronDown, Heart, ChevronRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CartContext, AuthContext } from '@/App';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Separator } from '@/components/ui/separator';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase-config';

const FF = "'Helvetica Neue', Helvetica, Arial, sans-serif";

const navItems = [
  {
    name: 'Shop',
    path: '/products',
    dropdown: [
      { label: 'All Products', href: '/products' },
      { label: 'New Arrivals', href: '/new-arrivals' },
      { label: 'Best Sellers', href: '/best-sellers' },
      { label: 'Sale', href: '/sale' },
    ],
  },
  {
    name: 'Orders',
    path: '/orders',
    dropdown: [
      { label: 'My Orders', href: '/orders' },
      { label: 'Track Order', href: '/track-order' },
      { label: 'Favorites', href: '/favorites' },
      { label: 'Cart', href: '/cart' },
    ],
  },
  {
    name: 'Info',
    path: '/about',
    dropdown: [
      { label: 'About Us', href: '/about' },
      { label: 'Careers', href: '/careers' },
      { label: 'Press', href: '/press' },
      { label: 'FAQs', href: '/faqs' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    name: 'Legal',
    path: '/privacy-policy',
    dropdown: [
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Shipping & Returns', href: '/shipping-returns' },
      { label: 'Terms', href: '/terms' },
    ],
  },
];

const dropdownVariants = {
  hidden: { opacity: 0, y: -6, scale: 0.97 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.16, ease: [0.16, 1, 0.3, 1] } },
  exit: { opacity: 0, y: -6, scale: 0.97, transition: { duration: 0.1, ease: 'easeIn' } },
};

const IconBtn = ({ onClick, darkMode, children, style = {} }) => (
  <button
    onClick={onClick}
    style={{
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      padding: '8px',
      color: darkMode ? '#fff' : '#000',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: '50%',
      transition: 'background 0.15s',
      WebkitTapHighlightColor: 'transparent',
      minWidth: 40,
      minHeight: 40,
      ...style,
    }}
    onTouchStart={e => (e.currentTarget.style.backgroundColor = darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.07)')}
    onTouchEnd={e => (e.currentTarget.style.backgroundColor = 'transparent')}
    onMouseEnter={e => (e.currentTarget.style.backgroundColor = darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)')}
    onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
  >
    {children}
  </button>
);

const StoreHeader = ({ darkMode, toggleDarkMode }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [expandedMobile, setExpandedMobile] = useState(null);
  const [favoritesCount, setFavoritesCount] = useState(0);
  const searchRef = useRef(null);
  const location = useLocation();
  const { cart } = useContext(CartContext);
  const { currentUser, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    if (!currentUser) { setFavoritesCount(0); return; }
    const q = query(collection(db, 'favorites'), where('userId', '==', currentUser.uid));
    const unsub = onSnapshot(q, snap => setFavoritesCount(snap.size), err => console.error(err));
    return () => unsub();
  }, [currentUser]);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
    setActiveDropdown(null);
    setExpandedMobile(null);
  }, [location.pathname]);

  useEffect(() => {
    if (searchOpen && searchRef.current) searchRef.current.focus();
  }, [searchOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const handleLogout = async () => {
    try { await logout(); navigate('/'); } catch (e) { console.error(e); }
  };

  const bg = darkMode ? '#000' : '#fff';
  const fg = darkMode ? '#fff' : '#000';
  const border = darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)';

  return (
    <>
      <style>{`
        @media (max-width: 1023px) { .desktop-nav { display: none !important; } }
        @media (min-width: 1024px) { .mobile-menu-btn { display: none !important; } }
        @media (max-width: 479px) { .announce-side { display: none !important; } }
        .nav-link-desktop:hover { opacity: 1 !important; }
        .dropdown-item:hover { background: ${darkMode ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'} !important; }
      `}</style>

      <div
        style={{
          position: 'fixed',
          width: '100%',
          top: 0,
          left: 0,
          zIndex: 50,
          fontFamily: FF,
        }}
      >
        <div
          style={{
            backgroundColor: '#D4F000',
            color: '#000',
            fontSize: '10px',
            fontWeight: '700',
            letterSpacing: '0.08em',
            padding: '8px 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            minHeight: 34,
          }}
        >
          <div className="announce-side" style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <span style={{ fontSize: 12 }}>⊞</span>
            <span>OUR STORES</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, flex: 1, justifyContent: 'center' }}>
            <span style={{ fontSize: 12 }}>⊞</span>
            <span style={{ textAlign: 'center' }}>BUY 1 GET 1 FREE (WINTER ONLY!)</span>
          </div>
          <div className="announce-side" style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <span style={{ fontSize: 12 }}>⊞</span>
            <span>NEW PRODUCTS</span>
          </div>
        </div>

        <div
          style={{
            backgroundColor: bg,
            borderBottom: `1px solid ${border}`,
            transition: 'background-color 0.3s',
          }}
        >
          <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 60 }}>

              <Link
                to="/"
                style={{
                  fontWeight: 900,
                  fontSize: 22,
                  letterSpacing: '0.05em',
                  color: fg,
                  textDecoration: 'none',
                  fontFamily: FF,
                  textTransform: 'uppercase',
                  flexShrink: 0,
                  WebkitTapHighlightColor: 'transparent',
                }}
              >
                CALLE
              </Link>

              <nav
                className="desktop-nav"
                style={{ display: 'flex', alignItems: 'center', gap: 28 }}
              >
                {navItems.map(item => (
                  <div
                    key={item.name}
                    style={{ position: 'relative' }}
                    onMouseEnter={() => item.dropdown && setActiveDropdown(item.name)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <NavLink
                      to={item.path}
                      className="nav-link-desktop"
                      style={({ isActive }) => ({
                        fontSize: 11,
                        fontWeight: 700,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        textDecoration: 'none',
                        color: fg,
                        opacity: isActive ? 1 : 0.8,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 2,
                        whiteSpace: 'nowrap',
                        transition: 'opacity 0.15s',
                        fontFamily: FF,
                      })}
                    >
                      {item.name}
                      {item.dropdown && (
                        <ChevronDown
                          style={{
                            width: 12,
                            height: 12,
                            transition: 'transform 0.2s',
                            transform: activeDropdown === item.name ? 'rotate(180deg)' : 'rotate(0deg)',
                          }}
                        />
                      )}
                    </NavLink>

                    <AnimatePresence>
                      {item.dropdown && activeDropdown === item.name && (
                        <motion.div
                          variants={dropdownVariants}
                          initial="hidden"
                          animate="visible"
                          exit="exit"
                          style={{
                            position: 'absolute',
                            top: '100%',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            marginTop: 8,
                            width: 190,
                            backgroundColor: darkMode ? '#111' : '#fff',
                            border: `1px solid ${darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}`,
                            boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
                            transformOrigin: 'top center',
                            zIndex: 100,
                          }}
                        >
                          {item.dropdown.map(d => (
                            <Link
                              key={d.label}
                              to={d.href}
                              className="dropdown-item"
                              style={{
                                display: 'block',
                                padding: '10px 16px',
                                fontSize: 11,
                                fontWeight: 600,
                                letterSpacing: '0.07em',
                                textTransform: 'uppercase',
                                textDecoration: 'none',
                                color: darkMode ? 'rgba(255,255,255,0.85)' : 'rgba(0,0,0,0.8)',
                                transition: 'background 0.1s, color 0.1s',
                                fontFamily: FF,
                              }}
                            >
                              {d.label}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </nav>

              <div style={{ display: 'flex', alignItems: 'center', gap: 0, flexShrink: 0 }}>

                <IconBtn onClick={() => setSearchOpen(v => !v)} darkMode={darkMode}>
                  {searchOpen
                    ? <X style={{ width: 18, height: 18 }} />
                    : <Search style={{ width: 18, height: 18 }} />}
                </IconBtn>

                <Popover>
                  <PopoverTrigger asChild>
                    <span>
                      <IconBtn darkMode={darkMode}>
                        <User style={{ width: 18, height: 18 }} />
                      </IconBtn>
                    </span>
                  </PopoverTrigger>
                  <PopoverContent className="w-64 mr-4 mt-2 p-3">
                    {currentUser ? (
                      <div className="grid gap-1">
                        <div className="space-y-1 mb-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50">
                          <p className="text-sm font-semibold leading-none text-store-text dark:text-gray-100">
                            {currentUser.name || 'User'}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{currentUser.email}</p>
                        </div>
                        <Button asChild variant="ghost" size="sm" className="justify-start text-sm w-full hover:bg-gray-100 dark:hover:bg-gray-800">
                          <Link to="/orders"><ShoppingBag className="mr-2 h-4 w-4" /> My Orders</Link>
                        </Button>
                        <Button asChild variant="ghost" size="sm" className="justify-start text-sm w-full hover:bg-gray-100 dark:hover:bg-gray-800">
                          <Link to="/favorites"><Heart className="mr-2 h-4 w-4" /> My Favorites</Link>
                        </Button>
                        <Button variant="ghost" size="sm" className="justify-start text-sm w-full hover:bg-gray-100 dark:hover:bg-gray-800">
                          <Settings className="mr-2 h-4 w-4" /> Account Settings
                        </Button>
                        <Separator className="my-2" />
                        <Button
                          variant="ghost" size="sm" onClick={handleLogout}
                          className="justify-start text-sm w-full text-red-600 hover:text-red-700 hover:bg-red-50 dark:text-red-500 dark:hover:bg-red-500/10"
                        >
                          <LogOut className="mr-2 h-4 w-4" /> Logout
                        </Button>
                      </div>
                    ) : (
                      <div className="grid gap-3">
                        <div className="space-y-2 mb-2">
                          <h4 className="font-semibold leading-none text-store-text dark:text-white">My Account</h4>
                          <p className="text-sm text-gray-500 dark:text-gray-400">Access your orders and settings.</p>
                        </div>
                        <Button asChild variant="default" size="sm" className="w-full">
                          <Link to="/login">Login</Link>
                        </Button>
                        <Button asChild variant="outline" size="sm" className="w-full border-gray-300 dark:border-gray-700">
                          <Link to="/signup">Sign Up</Link>
                        </Button>
                      </div>
                    )}
                  </PopoverContent>
                </Popover>

                <Link to="/cart" style={{ position: 'relative', display: 'flex' }}>
                  <IconBtn darkMode={darkMode}>
                    <ShoppingCart style={{ width: 18, height: 18 }} />
                  </IconBtn>
                  <AnimatePresence>
                    {totalCartItems > 0 && (
                      <motion.span
                        key="badge"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                        transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                        style={{
                          position: 'absolute',
                          top: 3,
                          right: 3,
                          backgroundColor: darkMode ? '#D4F000' : '#000',
                          color: darkMode ? '#000' : '#D4F000',
                          fontSize: 9,
                          width: 15,
                          height: 15,
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 800,
                          pointerEvents: 'none',
                        }}
                      >
                        {totalCartItems}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </Link>

                <IconBtn onClick={toggleDarkMode} darkMode={darkMode}>
                  {darkMode
                    ? <Sun style={{ width: 18, height: 18 }} />
                    : <Moon style={{ width: 18, height: 18 }} />}
                </IconBtn>

                <IconBtn
                  className="mobile-menu-btn"
                  onClick={() => setMobileOpen(v => !v)}
                  darkMode={darkMode}
                  style={{ minWidth: 40, minHeight: 40 }}
                >
                  {mobileOpen
                    ? <X style={{ width: 20, height: 20 }} />
                    : <Menu style={{ width: 20, height: 20 }} />}
                </IconBtn>
              </div>
            </div>

            <AnimatePresence>
              {searchOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.18 }}
                  style={{ overflow: 'hidden', paddingBottom: 12 }}
                >
                  <div style={{ position: 'relative' }}>
                    <Input
                      ref={searchRef}
                      type="search"
                      placeholder="Search products..."
                      style={{
                        width: '100%',
                        paddingRight: 40,
                        fontSize: 12,
                        fontWeight: 600,
                        letterSpacing: '0.04em',
                        borderRadius: 0,
                        border: `1px solid ${darkMode ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)'}`,
                        backgroundColor: 'transparent',
                        color: fg,
                        fontFamily: FF,
                        height: 42,
                      }}
                    />
                    <Search
                      style={{
                        position: 'absolute',
                        right: 14,
                        top: '50%',
                        transform: 'translateY(-50%)',
                        width: 14,
                        height: 14,
                        color: darkMode ? 'rgba(255,255,255,0.45)' : 'rgba(0,0,0,0.35)',
                        pointerEvents: 'none',
                      }}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              style={{
                position: 'fixed',
                inset: 0,
                backgroundColor: 'rgba(0,0,0,0.55)',
                backdropFilter: 'blur(3px)',
                WebkitBackdropFilter: 'blur(3px)',
                zIndex: 60,
              }}
            />

            <motion.div
              key="drawer"
              initial={{ x: '-100%' }}
              animate={{ x: '0%' }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '82%',
                maxWidth: 340,
                height: '100dvh',
                backgroundColor: darkMode ? '#0a0a0a' : '#fff',
                display: 'flex',
                flexDirection: 'column',
                zIndex: 70,
                fontFamily: FF,
                overflowY: 'auto',
                WebkitOverflowScrolling: 'touch',
                overscrollBehavior: 'contain',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0 20px',
                  height: 60,
                  borderBottom: `1px solid ${border}`,
                  flexShrink: 0,
                }}
              >
                <Link
                  to="/"
                  onClick={() => setMobileOpen(false)}
                  style={{
                    fontWeight: 900,
                    fontSize: 20,
                    letterSpacing: '0.05em',
                    color: fg,
                    textDecoration: 'none',
                    textTransform: 'uppercase',
                  }}
                >
                  CALLE
                </Link>
                <IconBtn onClick={() => setMobileOpen(false)} darkMode={darkMode}>
                  <X style={{ width: 20, height: 20 }} />
                </IconBtn>
              </div>

              <div style={{ padding: '16px 20px 8px', flexShrink: 0 }}>
                <div style={{ position: 'relative' }}>
                  <Input
                    type="search"
                    placeholder="SEARCH..."
                    style={{
                      width: '100%',
                      paddingRight: 38,
                      fontSize: 11,
                      fontWeight: 700,
                      letterSpacing: '0.08em',
                      borderRadius: 0,
                      border: `1px solid ${darkMode ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.15)'}`,
                      backgroundColor: 'transparent',
                      color: fg,
                      fontFamily: FF,
                      height: 40,
                    }}
                  />
                  <Search
                    style={{
                      position: 'absolute',
                      right: 12,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      width: 14,
                      height: 14,
                      color: darkMode ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.35)',
                      pointerEvents: 'none',
                    }}
                  />
                </div>
              </div>

              <nav style={{ flex: 1, padding: '8px 0' }}>
                {navItems.map(item => (
                  <div
                    key={item.name}
                    style={{ borderBottom: `1px solid ${border}` }}
                  >
                    {item.dropdown ? (
                      <>
                        <button
                          onClick={() => setExpandedMobile(v => v === item.name ? null : item.name)}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            width: '100%',
                            padding: '15px 20px',
                            fontSize: 12,
                            fontWeight: 800,
                            letterSpacing: '0.08em',
                            textTransform: 'uppercase',
                            color: fg,
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            fontFamily: FF,
                            WebkitTapHighlightColor: 'transparent',
                            textAlign: 'left',
                          }}
                        >
                          <span>{item.name}</span>
                          <ChevronDown
                            style={{
                              width: 15,
                              height: 15,
                              transition: 'transform 0.2s',
                              transform: expandedMobile === item.name ? 'rotate(180deg)' : 'rotate(0deg)',
                              opacity: 0.6,
                            }}
                          />
                        </button>
                        <AnimatePresence>
                          {expandedMobile === item.name && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              style={{ overflow: 'hidden' }}
                            >
                              <div
                                style={{
                                  paddingBottom: 8,
                                  paddingLeft: 20,
                                  paddingRight: 20,
                                  backgroundColor: darkMode ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)',
                                }}
                              >
                                {item.dropdown.map(d => (
                                  <Link
                                    key={d.label}
                                    to={d.href}
                                    onClick={() => setMobileOpen(false)}
                                    style={{
                                      display: 'flex',
                                      alignItems: 'center',
                                      gap: 6,
                                      padding: '9px 0',
                                      fontSize: 11,
                                      fontWeight: 600,
                                      letterSpacing: '0.06em',
                                      textTransform: 'uppercase',
                                      textDecoration: 'none',
                                      color: darkMode ? 'rgba(255,255,255,0.55)' : 'rgba(0,0,0,0.5)',
                                      fontFamily: FF,
                                      borderBottom: `1px solid ${darkMode ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)'}`,
                                    }}
                                  >
                                    <ChevronRight style={{ width: 10, height: 10, opacity: 0.5, flexShrink: 0 }} />
                                    {d.label}
                                  </Link>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <NavLink
                        to={item.path}
                        onClick={() => setMobileOpen(false)}
                        style={({ isActive }) => ({
                          display: 'block',
                          padding: '15px 20px',
                          fontSize: 12,
                          fontWeight: 800,
                          letterSpacing: '0.08em',
                          textTransform: 'uppercase',
                          textDecoration: 'none',
                          color: isActive ? '#D4F000' : fg,
                          backgroundColor: isActive
                            ? (darkMode ? 'rgba(212,240,0,0.08)' : 'rgba(212,240,0,0.15)')
                            : 'transparent',
                          fontFamily: FF,
                          WebkitTapHighlightColor: 'transparent',
                        })}
                      >
                        {item.name}
                      </NavLink>
                    )}
                  </div>
                ))}
              </nav>

              <div
                style={{
                  padding: '16px 20px',
                  borderTop: `1px solid ${border}`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                  flexShrink: 0,
                }}
              >
                {currentUser ? (
                  <>
                    <div
                      style={{
                        padding: '10px 14px',
                        backgroundColor: darkMode ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)',
                        marginBottom: 4,
                      }}
                    >
                      <p style={{ fontSize: 12, fontWeight: 700, color: fg, margin: 0, letterSpacing: '0.04em' }}>
                        {currentUser.name || 'User'}
                      </p>
                      <p style={{ fontSize: 11, color: darkMode ? 'rgba(255,255,255,0.45)' : 'rgba(0,0,0,0.45)', margin: 0, marginTop: 2 }}>
                        {currentUser.email}
                      </p>
                    </div>

                    {[
                      { to: '/orders', icon: <ShoppingBag style={{ width: 15, height: 15 }} />, label: 'My Orders', badge: null },
                      {
                        to: '/favorites', icon: <Heart style={{ width: 15, height: 15 }} />, label: 'My Favorites',
                        badge: favoritesCount > 0 ? favoritesCount : null,
                      },
                    ].map(({ to, icon, label, badge }) => (
                      <Link
                        key={to}
                        to={to}
                        onClick={() => setMobileOpen(false)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 10,
                          padding: '12px 14px',
                          fontSize: 11,
                          fontWeight: 700,
                          letterSpacing: '0.07em',
                          textTransform: 'uppercase',
                          textDecoration: 'none',
                          color: fg,
                          border: `1px solid ${border}`,
                          fontFamily: FF,
                          WebkitTapHighlightColor: 'transparent',
                        }}
                      >
                        {icon}
                        {label}
                        {badge && (
                          <span
                            style={{
                              marginLeft: 'auto',
                              backgroundColor: '#D4F000',
                              color: '#000',
                              fontSize: 9,
                              fontWeight: 800,
                              padding: '2px 7px',
                              borderRadius: 2,
                              letterSpacing: '0.04em',
                            }}
                          >
                            {badge}
                          </span>
                        )}
                      </Link>
                    ))}

                    <button
                      onClick={handleLogout}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        padding: '12px 14px',
                        fontSize: 11,
                        fontWeight: 700,
                        letterSpacing: '0.07em',
                        textTransform: 'uppercase',
                        color: '#e53e3e',
                        border: '1px solid rgba(229,62,62,0.3)',
                        backgroundColor: 'transparent',
                        cursor: 'pointer',
                        width: '100%',
                        textAlign: 'left',
                        fontFamily: FF,
                        WebkitTapHighlightColor: 'transparent',
                      }}
                    >
                      <LogOut style={{ width: 15, height: 15 }} />
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/login"
                      onClick={() => setMobileOpen(false)}
                      style={{
                        display: 'block',
                        padding: '14px',
                        textAlign: 'center',
                        fontSize: 11,
                        fontWeight: 800,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        textDecoration: 'none',
                        color: '#D4F000',
                        backgroundColor: '#000',
                        fontFamily: FF,
                        WebkitTapHighlightColor: 'transparent',
                      }}
                    >
                      Login
                    </Link>
                    <Link
                      to="/signup"
                      onClick={() => setMobileOpen(false)}
                      style={{
                        display: 'block',
                        padding: '14px',
                        textAlign: 'center',
                        fontSize: 11,
                        fontWeight: 800,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        textDecoration: 'none',
                        color: '#000',
                        backgroundColor: '#D4F000',
                        fontFamily: FF,
                        WebkitTapHighlightColor: 'transparent',
                      }}
                    >
                      Sign Up
                    </Link>
                  </>
                )}

                <button
                  onClick={toggleDarkMode}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                    padding: '11px 14px',
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: '0.07em',
                    textTransform: 'uppercase',
                    color: fg,
                    border: `1px solid ${border}`,
                    backgroundColor: 'transparent',
                    cursor: 'pointer',
                    width: '100%',
                    fontFamily: FF,
                    WebkitTapHighlightColor: 'transparent',
                  }}
                >
                  {darkMode
                    ? <><Sun style={{ width: 14, height: 14 }} /> Light Mode</>
                    : <><Moon style={{ width: 14, height: 14 }} /> Dark Mode</>}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default StoreHeader;