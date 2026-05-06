import React, { useState, useEffect, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AuthContext, CartContext } from '@/App';
import { Heart, Loader2, ShoppingBag, Trash2, ShoppingCart, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link, useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/components/ui/use-toast';
import { getUserFavorites, removeFromFavorites } from '@/lib/favorites';

const FavoritesPage = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { currentUser } = useContext(AuthContext);
  const { addToCart } = useContext(CartContext);
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    if (!currentUser) {
      navigate('/login');
      return;
    }

    fetchFavorites();
  }, [currentUser, navigate]);

  const fetchFavorites = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await getUserFavorites(currentUser.uid);
      
      if (result.success) {
        setFavorites(result.favorites);
      } else {
        setError("Failed to load favorites");
        toast({
          title: "Error",
          description: "Failed to load favorites. Please try again.",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error('Error fetching favorites:', error);
      setError(error.message);
      toast({
        title: "Error",
        description: "Failed to load favorites. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveFromFavorites = async (favoriteId, productId) => {
    try {
      const result = await removeFromFavorites(currentUser.uid, productId);
      
      if (result.success) {
        setFavorites(favorites.filter(fav => fav.id !== favoriteId));
        toast({
          title: "Removed from favorites",
          description: "Item has been removed from your favorites.",
        });
      } else {
        toast({
          title: "Error",
          description: result.message || "Failed to remove item",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error('Error removing favorite:', error);
      toast({
        title: "Error",
        description: "Failed to remove item. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleAddToCart = (favorite) => {
    try {
      const product = {
        id: favorite.productId,
        name: favorite.productName,
        price: favorite.productPrice,
        image: favorite.productImage,
        category: favorite.productCategory
      };
      addToCart(product);
      toast({
        title: "Added to cart",
        description: `${favorite.productName} has been added to your cart.`,
      });
    } catch (error) {
      console.error('Error adding to cart:', error);
      toast({
        title: "Error",
        description: "Failed to add item to cart. Please try again.",
        variant: "destructive",
      });
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({ 
      opacity: 1, 
      y: 0, 
      transition: { delay: i * 0.1, duration: 0.4 } 
    }),
    exit: { 
      opacity: 0, 
      scale: 0.9,
      transition: { duration: 0.2 } 
    }
  };

  if (loading) {
    return (
      <div className="section-padding-x section-padding-y bg-white dark:bg-black min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-12 w-12 animate-spin text-gray-400" />
          <p className="text-sm font-light text-gray-600 dark:text-gray-400">Loading your favorites...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="section-padding-x section-padding-y bg-white dark:bg-black min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md">
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6 mb-6">
            <h2 className="text-xl font-light text-red-800 dark:text-red-400 mb-2">Error Loading Favorites</h2>
            <p className="text-sm font-light text-red-600 dark:text-red-300 mb-4">{error}</p>
            <Button 
              onClick={fetchFavorites}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              Try Again
            </Button>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            If the problem persists, check your Firebase security rules.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-black min-h-screen section-padding-x section-padding-y">
      <div className="container-max mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-light text-black dark:text-white mb-3 tracking-tight flex items-center gap-3">
            
            Your Favorites
          </h1>
          <p className="text-sm font-light text-gray-600 dark:text-gray-400 tracking-wide">
            {favorites.length > 0 
              ? `You have ${favorites.length} favorite item${favorites.length > 1 ? 's' : ''}`
              : 'Save items you love to find them easily later'
            }
          </p>
        </motion.div>

        {favorites.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center py-20 bg-gray-50 dark:bg-gray-950 rounded-lg border border-gray-200 dark:border-gray-800"
          >
            <Heart className="h-20 w-20 mx-auto text-gray-300 dark:text-gray-700 mb-6" />
            <h2 className="text-2xl font-light text-black dark:text-white mb-3 tracking-tight">
              No favorites yet
            </h2>
            <p className="text-sm font-light text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto">
              Start adding items to your favorites by clicking the heart icon on products you love!
            </p>
            <Button asChild className="bg-black hover:bg-gray-800 text-white dark:bg-white dark:hover:bg-gray-200 dark:text-black text-sm font-light tracking-wide uppercase px-8 py-6">
              <Link to="/products">
                Browse Products
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
        ) : (
          <motion.div 
            className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            initial="hidden"
            animate="visible"
          >
            <AnimatePresence mode="popLayout">
              {favorites.map((favorite, index) => (
                <motion.div
                  key={favorite.id}
                  custom={index}
                  variants={itemVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  layout
                >
                  <Card className="border border-gray-200 dark:border-gray-800 hover:shadow-lg transition-all duration-300 bg-white dark:bg-black group overflow-hidden">
                    <CardContent className="p-0">
                      <Link to={`/products/${favorite.productId}`} className="block">
                        <div className="relative aspect-square overflow-hidden bg-gray-100 dark:bg-gray-900">
                          <img
                            src={favorite.productImage || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80"}
                            alt={favorite.productName}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            loading="eager" // Changed from lazy to eager to avoid the lazy loading warning
                          />
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 dark:group-hover:bg-white/5 transition-all duration-300" />
                          
                          {/* Favorite badge */}
                          <div className="absolute top-3 right-3">
                            <div className="bg-red-500 text-white p-2 rounded-full shadow-lg">
                              <Heart className="h-4 w-4 fill-white" />
                            </div>
                          </div>
                        </div>
                      </Link>
                      
                      <div className="p-4">
                        <Link to={`/products/${favorite.productId}`}>
                          <h3 className="text-base font-light text-black dark:text-white mb-2 line-clamp-2 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors">
                            {favorite.productName}
                          </h3>
                        </Link>
                        
                        {favorite.productCategory && (
                          <p className="text-xs text-gray-500 dark:text-gray-500 uppercase tracking-wider mb-2">
                            {favorite.productCategory}
                          </p>
                        )}
                        
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-lg font-light text-black dark:text-white">
                            ${favorite.productPrice?.toFixed(2) || '0.00'}
                          </span>
                          {favorite.createdAt && (
                            <span className="text-xs text-gray-400 dark:text-gray-600">
                              {new Date(favorite.createdAt).toLocaleDateString('en-US', { 
                                month: 'short', 
                                day: 'numeric' 
                              })}
                            </span>
                          )}
                        </div>
                        
                        <div className="flex gap-2">
                          <Button
                            onClick={() => handleAddToCart(favorite)}
                            className="flex-1 bg-black hover:bg-gray-800 text-white dark:bg-white dark:hover:bg-gray-200 dark:text-black text-sm font-light tracking-wide"
                            size="sm"
                          >
                            <ShoppingCart className="h-4 w-4 mr-2" />
                            Add to Cart
                          </Button>
                          <Button
                            onClick={() => handleRemoveFromFavorites(favorite.id, favorite.productId)}
                            variant="outline"
                            size="sm"
                            className="border-gray-300 dark:border-gray-700 text-red-600 hover:text-red-700 hover:bg-red-50 dark:text-red-500 dark:hover:text-red-400 dark:hover:bg-red-500/10"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default FavoritesPage;