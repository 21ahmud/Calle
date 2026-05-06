import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CartContext } from '@/App';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, Minus, Trash2, ShoppingBag, X, ArrowRight, Tag } from 'lucide-react';

const FF = "'Helvetica Neue', Helvetica, Arial, sans-serif";

const CartPage = () => {
  const { cart, updateQuantity, removeFromCart, clearCart } = useContext(CartContext);
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = promoApplied ? subtotal * 0.1 : 0;
  const shippingEstimate = subtotal > 50 || subtotal === 0 ? 0 : 10;
  const taxEstimate = (subtotal - discount) * 0.08;
  const total = subtotal - discount + shippingEstimate + taxEstimate;
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handlePromo = () => {
    if (promoCode.trim().toUpperCase() === 'CALLE10') {
      setPromoApplied(true);
      setPromoError('');
    } else {
      setPromoError('Invalid promo code');
      setPromoApplied(false);
    }
  };

  return (
    <div
      style={{
        backgroundColor: 'var(--bg, #fff)',
        minHeight: '100vh',
        fontFamily: FF,
        paddingTop: 94,
      }}
      className="bg-white dark:bg-black"
    >
      <style>{`
        .cart-item-img { transition: transform 0.4s ease; }
        .cart-item-img:hover { transform: scale(1.06); }
        .qty-btn:hover { background: rgba(0,0,0,0.06) !important; }
        .dark .qty-btn:hover { background: rgba(255,255,255,0.08) !important; }
        .remove-btn:hover { color: #e53e3e !important; }
        .promo-btn:hover { background: #000 !important; color: #D4F000 !important; }
        .dark .promo-btn:hover { background: #fff !important; color: #000 !important; }
        .checkout-btn:hover { opacity: 0.88 !important; }
        @media (max-width: 767px) {
          .cart-grid { flex-direction: column !important; }
          .cart-summary { position: static !important; width: 100% !important; }
          .cart-item-inner { gap: 12px !important; }
          .cart-item-img-wrap { width: 80px !important; height: 80px !important; }
          .cart-item-controls { flex-direction: row !important; align-items: center !important; gap: 8px !important; }
        }
        @media (max-width: 479px) {
          .cart-page-pad { padding-left: 16px !important; padding-right: 16px !important; }
          .cart-title { font-size: 28px !important; }
        }
      `}</style>

      <div
        className="cart-page-pad"
        style={{ maxWidth: 1300, margin: '0 auto', padding: '40px 24px 80px' }}
      >

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: 40 }}
        >
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
            <div>
              <p style={{
                fontSize: 10, fontWeight: 700, letterSpacing: '0.14em',
                textTransform: 'uppercase', color: '#D4F000',
                margin: '0 0 6px', fontFamily: FF,
              }}>
                {cart.length > 0 ? `${totalItems} item${totalItems !== 1 ? 's' : ''}` : 'Empty'}
              </p>
              <h1
                className="cart-title"
                style={{
                  fontSize: 36, fontWeight: 900, letterSpacing: '-0.02em',
                  margin: 0, lineHeight: 1, textTransform: 'uppercase',
                  fontFamily: FF,
                }}
                css="color: #000; .dark & { color: #fff; }"
              >
                <span className="text-black dark:text-white">Shopping Cart</span>
              </h1>
            </div>
            {cart.length > 0 && (
              <button
                onClick={clearCart}
                style={{
                  display: 'flex', alignItems: 'center', gap: 6,
                  fontSize: 10, fontWeight: 700, letterSpacing: '0.08em',
                  textTransform: 'uppercase', fontFamily: FF,
                  background: 'none', border: 'none', cursor: 'pointer',
                  color: '#e53e3e', padding: '6px 0',
                }}
              >
                <Trash2 style={{ width: 13, height: 13 }} />
                Clear All
              </button>
            )}
          </div>
          <div
            style={{ height: 2, backgroundColor: '#D4F000', marginTop: 20, width: 48 }}
          />
        </motion.div>

        {cart.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            style={{ textAlign: 'center', padding: '80px 24px' }}
          >
            <div style={{
              width: 80, height: 80, borderRadius: '50%',
              backgroundColor: '#D4F000',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 24px',
            }}>
              <ShoppingBag style={{ width: 36, height: 36, color: '#000' }} />
            </div>
            <h2 className="text-black dark:text-white" style={{
              fontSize: 22, fontWeight: 800, letterSpacing: '-0.01em',
              textTransform: 'uppercase', fontFamily: FF, margin: '0 0 10px',
            }}>
              Your cart is empty
            </h2>
            <p className="text-gray-500 dark:text-gray-400" style={{
              fontSize: 13, fontWeight: 400, fontFamily: FF,
              margin: '0 auto 32px', maxWidth: 340, lineHeight: 1.6,
            }}>
              Looks like you haven't added anything yet. Start exploring our collection.
            </p>
            <Link
              to="/products"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                padding: '14px 32px',
                backgroundColor: '#000', color: '#D4F000',
                fontSize: 11, fontWeight: 800, letterSpacing: '0.1em',
                textTransform: 'uppercase', textDecoration: 'none', fontFamily: FF,
              }}
            >
              Start Shopping <ArrowRight style={{ width: 14, height: 14 }} />
            </Link>
          </motion.div>
        ) : (
          <div className="cart-grid" style={{ display: 'flex', gap: 32, alignItems: 'flex-start' }}>

            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              style={{ flex: 1, minWidth: 0 }}
            >
              <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                paddingBottom: 14, marginBottom: 16,
                borderBottom: '1px solid',
              }}
                className="border-gray-200 dark:border-gray-800"
              >
                <span className="text-black dark:text-white" style={{
                  fontSize: 10, fontWeight: 800, letterSpacing: '0.12em',
                  textTransform: 'uppercase', fontFamily: FF,
                }}>
                  Items ({totalItems})
                </span>
                <span className="text-gray-400 dark:text-gray-600" style={{
                  fontSize: 10, fontWeight: 700, letterSpacing: '0.08em',
                  textTransform: 'uppercase', fontFamily: FF,
                }}>
                  Subtotal
                </span>
              </div>

              <AnimatePresence mode="popLayout">
                {cart.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0, transition: { delay: index * 0.07, duration: 0.35 } }}
                    exit={{ opacity: 0, x: 30, transition: { duration: 0.25 } }}
                    layout
                    style={{ marginBottom: 2 }}
                  >
                    <div
                      className="bg-gray-50 dark:bg-gray-950 border-gray-200 dark:border-gray-800"
                      style={{
                        display: 'flex', alignItems: 'center',
                        gap: 16, padding: '16px',
                        border: '1px solid',
                        marginBottom: 8,
                      }}
                    >
                      <Link
                        to={`/products/${item.id}`}
                        className="cart-item-img-wrap"
                        style={{
                          width: 96, height: 96, flexShrink: 0,
                          overflow: 'hidden', backgroundColor: '#e5e7eb', display: 'block',
                        }}
                      >
                        <img
                          className="cart-item-img"
                          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                          alt={item.name}
                          src="https://images.unsplash.com/photo-1614701535063-a993d682ff63"
                        />
                      </Link>

                      <div style={{ flex: 1, minWidth: 0 }}>
                        <Link to={`/products/${item.id}`} style={{ textDecoration: 'none' }}>
                          <h3
                            className="text-black dark:text-white"
                            style={{
                              fontSize: 13, fontWeight: 800, letterSpacing: '0.04em',
                              textTransform: 'uppercase', fontFamily: FF,
                              margin: '0 0 4px', overflow: 'hidden',
                              textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                            }}
                          >
                            {item.name}
                          </h3>
                        </Link>
                        {(item.selectedColor || item.selectedSize) && (
                          <p style={{
                            fontSize: 11, fontWeight: 600, letterSpacing: '0.06em',
                            color: '#888', margin: '0 0 8px', fontFamily: FF,
                            textTransform: 'uppercase',
                          }}>
                            {[item.selectedColor, item.selectedSize].filter(Boolean).join(' · ')}
                          </p>
                        )}
                        <p
                          className="text-black dark:text-white"
                          style={{ fontSize: 14, fontWeight: 700, fontFamily: FF, margin: 0 }}
                        >
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                        <p style={{
                          fontSize: 10, color: '#999', fontFamily: FF, margin: '2px 0 0',
                          fontWeight: 600, letterSpacing: '0.04em',
                        }}>
                          ${item.price.toFixed(2)} each
                        </p>
                      </div>

                      <div
                        className="cart-item-controls"
                        style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 12, flexShrink: 0 }}
                      >
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="remove-btn"
                          style={{
                            background: 'none', border: 'none', cursor: 'pointer',
                            padding: 4, color: '#bbb', transition: 'color 0.15s',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            WebkitTapHighlightColor: 'transparent',
                          }}
                        >
                          <X style={{ width: 16, height: 16 }} />
                        </button>

                        <div
                          className="border-gray-300 dark:border-gray-700"
                          style={{
                            display: 'flex', alignItems: 'center',
                            border: '1px solid',
                          }}
                        >
                          <button
                            className="qty-btn"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            style={{
                              width: 32, height: 32, display: 'flex',
                              alignItems: 'center', justifyContent: 'center',
                              background: 'none', border: 'none', cursor: 'pointer',
                              transition: 'background 0.15s',
                              WebkitTapHighlightColor: 'transparent',
                            }}
                          >
                            <Minus style={{ width: 11, height: 11 }} className="text-black dark:text-white" />
                          </button>
                          <span
                            className="text-black dark:text-white"
                            style={{
                              width: 32, textAlign: 'center',
                              fontSize: 12, fontWeight: 800, fontFamily: FF,
                            }}
                          >
                            {item.quantity}
                          </span>
                          <button
                            className="qty-btn"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            style={{
                              width: 32, height: 32, display: 'flex',
                              alignItems: 'center', justifyContent: 'center',
                              background: 'none', border: 'none', cursor: 'pointer',
                              transition: 'background 0.15s',
                              WebkitTapHighlightColor: 'transparent',
                            }}
                          >
                            <Plus style={{ width: 11, height: 11 }} className="text-black dark:text-white" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                style={{ marginTop: 24 }}
              >
                <Link
                  to="/products"
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: 6,
                    fontSize: 10, fontWeight: 700, letterSpacing: '0.1em',
                    textTransform: 'uppercase', textDecoration: 'none',
                    fontFamily: FF,
                    padding: '10px 0',
                  }}
                  className="text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white"
                  style2={{ transition: 'color 0.15s' }}
                >
                  ← Continue Shopping
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              className="cart-summary"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              style={{ width: 360, flexShrink: 0, position: 'sticky', top: 88 }}
            >
              <div
                className="bg-gray-50 dark:bg-gray-950 border-gray-200 dark:border-gray-800"
                style={{ border: '1px solid', padding: '28px 24px' }}
              >
                <p style={{
                  fontSize: 10, fontWeight: 800, letterSpacing: '0.14em',
                  textTransform: 'uppercase', fontFamily: FF,
                  margin: '0 0 20px', color: '#D4F000',
                }}>
                  Order Summary
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
                  {[
                    { label: 'Subtotal', value: `$${subtotal.toFixed(2)}` },
                    ...(promoApplied ? [{ label: 'Discount (10%)', value: `-$${discount.toFixed(2)}`, accent: true }] : []),
                    { label: 'Shipping', value: shippingEstimate === 0 ? 'Free' : `$${shippingEstimate.toFixed(2)}` },
                    { label: 'Tax (8%)', value: `$${taxEstimate.toFixed(2)}` },
                  ].map(row => (
                    <div
                      key={row.label}
                      style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                    >
                      <span style={{
                        fontSize: 11, fontWeight: 600, letterSpacing: '0.05em',
                        textTransform: 'uppercase', fontFamily: FF,
                        color: row.accent ? '#22c55e' : undefined,
                      }}
                        className={row.accent ? '' : 'text-gray-500 dark:text-gray-400'}
                      >
                        {row.label}
                      </span>
                      <span style={{
                        fontSize: 12, fontWeight: 700, fontFamily: FF,
                        color: row.accent ? '#22c55e' : undefined,
                      }}
                        className={row.accent ? '' : 'text-black dark:text-white'}
                      >
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>

                <div
                  className="border-gray-200 dark:border-gray-800"
                  style={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    borderTop: '2px solid', paddingTop: 16, marginBottom: 24,
                  }}
                >
                  <span className="text-black dark:text-white" style={{
                    fontSize: 11, fontWeight: 800, letterSpacing: '0.1em',
                    textTransform: 'uppercase', fontFamily: FF,
                  }}>
                    Total
                  </span>
                  <span className="text-black dark:text-white" style={{
                    fontSize: 20, fontWeight: 900, fontFamily: FF, letterSpacing: '-0.02em',
                  }}>
                    ${total.toFixed(2)}
                  </span>
                </div>

                <div style={{ marginBottom: 20 }}>
                  <p style={{
                    fontSize: 9, fontWeight: 800, letterSpacing: '0.12em',
                    textTransform: 'uppercase', fontFamily: FF, margin: '0 0 8px',
                  }}
                    className="text-gray-500 dark:text-gray-400"
                  >
                    Promo Code
                  </p>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <div style={{ position: 'relative', flex: 1 }}>
                      <Tag style={{
                        position: 'absolute', left: 10, top: '50%',
                        transform: 'translateY(-50%)', width: 13, height: 13,
                        color: '#999', pointerEvents: 'none',
                      }} />
                      <Input
                        value={promoCode}
                        onChange={e => { setPromoCode(e.target.value); setPromoError(''); }}
                        onKeyDown={e => e.key === 'Enter' && handlePromo()}
                        placeholder="CALLE10"
                        style={{
                          paddingLeft: 30, fontSize: 11, fontWeight: 700,
                          letterSpacing: '0.08em', textTransform: 'uppercase',
                          borderRadius: 0, fontFamily: FF, height: 38,
                        }}
                        className="border-gray-300 dark:border-gray-700"
                      />
                    </div>
                    <button
                      onClick={handlePromo}
                      className="promo-btn"
                      style={{
                        padding: '0 16px', fontSize: 10, fontWeight: 800,
                        letterSpacing: '0.08em', textTransform: 'uppercase',
                        fontFamily: FF, cursor: 'pointer', border: '1px solid',
                        transition: 'background 0.15s, color 0.15s',
                        flexShrink: 0, height: 38,
                        WebkitTapHighlightColor: 'transparent',
                      }}
                      className2="border-gray-300 dark:border-gray-700 text-black dark:text-white bg-transparent"
                    >
                      Apply
                    </button>
                  </div>
                  {promoError && (
                    <p style={{ fontSize: 10, color: '#e53e3e', margin: '6px 0 0', fontFamily: FF, fontWeight: 600 }}>
                      {promoError}
                    </p>
                  )}
                  {promoApplied && (
                    <p style={{ fontSize: 10, color: '#22c55e', margin: '6px 0 0', fontFamily: FF, fontWeight: 600 }}>
                      10% discount applied!
                    </p>
                  )}
                </div>

                <Link
                  to="/checkout"
                  className="checkout-btn"
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                    padding: '16px', width: '100%',
                    backgroundColor: '#000', color: '#D4F000',
                    fontSize: 11, fontWeight: 800, letterSpacing: '0.12em',
                    textTransform: 'uppercase', textDecoration: 'none', fontFamily: FF,
                    transition: 'opacity 0.15s',
                    WebkitTapHighlightColor: 'transparent',
                  }}
                >
                  Proceed to Checkout <ArrowRight style={{ width: 14, height: 14 }} />
                </Link>

                <p className="text-gray-400 dark:text-gray-600" style={{
                  fontSize: 10, textAlign: 'center', margin: '12px 0 0',
                  fontFamily: FF, fontWeight: 500, letterSpacing: '0.04em',
                }}>
                  Taxes & shipping calculated at checkout
                </p>

                {subtotal < 50 && subtotal > 0 && (
                  <div style={{
                    marginTop: 16, padding: '10px 14px',
                    backgroundColor: '#D4F000',
                  }}>
                    <p style={{
                      fontSize: 10, fontWeight: 800, letterSpacing: '0.06em',
                      color: '#000', margin: 0, fontFamily: FF,
                    }}>
                      Add ${(50 - subtotal).toFixed(2)} more for free shipping!
                    </p>
                  </div>
                )}
                {subtotal >= 50 && (
                  <div style={{
                    marginTop: 16, padding: '10px 14px',
                    backgroundColor: '#000',
                    border: '1px solid #333',
                  }}>
                    <p style={{
                      fontSize: 10, fontWeight: 800, letterSpacing: '0.06em',
                      color: '#D4F000', margin: 0, fontFamily: FF,
                    }}>
                      ✓ You qualify for free shipping!
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;