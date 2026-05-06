import React, { useContext, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag, Tag, Loader2 } from 'lucide-react';
import ProductCard from '@/components/store/ProductCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { CartContext } from '@/App';
import BlurText from '@/components/ui/BlurText';
import { db } from '@/lib/firebase-config';
import { collection, getDocs } from 'firebase/firestore';

const StoreHomePage = () => {
  const { addToCart } = useContext(CartContext);
  const [newProducts, setNewProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      
      const productsSnapshot = await getDocs(collection(db, 'products'));
      const allProductsData = productsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
    
      const newProds = allProductsData.filter(p => p.isNew === true);
      const displayProducts = newProds.length > 0 ? newProds.slice(0, 4) : allProductsData.slice(0, 4);
      setNewProducts(displayProducts);

      const uniqueCategories = [...new Set(allProductsData.map(p => p.category).filter(c => c && c.trim() !== ''))];

      if (uniqueCategories.length === 0) {
        setCategories(['Hoodies', 'Shirts', 'T-Shirts', 'Home']);
      } else {
        setCategories(uniqueCategories.slice(0, 4));
      }
      
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const sectionVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut", staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <div className="overflow-x-hidden bg-white dark:bg-black">
      <motion.section 
        className="relative section-padding-x section-padding-y min-h-[70vh] md:min-h-[80vh] flex items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="absolute inset-0 opacity-5 dark:opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        </div>
        <div className="container-max mx-auto grid lg:grid-cols-2 items-center gap-12 relative z-10">
          <motion.div 
            className="text-center lg:text-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          >
            <motion.h1 
              className="text-4xl sm:text-5xl md:text-6xl font-light mb-6 text-black dark:text-white leading-[1.1] tracking-tight"
              variants={itemVariants}
            >
              Discover Your Next Favorite Thing
            </motion.h1>
            <motion.p 
              className="text-base md:text-lg text-gray-600 dark:text-gray-300 mb-10 max-w-xl mx-auto lg:mx-0 font-light leading-relaxed"
              variants={itemVariants}
            >
              Explore our curated collection of high-quality products, designed to inspire and elevate your everyday.
            </motion.p>
            <motion.div 
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
              variants={itemVariants}
            >
              <Button asChild size="lg" className="bg-black hover:bg-gray-800 text-white group w-full sm:w-auto text-sm font-light tracking-wide uppercase px-8 transition-all duration-300">
                <Link to="/products">
                  Shop Collection <ShoppingBag className="ml-2 h-4 w-4 group-hover:animate-pulse-subtle" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-2 border-black dark:border-white text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black group w-full sm:w-auto text-sm font-light tracking-wide uppercase px-8 transition-all duration-300">
                <Link to="/products?discount=true">
                  View Sales <Tag className="ml-2 h-4 w-4 group-hover:animate-pulse-subtle" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>
          <motion.div 
            className="hidden lg:flex relative items-center justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.4, type: "spring", stiffness: 100 }}
          >
            <div className="aspect-square rounded-xl overflow-hidden shadow-xl border border-gray-200 dark:border-gray-800 p-4 flex items-center justify-center bg-white dark:bg-black">
              <BlurText
                text="CALLE"
                delay={150}
                animateBy="letters"
                direction="top"
                className="text-8xl font-light text-black dark:text-white tracking-[0.2em]"
                stepDuration={0.4}
                
              />
            </div>
          </motion.div>
        </div>
      </motion.section>

      <motion.section 
        className="section-padding-x section-padding-y bg-gray-50 dark:bg-black"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        <div className="container-max mx-auto">
          <h2 className="text-3xl md:text-4xl font-light text-black dark:text-white mb-12 text-center tracking-tight">Featured Products</h2>
          
          {loading ? (
            <div className="flex items-center justify-center min-h-[400px]">
              <Loader2 className="h-8 w-8 animate-spin text-gray-600" />
            </div>
          ) : newProducts.length > 0 ? (
            <>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                {newProducts.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </div>
             <motion.div
  className="text-center mt-12"
  variants={itemVariants}
>
  <Button
    asChild
    size="lg"
    className="
      group text-sm font-medium tracking-wide uppercase px-8
      transition-all duration-300 rounded-xl

      bg-black text-white border border-black
      hover:bg-transparent hover:text-black

      dark:bg-white dark:text-black dark:border-white
      dark:hover:bg-transparent dark:hover:text-white
    "
  >
    <Link to="/products">
      View All Products 
      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
    </Link>
  </Button>
</motion.div>

            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 dark:text-gray-400 mb-4">No products found in database.</p>
              <Link to="/admin/products/new">
                <Button>Add Your First Product</Button>
              </Link>
            </div>
          )}
        </div>
      </motion.section>
      
      <motion.section
        className="section-padding-x section-padding-y bg-white dark:bg-black"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        <div className="container-max mx-auto">
          <h2 className="text-3xl md:text-4xl font-light text-black dark:text-white mb-12 text-center tracking-tight">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {categories.map((category, index) => (
              <motion.div 
                key={category}
                variants={itemVariants}
                className="relative aspect-[3/2] rounded-lg overflow-hidden group shadow-sm cursor-pointer border border-gray-200 dark:border-gray-800"
              >
                <img className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 grayscale group-hover:grayscale-0" alt={`Category: ${category}`} src="/images/Soccer jersey polo shirt mockup.jpg" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4 md:p-6">
                  <h3 className="text-white text-lg md:text-xl font-light tracking-wide uppercase">{category}</h3>
                </div>
                <Link to={`/products?category=${category}`} className="absolute inset-0"/>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section 
        className="section-padding-x section-padding-y bg-black dark:bg-white text-white dark:text-black"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="container-max mx-auto text-center">
          <motion.h2 className="text-3xl md:text-4xl font-light mb-6 tracking-tight" variants={itemVariants}>
            Join Our Community
          </motion.h2>
          <motion.p className="text-base md:text-lg mb-10 max-w-2xl mx-auto font-light leading-relaxed opacity-80" variants={itemVariants}>
            Sign up for our newsletter to receive exclusive deals, new product announcements, and style inspiration.
          </motion.p>
          <motion.form 
            className="max-w-lg mx-auto flex flex-col sm:flex-row gap-3"
            variants={itemVariants}
          >
            <Input type="email" placeholder="Enter your email address" className="bg-white/10 dark:bg-black/10 placeholder-white/50 dark:placeholder-black/50 text-white dark:text-black border-white/20 dark:border-black/20 focus:bg-white/20 dark:focus:bg-black/20 flex-grow font-light" />
            <Button type="submit" size="lg" className="bg-white hover:bg-gray-200 text-black dark:bg-black dark:hover:bg-gray-800 dark:text-white text-sm font-light tracking-wide uppercase px-8 transition-all duration-300">
              Subscribe Now
            </Button>
          </motion.form>
        </div>
      </motion.section>
    </div>
  );
};

export default StoreHomePage;