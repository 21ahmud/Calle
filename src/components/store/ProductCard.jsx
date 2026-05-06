import React, { useState, useContext, useEffect } from 'react';
import { ShoppingCart, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CartContext, AuthContext } from '@/App';
import { useToast } from '@/components/ui/use-toast';
import { toggleFavorite, checkIfFavorite } from '@/lib/favorites';

const ProductCard = ({ product, index = 0 }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [loadingFavorite, setLoadingFavorite] = useState(false);
  const { addToCart } = useContext(CartContext);
  const { currentUser } = useContext(AuthContext);
  const { toast } = useToast();

  // Check if product is in favorites on mount
  useEffect(() => {
    if (currentUser) {
      checkFavoriteStatus();
    }
  }, [currentUser, product.id]);

  const checkFavoriteStatus = async () => {
    if (!currentUser) return;
    const isFav = await checkIfFavorite(currentUser.uid, product.id);
    setIsWishlisted(isFav);
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  const handleWishlist = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!currentUser) {
      toast({
        title: "Login Required",
        description: "Please login to add items to your favorites.",
        variant: "destructive",
      });
      return;
    }

    setLoadingFavorite(true);
    
    const result = await toggleFavorite(currentUser.uid, product);
    
    if (result.success) {
      setIsWishlisted(!isWishlisted);
      toast({
        title: isWishlisted ? "Removed from favorites" : "Added to favorites",
        description: result.message,
        duration: 2000,
      });
    } else {
      toast({
        title: "Error",
        description: result.message,
        variant: "destructive",
      });
    }
    
    setLoadingFavorite(false);
  };

  const finalPrice = product.discountPercent
    ? (product.price * (1 - product.discountPercent / 100)).toFixed(2)
    : product.price?.toFixed(2);

  return (
    <Link
      to={`/products/${product.id}`}
      className="group block w-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        animation: `fadeInUp 0.6s ease-out ${index * 0.05}s both`,
      }}
    >
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .product-image-wrapper {
          position: relative;
          overflow: hidden;
          background: #fafafa;
        }

        .dark .product-image-wrapper {
          background: #0a0a0a;
        }

        .product-image {
          transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .group:hover .product-image {
          transform: scale(1.05);
        }

        .quick-actions {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .action-btn {
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .action-btn:hover {
          transform: scale(1.1);
        }

        .action-btn:active {
          transform: scale(0.95);
        }

        .action-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .badge {
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }

        .product-title {
          transition: color 0.2s ease;
        }

        .group:hover .product-title {
          color: var(--store-primary);
        }

        .add-to-cart-btn {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .group:hover .add-to-cart-btn {
          opacity: 1;
          transform: translateY(0);
        }

        .heart-pulse {
          animation: heartbeat 0.3s ease-in-out;
        }

        @keyframes heartbeat {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.2); }
        }
      `}</style>

      <div className="bg-white dark:bg-black border border-transparent hover:border-gray-100 dark:hover:border-gray-900 transition-all duration-300">
        {/* Image Section */}
        <div className="product-image-wrapper relative aspect-square">
          <img
            src={product.image || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80"}
            alt={product.name}
            className="product-image w-full h-full object-cover"
            onLoad={() => setImageLoaded(true)}
            loading="lazy"
          />

          {/* Image Overlay */}
          <div
            className="absolute inset-0 bg-black/0 group-hover:bg-black/5 dark:group-hover:bg-white/5 transition-all duration-300"
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {product.isNew && (
              <span className="badge bg-black dark:bg-white text-white dark:text-black px-2 py-1">
                New
              </span>
            )}
            {product.discountPercent && (
              <span className="badge bg-red-500 text-white px-2 py-1">
                Sale
              </span>
            )}
          </div>

          {/* Quick Actions */}
          <div
            className="quick-actions absolute top-3 right-3 flex flex-col gap-2"
            style={{
              opacity: isHovered ? 1 : 0,
              transform: isHovered ? 'translateX(0)' : 'translateX(10px)',
            }}
          >
            <button
              className={`action-btn bg-white dark:bg-black text-gray-900 dark:text-white p-2 rounded-full shadow-md hover:shadow-lg ${isWishlisted ? 'heart-pulse' : ''}`}
              onClick={handleWishlist}
              disabled={loadingFavorite}
              aria-label={isWishlisted ? "Remove from favorites" : "Add to favorites"}
            >
              <Heart
                className="w-4 h-4"
                fill={isWishlisted ? 'currentColor' : 'none'}
                stroke={isWishlisted ? 'currentColor' : 'currentColor'}
              />
            </button>
          </div>

          {/* Add to Cart Button - Shows on Hover */}
          <button
            className="add-to-cart-btn absolute bottom-4 left-4 right-4 bg-black dark:bg-white text-white dark:text-black py-3 text-sm font-medium tracking-wide uppercase opacity-0 transform translate-y-2"
            onClick={handleAddToCart}
            style={{
              letterSpacing: '0.05em',
            }}
          >
            Add to Cart
          </button>
        </div>

        {/* Product Info */}
        <div className="p-4">
          {/* Category */}
          {product.category && (
            <p className="text-xs text-gray-500 dark:text-gray-500 uppercase tracking-wider mb-2" style={{ letterSpacing: '0.05em' }}>
              {product.category}
            </p>
          )}

          {/* Title */}
          <h3 className="product-title text-sm font-medium text-gray-900 dark:text-white mb-2 line-clamp-2">
            {product.name}
          </h3>

          {/* Price */}
          <div className="flex items-center gap-2">
            {product.discountPercent ? (
              <>
                <span className="text-base font-semibold text-gray-900 dark:text-white">
                  ${finalPrice}
                </span>
                <span className="text-sm text-gray-400 dark:text-gray-600 line-through">
                  ${product.price?.toFixed(2)}
                </span>
              </>
            ) : (
              <span className="text-base font-semibold text-gray-900 dark:text-white">
                ${product.price?.toFixed(2)}
              </span>
            )}
          </div>

          {/* Rating (if available) */}
          {product.rating && (
            <div className="flex items-center gap-1 mt-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`w-3 h-3 ${
                      i < Math.floor(product.rating)
                        ? 'text-gray-900 dark:text-white'
                        : 'text-gray-300 dark:text-gray-700'
                    }`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              {product.reviews && (
                <span className="text-xs text-gray-500 dark:text-gray-500">
                  ({product.reviews})
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;