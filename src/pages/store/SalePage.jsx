import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { collection, getDocs, query, where, orderBy, limit } from "firebase/firestore";
import { db } from "@/lib/firebase-config";
import { ShoppingCart, Heart, Tag, Clock, Percent } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useContext } from "react";
import { CartContext } from "@/App";
import { useToast } from "@/components/ui/use-toast";

const SalePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedDiscount, setSelectedDiscount] = useState("all");
  const { addToCart } = useContext(CartContext);
  const { toast } = useToast();

  useEffect(() => {
    const fetchSaleProducts = async () => {
      try {
        const productsRef = collection(db, "products");
       
        const q = query(
          productsRef, 
          where("onSale", "==", true),
          limit(30)
        );
        const querySnapshot = await getDocs(q);
        
        let fetchedProducts = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));

        
        if (fetchedProducts.length === 0) {
          const fallbackQuery = query(productsRef, limit(20));
          const fallbackSnapshot = await getDocs(fallbackQuery);
          fetchedProducts = fallbackSnapshot.docs.map(doc => {
            const data = doc.data();
            const originalPrice = data.price;
            const discountPercent = [20, 30, 40, 50][Math.floor(Math.random() * 4)];
            return {
              id: doc.id,
              ...data,
              onSale: true,
              originalPrice: originalPrice,
              price: originalPrice * (1 - discountPercent / 100),
              discount: discountPercent
            };
          });
        }
        
        setProducts(fetchedProducts);
      } catch (error) {
        console.error("Error fetching sale products:", error);
       
        try {
          const fallbackQuery = query(collection(db, "products"), limit(20));
          const fallbackSnapshot = await getDocs(fallbackQuery);
          const fetchedProducts = fallbackSnapshot.docs.map(doc => {
            const data = doc.data();
            const originalPrice = data.price;
            const discountPercent = [20, 30, 40, 50][Math.floor(Math.random() * 4)];
            return {
              id: doc.id,
              ...data,
              onSale: true,
              originalPrice: originalPrice,
              price: originalPrice * (1 - discountPercent / 100),
              discount: discountPercent
            };
          });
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

    fetchSaleProducts();
  }, [toast]);

  const categories = ["all", "clothing", "shoes", "accessories"];
  const discounts = ["all", "20", "30", "40", "50"];

  const filteredProducts = products.filter(p => {
    const categoryMatch = selectedCategory === "all" || p.category?.toLowerCase() === selectedCategory;
    const discountMatch = selectedDiscount === "all" || (p.discount && p.discount >= parseInt(selectedDiscount));
    return categoryMatch && discountMatch;
  });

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
          <p className="text-sm text-gray-600 dark:text-gray-400">Loading sale items...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      {/* Hero Section */}
    <section className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-white dark:bg-black border-b border-gray-200 dark:border-gray-800 overflow-hidden">
  <div className="max-w-6xl mx-auto text-center relative z-10">

    {/* Icon */}
    <motion.div
      initial={{ opacity: 0, scale: 0.5, rotate: -45 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="inline-flex items-center justify-center w-20 h-20 mb-6 bg-gray-100 dark:bg-gray-900 rounded-full shadow-lg"
    >
      <Tag className="h-10 w-10 text-red-600 dark:text-red-400 animate-pulse" />
    </motion.div>

    {/* Heading */}
    <motion.h1
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
      className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-4 drop-shadow-sm"
    >
      End of Season Sale
    </motion.h1>

    {/* Subtext */}
    <motion.p
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
      className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-10"
    >
      Up to <span className="font-bold text-red-600 dark:text-red-400">50% off</span> on selected items. Limited time only. Don't miss out on these incredible deals!
    </motion.p>

    {/* Countdown Timer */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
      className="inline-flex items-center gap-3 bg-gray-50 dark:bg-gray-900 px-8 py-4 rounded-xl shadow-md hover:shadow-xl transition-all duration-300"
      whileHover={{ scale: 1.05, rotate: 1 }}
      whileTap={{ scale: 0.95 }}
    >
      <motion.div
        animate={{ rotate: [0, 15, -15, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
      >
        <Clock className="h-5 w-5 text-red-600 dark:text-red-400" />
      </motion.div>
      <span className="text-gray-900 dark:text-white font-medium">
        Sale ends in: <span className="font-bold">3 days 12 hours</span>
      </span>
    </motion.div>
  </div>

  
</section>



      {/* Filters */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 border-b border-gray-100 dark:border-gray-900">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Category Filter */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400 mb-3">
              Category
            </h3>
            <div className="flex flex-wrap gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 text-xs font-medium uppercase tracking-wider transition-all ${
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

          {/* Discount Filter */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400 mb-3">
              Minimum Discount
            </h3>
            <div className="flex flex-wrap gap-3">
              {discounts.map((discount) => (
                <button
                  key={discount}
                  onClick={() => setSelectedDiscount(discount)}
                  className={`px-4 py-2 text-xs font-medium uppercase tracking-wider transition-all ${
                    selectedDiscount === discount
                      ? "bg-red-600 dark:bg-red-500 text-white"
                      : "bg-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white border border-gray-200 dark:border-gray-800"
                  }`}
                  style={{ letterSpacing: '0.1em' }}
                >
                  {discount === "all" ? "All" : `${discount}%+`}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Showing {filteredProducts.length} items
            </p>
            <div className="flex items-center gap-2 text-sm">
              <Percent className="h-4 w-4 text-red-600 dark:text-red-400" />
              <span className="text-gray-900 dark:text-white font-semibold">
                Save up to 50%
              </span>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-xl text-gray-600 dark:text-gray-400">
                No sale items match your filters.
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
                      
                      {/* Discount Badge */}
                      <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 text-xs font-bold uppercase tracking-wider">
                        -{product.discount || 30}%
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

                      {/* Limited Stock Warning */}
                      <div className="absolute bottom-4 left-4 bg-amber-500 text-white px-3 py-1 text-xs font-semibold uppercase tracking-wider">
                        Limited Stock
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-sm font-medium text-gray-900 dark:text-white group-hover:text-gray-600 dark:group-hover:text-gray-400 transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-xs text-gray-500 dark:text-gray-500 uppercase tracking-wider">
                        {product.category || "Uncategorized"}
                      </p>
                      <div className="flex items-center gap-3">
                        <p className="text-sm font-bold text-red-600 dark:text-red-400">
                          ${product.price?.toFixed(2)}
                        </p>
                        {product.originalPrice && (
                          <p className="text-xs text-gray-400 line-through">
                            ${product.originalPrice.toFixed(2)}
                          </p>
                        )}
                      </div>
                      <div className="text-xs text-green-600 dark:text-green-400 font-medium">
                        Save ${((product.originalPrice || product.price * 1.5) - product.price).toFixed(2)}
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
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-red-600 dark:bg-red-700">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Final Hours of Our Biggest Sale
          </h2>
          <p className="text-red-100 mb-8 text-lg">
            These prices won't last forever. Shop now and save big on your favorite styles.
          </p>
          <Link to="/products">
            <Button
              className="bg-white hover:bg-gray-100 text-red-600 rounded-none font-medium tracking-wide uppercase text-base px-8 py-6"
              style={{ letterSpacing: '0.05em' }}
            >
              Shop All Products
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default SalePage;