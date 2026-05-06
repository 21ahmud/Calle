import React, { useContext, useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CartContext } from '@/App';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from "@/components/ui/use-toast";
import { Star, ChevronLeft, ChevronRight, Plus, Minus, ShoppingCart, Heart, Share2, CheckCircle, Package as PackageIcon, RefreshCcw, Shield, Loader2 } from 'lucide-react';
import ProductCard from '@/components/store/ProductCard';
import { db } from '@/lib/firebase-config';
import { doc, getDoc, collection, getDocs, query, where, limit } from 'firebase/firestore';

const ProductDetailPage = () => {
  const { productId } = useParams();
  const { addToCart } = useContext(CartContext);
  const { toast } = useToast();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    fetchProduct();
  }, [productId]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const docRef = doc(db, 'products', productId);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        const productData = { id: docSnap.id, ...docSnap.data() };
        setProduct(productData);
        
        if (productData.colors?.length) setSelectedColor(productData.colors[0]);
        if (productData.sizes?.length) setSelectedSize(productData.sizes[0]);
        
        if (productData.category) {
          const relatedQuery = query(
            collection(db, 'products'),
            where('category', '==', productData.category),
            limit(5)
          );
          const relatedSnapshot = await getDocs(relatedQuery);
          const related = relatedSnapshot.docs
            .map(doc => ({ id: doc.id, ...doc.data() }))
            .filter(p => p.id !== productId)
            .slice(0, 4);
          setRelatedProducts(related);
        }
      } else {
        toast({
          title: "Error",
          description: "Product not found",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error('Error fetching product:', error);
      toast({
        title: "Error",
        description: "Failed to load product",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setQuantity(1);
    setCurrentImageIndex(0);
  }, [productId]);

  if (loading) {
    return (
      <div className="container-max mx-auto section-padding-x section-padding-y min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="inline-block h-12 w-12 animate-spin text-gray-600 mb-4" />
          <p className="text-lg font-light text-gray-600 dark:text-gray-400">Loading product details...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container-max mx-auto section-padding-x section-padding-y min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg font-light text-gray-600 dark:text-gray-400">Product not found</p>
          <Link to="/products">
            <Button className="mt-4">Back to Products</Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (product.stock < quantity) {
      toast({ title: "Not enough stock!", description: `Only ${product.stock} items available.`, variant: "destructive" });
      return;
    }
    addToCart(product, quantity);
  };

  const images = product.imageUrls && product.imageUrls.length > 0 ? product.imageUrls : [product.image];
  const validImages = images.filter(img => img && img.trim() !== '');
  
  const nextImage = () => setCurrentImageIndex((prev) => (prev + 1) % validImages.length);
  const prevImage = () => setCurrentImageIndex((prev) => (prev - 1 + validImages.length) % validImages.length);
  
  const finalPrice = product.discountPercent ? (product.price * (1 - product.discountPercent / 100)) : product.price;

  return (
    <div className="bg-white dark:bg-black min-h-screen">
      <div className="section-padding-x section-padding-y">
        <div className="container-max mx-auto">
          <Link to="/products" className="inline-flex items-center text-sm font-light text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white mb-8 transition-colors">
            <ChevronLeft className="h-4 w-4 mr-1" />
            Back to Products
          </Link>

          <motion.div 
            className="grid lg:grid-cols-2 gap-12 xl:gap-16 items-start"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div 
              className="relative"
              initial={{ opacity:0, y: 20 }} 
              animate={{ opacity:1, y: 0 }} 
              transition={{ duration:0.6, delay:0.1 }}
            >
              <div className="sticky top-24">
                <div className="aspect-square bg-gray-50 dark:bg-gray-950 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-800 relative group">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentImageIndex}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4 }}
                      className="w-full h-full"
                    >
                      {validImages.length > 0 ? (
                        <img  
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                          alt={`${product.name} - Image ${currentImageIndex + 1}`}
                          src={validImages[currentImageIndex]} 
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-400">
                          <PackageIcon className="h-24 w-24" />
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                  {validImages.length > 1 && (
                    <>
                      <Button 
                        onClick={prevImage} 
                        variant="ghost" 
                        size="icon" 
                        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white dark:bg-black/90 dark:hover:bg-black border border-gray-200 dark:border-gray-800 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </Button>
                      <Button 
                        onClick={nextImage} 
                        variant="ghost" 
                        size="icon" 
                        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white dark:bg-black/90 dark:hover:bg-black border border-gray-200 dark:border-gray-800 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </Button>
                    </>
                  )}
                  {product.discountPercent && (
                    <div className="absolute top-4 left-4 px-3 py-1.5 bg-red-600 text-white text-xs font-light tracking-wide uppercase rounded-md">
                      {product.discountPercent}% OFF
                    </div>
                  )}
                  {product.isNew && (
                    <div className="absolute top-4 right-4 px-3 py-1.5 bg-black dark:bg-white text-white dark:text-black text-xs font-light tracking-wide uppercase rounded-md">
                      New Arrival
                    </div>
                  )}
                </div>
                {validImages.length > 1 && (
                  <div className="flex gap-3 mt-4">
                    {validImages.map((img, index) => (
                      <button 
                        key={index} 
                        onClick={() => setCurrentImageIndex(index)}
                        className={`flex-1 aspect-square rounded-md overflow-hidden border-2 transition-all ${currentImageIndex === index ? 'border-black dark:border-white scale-105' : 'border-gray-200 dark:border-gray-800 hover:border-gray-400 dark:hover:border-gray-600'}`}
                      >
                        <img className="w-full h-full object-cover" alt={`Thumbnail ${index + 1}`} src={img} />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>

            <motion.div 
              className="space-y-8"
              initial={{ opacity:0, y: 20 }} 
              animate={{ opacity:1, y: 0 }} 
              transition={{ duration:0.6, delay:0.2 }}
            >
              <div>
                <p className="text-sm font-light text-gray-500 dark:text-gray-400 mb-2 tracking-wide uppercase">{product.category}</p>
                <h1 className="text-4xl md:text-5xl font-light text-black dark:text-white leading-tight tracking-tight mb-4">{product.name}</h1>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`h-4 w-4 ${i < Math.round(product.rating || 0) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300 dark:text-gray-700'}`} 
                      />
                    ))}
                  </div>
                  <span className="text-sm font-light text-gray-600 dark:text-gray-400">{product.rating || 0}</span>
                  <span className="text-sm font-light text-gray-400 dark:text-gray-600">|</span>
                  <span className="text-sm font-light text-gray-600 dark:text-gray-400">{product.numReviews || 0} reviews</span>
                </div>
              </div>

              <div className="flex items-baseline gap-4">
                <p className={`text-4xl font-light ${product.discountPercent ? 'text-red-600 dark:text-red-500' : 'text-black dark:text-white'}`}>
                  ${finalPrice.toFixed(2)}
                </p>
                {product.discountPercent && (
                  <p className="text-2xl font-light text-gray-400 dark:text-gray-600 line-through">${product.price.toFixed(2)}</p>
                )}
              </div>
              
              {product.stock > 0 ? (
                <div className="flex items-center gap-2 text-sm font-light text-green-600 dark:text-green-400">
                  <CheckCircle className="h-4 w-4"/>
                  <span>In Stock ({product.stock} available)</span>
                </div>
              ) : (
                <p className="text-sm font-light text-red-600 dark:text-red-400">Out of Stock</p>
              )}

              <div className="pt-6 border-t border-gray-200 dark:border-gray-800">
                <p className="text-base font-light text-gray-600 dark:text-gray-400 leading-relaxed">{product.description}</p>
              </div>

              {product.colors && product.colors.length > 0 && (
                <div>
                  <Label className="text-sm font-light text-gray-700 dark:text-gray-300 mb-3 block tracking-wide">
                    COLOR: <span className="text-black dark:text-white uppercase">{selectedColor}</span>
                  </Label>
                  <div className="flex gap-3">
                    {product.colors.map(color => (
                      <button 
                        key={color} 
                        onClick={() => setSelectedColor(color)}
                        className={`w-12 h-12 rounded-full border-2 transition-all ${selectedColor === color ? 'border-black dark:border-white scale-110' : 'border-gray-300 dark:border-gray-700 hover:scale-105'}`}
                        style={{backgroundColor: color.toLowerCase()}}
                        title={color}
                      >
                        {selectedColor === color && (
                          <CheckCircle className="h-5 w-5 mx-auto text-white drop-shadow-lg"/>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {product.sizes && product.sizes.length > 0 && (
                <div>
                  <Label className="text-sm font-light text-gray-700 dark:text-gray-300 mb-3 block tracking-wide">
                    SIZE: <span className="text-black dark:text-white uppercase">{selectedSize}</span>
                  </Label>
                  <div className="flex gap-2 flex-wrap">
                    {product.sizes.map(size => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-6 py-3 text-sm font-light tracking-wide border transition-all ${selectedSize === size ? 'border-black dark:border-white bg-black dark:bg-white text-white dark:text-black' : 'border-gray-300 dark:border-gray-700 hover:border-black dark:hover:border-white'}`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              
              <div>
                <Label className="text-sm font-light text-gray-700 dark:text-gray-300 mb-3 block tracking-wide">QUANTITY</Label>
                <div className="inline-flex items-center border border-gray-300 dark:border-gray-700 rounded-md">
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="h-12 w-12 hover:bg-gray-100 dark:hover:bg-gray-900"
                  >
                    <Minus className="h-4 w-4"/>
                  </Button>
                  <span className="px-6 text-base font-light w-16 text-center">{quantity}</span>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                    className="h-12 w-12 hover:bg-gray-100 dark:hover:bg-gray-900"
                  >
                    <Plus className="h-4 w-4"/>
                  </Button>
                </div>
              </div>

              <div className="flex flex-col gap-3 pt-4">
                <Button 
                  onClick={handleAddToCart} 
                  size="lg" 
                  className="w-full bg-black hover:bg-gray-800 text-white dark:bg-white dark:hover:bg-gray-200 dark:text-black text-sm font-light tracking-wide uppercase px-8 py-6 transition-all duration-300" 
                  disabled={product.stock === 0}
                >
                  <ShoppingCart className="mr-2 h-5 w-5"/> Add to Cart
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="w-full border-2 border-black dark:border-white text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black text-sm font-light tracking-wide uppercase px-8 py-6 transition-all duration-300"
                >
                  <Heart className="mr-2 h-5 w-5"/> Add to Wishlist
                </Button>
              </div>
              
              <button className="text-sm font-light text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white flex items-center gap-2 transition-colors">
                <Share2 className="h-4 w-4"/> Share this product
              </button>

              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-200 dark:border-gray-800">
                <div className="text-center py-4">
                  <PackageIcon className="h-6 w-6 mx-auto mb-2 text-gray-400 dark:text-gray-600" />
                  <p className="text-xs font-light text-gray-600 dark:text-gray-400">Free Shipping</p>
                </div>
                <div className="text-center py-4">
                  <RefreshCcw className="h-6 w-6 mx-auto mb-2 text-gray-400 dark:text-gray-600" />
                  <p className="text-xs font-light text-gray-600 dark:text-gray-400">Easy Returns</p>
                </div>
                <div className="text-center py-4">
                  <Shield className="h-6 w-6 mx-auto mb-2 text-gray-400 dark:text-gray-600" />
                  <p className="text-xs font-light text-gray-600 dark:text-gray-400">Secure Payment</p>
                </div>
              </div>

              {product.details && product.details.length > 0 && (
                <div className="pt-6 border-t border-gray-200 dark:border-gray-800">
                  <h4 className="text-lg font-light text-black dark:text-white mb-4 tracking-tight">Product Details</h4>
                  <ul className="space-y-2">
                    {product.details.map((detail, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-black dark:bg-white mt-2 flex-shrink-0" />
                        <span className="text-sm font-light text-gray-600 dark:text-gray-400">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.div>
          </motion.div>

          {relatedProducts.length > 0 && (
            <motion.div 
              className="mt-24"
              initial={{ opacity:0, y:30 }} 
              animate={{ opacity:1, y:0 }} 
              transition={{ duration:0.6, delay:0.4 }}
            >
              <h2 className="text-3xl md:text-4xl font-light text-black dark:text-white mb-12 tracking-tight">You Might Also Like</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                {relatedProducts.map((relatedProd, index) => (
                  <ProductCard key={relatedProd.id} product={relatedProd} index={index} />
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;