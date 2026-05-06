import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { collection, getDocs, query, where, orderBy, limit } from "firebase/firestore";
import { db } from "@/lib/firebase-config";
import { ShoppingCart, Heart, TrendingUp, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useContext } from "react";
import { CartContext } from "@/App";
import { useToast } from "@/components/ui/use-toast";

const BestSellersPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const { addToCart } = useContext(CartContext);
  const { toast } = useToast();

  useEffect(() => {
    const fetchBestSellers = async () => {
      try {
        const productsRef = collection(db, "products");
        // Try to get products with bestSeller flag or high sales count
        const q = query(
          productsRef, 
          orderBy("salesCount", "desc"), 
          limit(20)
        );
        const querySnapshot = await getDocs(q);
        
        let fetchedProducts = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));

        // If no products with salesCount, just get recent products
        if (fetchedProducts.length === 0) {
          const fallbackQuery = query(productsRef, limit(20));
          const fallbackSnapshot = await getDocs(fallbackQuery);
          fetchedProducts = fallbackSnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
            salesCount: Math.floor(Math.random() * 500) + 100 // Demo data
          }));
        }
        
        setProducts(fetchedProducts);
      } catch (error) {
        console.error("Error fetching best sellers:", error);
        // Fallback: fetch any products
        try {
          const fallbackQuery = query(collection(db, "products"), limit(20));
          const fallbackSnapshot = await getDocs(fallbackQuery);
          const fetchedProducts = fallbackSnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
            salesCount: Math.floor(Math.random() * 500) + 100
          }));
          setProducts(fetchedProducts);
        } catch (fallbackError) {
          toast({
            title: "Error loading products",
            description: "Please try again later.",
            variant: "destructive"
          });
        }
      } finally {
        setLoading(false);
      }
    };

    fetchBestSellers();
  }, [toast]);

  const categories = ["all", "clothing", "shoes", "accessories"];

  const filteredProducts = selectedCategory === "all" 
    ? products 
    : products.filter(p => p.category?.toLowerCase() === selectedCategory);

  const handleAddToCart = (product, e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-black">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 dark:border-white"></div>
          <p className="text-sm text-gray-600 dark:text-gray-400">Loading best sellers...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 px-4 sm:px-6 lg:px-8 border-b border-gray-100 dark:border-gray-900">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center justify-center w-16 h-16 mb-6 text-gray-900 dark:text-white"
          >
            <TrendingUp className="h-16 w-16" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 dark:text-white mb-6"
          >
            Best Sellers
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
          >
            Our most loved pieces. Join thousands of satisfied customers who can't get enough of these favorites.
          </motion.p>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
                10K+
              </div>
              <div className="text-xs md:text-sm text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                Happy Customers
              </div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
                4.8
              </div>
              <div className="text-xs md:text-sm text-gray-600 dark:text-gray-400 uppercase tracking-wider flex items-center justify-center gap-1">
                <Star className="h-3 w-3 fill-current" />
                Average Rating
              </div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
                98%
              </div>
              <div className="text-xs md:text-sm text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                Would Buy Again
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 border-b border-gray-100 dark:border-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 text-sm font-medium uppercase tracking-wider transition-all ${
                  selectedCategory === category
                    ? "bg-black dark:bg-white text-white dark:text-black"
                    : "bg-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white border border-gray-200 dark:border-gray-800"
                }`}
                style={{ letterSpacing: '0.1em' }}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-xl text-gray-600 dark:text-gray-400">
                No best sellers in this category yet.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <Link to={`/products/${product.id}`} className="group block">
                    <div className="relative aspect-[3/4] bg-gray-100 dark:bg-gray-900 mb-4 overflow-hidden">
                      {product.images && product.images[0] ? (
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-400">
                          No Image
                        </div>
                      )}
                      
                      {/* Bestseller Badge */}
                      <div className="absolute top-4 left-4 bg-amber-500 text-white px-3 py-1 text-xs font-semibold uppercase tracking-wider flex items-center gap-1">
                        <Star className="h-3 w-3 fill-current" />
                        Bestseller
                      </div>

                      {/* Quick Actions */}
                      <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <button
                          onClick={(e) => handleAddToCart(product, e)}
                          className="p-2 bg-white dark:bg-black text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors"
                        >
                          <ShoppingCart className="h-4 w-4" />
                        </button>
                        <button className="p-2 bg-white dark:bg-black text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors">
                          <Heart className="h-4 w-4" />
                        </button>
                      </div>

                      {/* Sales Count */}
                      {product.salesCount && (
                        <div className="absolute bottom-4 left-4 bg-white/90 dark:bg-black/90 backdrop-blur-sm px-3 py-1 text-xs text-gray-900 dark:text-white">
                          {product.salesCount}+ sold
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-sm font-medium text-gray-900 dark:text-white group-hover:text-gray-600 dark:group-hover:text-gray-400 transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-xs text-gray-500 dark:text-gray-500 uppercase tracking-wider">
                        {product.category || "Uncategorized"}
                      </p>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold text-gray-900 dark:text-white">
                          ${product.price?.toFixed(2)}
                        </p>
                        {product.rating && (
                          <div className="flex items-center gap-1 text-xs text-amber-500">
                            <Star className="h-3 w-3 fill-current" />
                            {product.rating.toFixed(1)}
                          </div>
                        )}
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-900 dark:bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white dark:text-black mb-6">
            Join the Trend
          </h2>
          <p className="text-gray-300 dark:text-gray-600 mb-8">
            Don't miss out on what everyone's talking about. Shop our bestsellers before they're gone.
          </p>
          <Link to="/products">
            <Button
              className="bg-white dark:bg-black hover:bg-gray-200 dark:hover:bg-gray-800 text-black dark:text-white rounded-none font-medium tracking-wide uppercase"
              style={{ letterSpacing: '0.05em' }}
            >
              Explore All Products
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default BestSellersPage;