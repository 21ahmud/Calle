import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from '@/components/store/ProductCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Filter, Search, XCircle, ListFilter, LayoutGrid, LayoutList, Loader2 } from 'lucide-react';
import { db } from '@/lib/firebase-config';
import { collection, getDocs } from 'firebase/firestore';
import { useSearchParams } from 'react-router-dom';
import BlurText from '@/components/ui/BlurText';

const ProductsPage = () => {
  const [searchParams] = useSearchParams();
  const [allProducts, setAllProducts] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState(searchParams.get('category') || "All");
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [selectedColor, setSelectedColor] = useState("All");
  const [selectedSize, setSelectedSize] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [layout, setLayout] = useState("grid");

  const categories = useMemo(() => {
    const cats = ["All", ...new Set(allProducts.map(p => p.category).filter(Boolean))];
    return cats;
  }, [allProducts]);

  const colors = useMemo(() => {
    const cols = ["All"];
    allProducts.forEach(p => {
      if (p.colors && Array.isArray(p.colors)) {
        p.colors.forEach(c => {
          if (c && !cols.includes(c)) cols.push(c);
        });
      }
    });
    return cols;
  }, [allProducts]);

  const sizes = useMemo(() => {
    const szs = ["All"];
    allProducts.forEach(p => {
      if (p.sizes && Array.isArray(p.sizes)) {
        p.sizes.forEach(s => {
          if (s && !szs.includes(s)) szs.push(s);
        });
      }
    });
    return szs;
  }, [allProducts]);

  const maxPrice = useMemo(() => {
    if (allProducts.length === 0) return 1000;
    return Math.max(...allProducts.map(p => p.price || 0), 1000);
  }, [allProducts]);

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    if (allProducts.length > 0) {
      setPriceRange([0, maxPrice]);
    }
  }, [maxPrice, allProducts]);

  useEffect(() => {
    const category = searchParams.get('category');
    const filterNew = searchParams.get('filter');
    const discount = searchParams.get('discount');
    
    if (category) {
      setActiveCategory(category);
    }
    
    if (filterNew === 'new') {
      setSortBy('new');
    }
    
    if (discount === 'true') {
      setSortBy('discount');
    }
  }, [searchParams]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const querySnapshot = await getDocs(collection(db, 'products'));
      const productsData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setAllProducts(productsData);
      setProducts(productsData);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let filtered = [...allProducts];

    if (searchTerm) {
      filtered = filtered.filter(p => 
        p.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    if (activeCategory !== "All") {
      filtered = filtered.filter(p => p.category === activeCategory);
    }
    
    filtered = filtered.filter(p => {
      const price = p.price || 0;
      return price >= priceRange[0] && price <= priceRange[1];
    });
    
    if (selectedColor !== "All") {
      filtered = filtered.filter(p => 
        p.colors && Array.isArray(p.colors) && p.colors.includes(selectedColor)
      );
    }
    
    if (selectedSize !== "All") {
      filtered = filtered.filter(p => 
        p.sizes && Array.isArray(p.sizes) && p.sizes.includes(selectedSize)
      );
    }

    switch (sortBy) {
      case "price-asc": 
        filtered.sort((a, b) => (a.price || 0) - (b.price || 0)); 
        break;
      case "price-desc": 
        filtered.sort((a, b) => (b.price || 0) - (a.price || 0)); 
        break;
      case "name-asc": 
        filtered.sort((a, b) => (a.name || '').localeCompare(b.name || '')); 
        break;
      case "name-desc": 
        filtered.sort((a, b) => (b.name || '').localeCompare(a.name || '')); 
        break;
      case "rating": 
        filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0)); 
        break;
      case "new":
        filtered = filtered.filter(p => p.isNew);
        filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      case "discount":
        filtered = filtered.filter(p => p.discountPercent && p.discountPercent > 0);
        filtered.sort((a, b) => (b.discountPercent || 0) - (a.discountPercent || 0));
        break;
      default:
        filtered.sort((a, b) => 
          (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0) || (b.rating || 0) - (a.rating || 0)
        );
        break;
    }
    
    setProducts(filtered);
  }, [searchTerm, activeCategory, priceRange, selectedColor, selectedSize, sortBy, allProducts]);

  const resetFilters = () => {
    setSearchTerm("");
    setActiveCategory("All");
    setPriceRange([0, maxPrice]);
    setSelectedColor("All");
    setSelectedSize("All");
    setSortBy("featured");
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
  };

  const FilterPanel = () => (
    <motion.div 
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.3 }}
      className={`bg-gray-50 dark:bg-gray-950 p-6 rounded-lg shadow-lg border border-gray-200 dark:border-gray-800 space-y-6 
        ${isFiltersOpen ? 'block' : 'hidden'} lg:block lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto`}
    >
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-light text-black dark:text-white tracking-tight">Filters</h3>
        <Button variant="ghost" size="sm" onClick={resetFilters} className="text-sm font-light text-black dark:text-white">Reset</Button>
      </div>
      
      <div>
        <Label htmlFor="search-filter" className="text-sm font-light text-black dark:text-white tracking-wide mb-2 block">Search</Label>
        <div className="relative">
          <Input id="search-filter" type="text" placeholder="Product name..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="font-light pr-8" />
          <Search className="absolute right-2.5 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
        </div>
      </div>

      <div>
        <Label className="text-sm font-light text-black dark:text-white tracking-wide mb-2 block">Category</Label>
        <div className="space-y-2">
          {categories.map(cat => (
            <Button 
              key={cat} 
              variant={activeCategory === cat ? "default" : "outline"} 
              onClick={() => setActiveCategory(cat)} 
              className={`w-full justify-start text-sm font-light tracking-wide ${activeCategory === cat ? 'bg-black text-white dark:bg-white dark:text-black' : 'border-gray-300 dark:border-gray-600'}`}
            >
              {cat}
            </Button>
          ))}
        </div>
      </div>

      <div>
        <Label className="text-sm font-light text-black dark:text-white tracking-wide mb-2 block">Price Range</Label>
        <Slider defaultValue={[0, maxPrice]} max={maxPrice} step={1} value={priceRange} onValueChange={setPriceRange} className="my-4" />
        <div className="flex justify-between text-sm font-light text-gray-600 dark:text-gray-400">
          <span>{priceRange[0]}</span>
          <span>{priceRange[1]}</span>
        </div>
      </div>
      
      {colors.length > 1 && (
        <div>
          <Label htmlFor="color-filter" className="text-sm font-light text-black dark:text-white tracking-wide mb-2 block">Color</Label>
          <Select value={selectedColor} onValueChange={setSelectedColor}>
            <SelectTrigger id="color-filter" className="font-light"><SelectValue placeholder="Select color" /></SelectTrigger>
            <SelectContent>{colors.map(c => <SelectItem key={c} value={c} className="font-light">{c}</SelectItem>)}</SelectContent>
          </Select>
        </div>
      )}

      {sizes.length > 1 && (
        <div>
          <Label htmlFor="size-filter" className="text-sm font-light text-black dark:text-white tracking-wide mb-2 block">Size</Label>
          <Select value={selectedSize} onValueChange={setSelectedSize}>
            <SelectTrigger id="size-filter" className="font-light"><SelectValue placeholder="Select size" /></SelectTrigger>
            <SelectContent>{sizes.map(s => <SelectItem key={s} value={s} className="font-light">{s}</SelectItem>)}</SelectContent>
          </Select>
        </div>
      )}
      
      <Button onClick={() => setIsFiltersOpen(false)} className="w-full bg-black hover:bg-gray-800 text-white font-light tracking-wide uppercase text-sm lg:hidden">Apply Filters</Button>
    </motion.div>
  );

  if (loading) {
    return (
      <div className="section-padding-x section-padding-y bg-white dark:bg-black min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-gray-600" />
      </div>
    );
  }

  return (
    <div className="overflow-x-hidden bg-white dark:bg-black min-h-screen">
      <motion.section 
        className="relative section-padding-x section-padding-y min-h-[70vh] flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="absolute inset-0 opacity-5 dark:opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        </div>
        
        <div className="container-max mx-auto flex flex-col items-center text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <BlurText
              text={`Explore Our Products`}
              delay={90}
              animateBy="letters"
              direction="top"
              className="whitespace-pre-line text-4xl sm:text-5xl md:text-7xl font-light text-black dark:text-white mb-8 tracking-tight leading-tight"
            />
          </motion.div>

          <motion.p 
            className="text-lg md:text-2xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto font-light leading-relaxed mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            Find exactly what you're looking for with our wide selection and easy-to-use filters.
          </motion.p>

          <motion.p 
            className="text-base md:text-lg text-gray-500 dark:text-gray-400 max-w-3xl mx-auto font-light leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
          >
            Every great discovery starts with exploration. This is yours.
          </motion.p>
        </div>
      </motion.section>

      <div className="section-padding-x section-padding-y bg-white dark:bg-black">
        <div className="container-max mx-auto">
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="lg:hidden flex justify-between items-center mb-4">
              <Button variant="outline" onClick={() => setIsFiltersOpen(!isFiltersOpen)} className="flex items-center gap-2 font-light text-sm tracking-wide uppercase">
                {isFiltersOpen ? <XCircle className="h-5 w-5" /> : <Filter className="h-5 w-5" />} Filters
              </Button>
              <div className="flex items-center gap-2">
                <Button variant={layout === 'grid' ? 'default' : 'outline'} size="icon" onClick={() => setLayout('grid')} className={layout === 'grid' ? 'bg-black text-white dark:bg-white dark:text-black' : ''}><LayoutGrid className="h-5 w-5"/></Button>
                <Button variant={layout === 'list' ? 'default' : 'outline'} size="icon" onClick={() => setLayout('list')} className={layout === 'list' ? 'bg-black text-white dark:bg-white dark:text-black' : ''}><LayoutList className="h-5 w-5"/></Button>
              </div>
            </div>
            
            <AnimatePresence>{isFiltersOpen && <div className="fixed inset-0 bg-black/30 z-40 lg:hidden" onClick={() => setIsFiltersOpen(false)}></div>}</AnimatePresence>
            <div className={`lg:w-1/4 xl:w-1/5 ${isFiltersOpen ? 'fixed top-0 left-0 h-full w-4/5 max-w-sm bg-white dark:bg-black z-50 overflow-y-auto p-4 shadow-xl transition-transform transform translate-x-0' : 'hidden lg:block'}`}>
              <FilterPanel />
            </div>
            
            <div className="lg:w-3/4 xl:w-4/5">
              <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
                <p className="text-sm font-light text-gray-600 dark:text-gray-400">Showing {products.length} of {allProducts.length} products</p>
                <div className="flex items-center gap-4">
                  <div className="hidden lg:flex items-center gap-2">
                    <Button variant={layout === 'grid' ? 'default' : 'outline'} size="icon" onClick={() => setLayout('grid')} className={layout === 'grid' ? 'bg-black text-white dark:bg-white dark:text-black' : ''}><LayoutGrid className="h-5 w-5"/></Button>
                    <Button variant={layout === 'list' ? 'default' : 'outline'} size="icon" onClick={() => setLayout('list')} className={layout === 'list' ? 'bg-black text-white dark:bg-white dark:text-black' : ''}><LayoutList className="h-5 w-5"/></Button>
                  </div>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-[180px] text-sm font-light"><ListFilter className="h-4 w-4 mr-2 inline-block opacity-70"/><SelectValue placeholder="Sort by" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="featured" className="font-light">Featured</SelectItem>
                      <SelectItem value="price-asc" className="font-light">Price: Low to High</SelectItem>
                      <SelectItem value="price-desc" className="font-light">Price: High to Low</SelectItem>
                      <SelectItem value="name-asc" className="font-light">Name: A to Z</SelectItem>
                      <SelectItem value="name-desc" className="font-light">Name: Z to A</SelectItem>
                      <SelectItem value="rating" className="font-light">Avg. Customer Review</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <motion.div 
                className={`grid gap-6 md:gap-8 ${layout === 'grid' ? 'sm:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'}`}
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                key={layout}
              >
                {products.length > 0 ? (
                  products.map((product, index) => (
                    <ProductCard key={product.id} product={product} index={index} />
                  ))
                ) : (
                  <motion.p 
                    initial={{opacity:0}} animate={{opacity:1}}
                    className="col-span-full text-center text-lg font-light text-gray-500 dark:text-gray-400 py-16"
                  >
                    No products found matching your criteria. Try adjusting your filters!
                  </motion.p>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;