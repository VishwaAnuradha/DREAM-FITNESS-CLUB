import { useState, useEffect, useCallback, useRef } from 'react';
import { Package, Search, RefreshCw, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { productApi, categoryApi } from '../../services/api';

export default function ProductsSection() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const sliderRef = useRef(null);

  const loadStoreData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [productsData, categoriesData] = await Promise.all([
        productApi.getAll({
          category: selectedCategory,
          search: searchTerm,
          sort: 'newest',
        }),
        categoryApi.getAll(),
      ]);
      setProducts(productsData);
      setCategories(categoriesData);
    } catch (err) {
      setError(err.message || 'Unable to load products right now.');
    } finally {
      setLoading(false);
    }
  }, [selectedCategory, searchTerm]);

  useEffect(() => {
    loadStoreData();
  }, [loadStoreData]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && selectedProduct) {
        setSelectedProduct(null);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [selectedProduct]);

  const scrollProducts = (direction) => {
    if (!sliderRef.current) return;
    const container = sliderRef.current;
    const scrollAmount = Math.max(300, container.clientWidth * 0.75);
    container.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
    <section id="products" className="py-20 px-4 sm:px-6 max-w-7xl mx-auto scroll-mt-28">
      {/* Section Header */}
      <div className="text-center mb-12">
        <span className="inline-block text-xs font-bold tracking-widest text-purple-700 dark:text-purple-400 uppercase bg-purple-100 dark:bg-purple-950/60 px-3.5 py-1 rounded-full border border-purple-300 dark:border-purple-500/30">
          Dream Fitness Store
        </span>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mt-3 tracking-tight">
          PERFORMANCE PRODUCTS &amp; GEAR
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-gray-400 mt-3 max-w-xl mx-auto">
          Explore our coach-approved supplements, gym equipment, fitness accessories, and performance apparel.
        </p>
      </div>

      {/* Search, Category Filters & Circular Arrow Controls */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-10">
        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
              selectedCategory === 'all'
                ? 'bg-purple-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.45)]'
                : 'bg-white/85 dark:bg-[#160829] text-slate-600 dark:text-gray-300 border border-purple-200 dark:border-purple-500/25 hover:border-purple-400'
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat._id || cat.id}
              type="button"
              onClick={() => setSelectedCategory(String(cat._id || cat.id))}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                selectedCategory === String(cat._id || cat.id)
                  ? 'bg-purple-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.45)]'
                  : 'bg-white/85 dark:bg-[#160829] text-slate-600 dark:text-gray-300 border border-purple-200 dark:border-purple-500/25 hover:border-purple-400'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Search + Circular Left/Right Arrow Buttons */}
        <div className="flex items-center gap-3 justify-between lg:justify-end">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-slate-400 dark:text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search products..."
              className="w-full bg-white/90 dark:bg-[#120521] border border-purple-300 dark:border-purple-500/30 focus:border-purple-500 dark:focus:border-purple-400 rounded-full pl-10 pr-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/25"
            />
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => scrollProducts('left')}
              aria-label="Previous products"
              title="Previous products"
              className="w-11 h-11 rounded-full border-2 border-purple-400/70 dark:border-white/75 hover:border-purple-600 dark:hover:border-purple-400 bg-white/80 dark:bg-transparent hover:bg-purple-100 dark:hover:bg-purple-600/20 text-purple-700 dark:text-white flex items-center justify-center transition-all hover:scale-105 active:scale-95"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollProducts('right')}
              aria-label="Next products"
              title="Next products"
              className="w-11 h-11 rounded-full border-2 border-purple-400/70 dark:border-white/75 hover:border-purple-600 dark:hover:border-purple-400 bg-white/80 dark:bg-transparent hover:bg-purple-100 dark:hover:bg-purple-600/20 text-purple-700 dark:text-white flex items-center justify-center transition-all hover:scale-105 active:scale-95"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Content States */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="h-72 rounded-3xl bg-white/60 dark:bg-[#140824] border border-purple-200 dark:border-purple-500/20 animate-pulse"
            />
          ))}
        </div>
      ) : error ? (
        <div className="glass-card rounded-3xl p-10 text-center">
          <p className="text-sm text-rose-600 dark:text-rose-300 font-medium mb-4">{error}</p>
          <button
            type="button"
            onClick={loadStoreData}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold uppercase tracking-wider"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Retry
          </button>
        </div>
      ) : products.length === 0 ? (
        <div className="glass-card rounded-3xl p-12 text-center">
          <Package className="w-10 h-10 text-purple-500 dark:text-purple-400 mx-auto mb-3 opacity-80" />
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            No Products Available
          </h3>
          <p className="text-xs text-slate-500 dark:text-gray-400 mt-1">
            Check back soon or try a different category filter.
          </p>
        </div>
      ) : (
        <div
          ref={sliderRef}
          className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {products.map((product) => (
            <div
              key={product._id || product.id}
              onClick={() => setSelectedProduct(product)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedProduct(product);
                }
              }}
              className="group snap-start shrink-0 w-[85%] sm:w-[47%] lg:w-[calc(25%-1.125rem)] cursor-pointer glass-card rounded-3xl overflow-hidden flex flex-col justify-between hover:border-purple-400 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_15px_35px_rgba(168,85,247,0.2)]"
            >
              <div>
                {/* Product Image */}
                <div className="relative h-48 bg-purple-100/70 dark:bg-[#0d0518] overflow-hidden border-b border-purple-200 dark:border-purple-500/20">
                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-purple-500/50 dark:text-purple-400/40">
                      <Package className="w-12 h-12" />
                    </div>
                  )}
                  <span className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/90 dark:bg-[#120620]/90 text-purple-700 dark:text-purple-300 border border-purple-300 dark:border-purple-500/30 backdrop-blur-md">
                    {product.category?.name || 'Gear'}
                  </span>
                </div>

                {/* Details */}
                <div className="p-5">
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-colors truncate">
                    {product.name}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-gray-400 mt-2 leading-relaxed line-clamp-2">
                    {product.description}
                  </p>
                </div>
              </div>

              {/* Price & Availability Footer */}
              <div className="px-5 pb-5 pt-3 border-t border-purple-200/70 dark:border-purple-500/15 flex items-center justify-between">
                <span className="font-display text-xl font-black text-slate-900 dark:text-white">
                  ${Number(product.price).toFixed(2)}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 text-[10px] font-bold uppercase px-2.5 py-1 rounded-full border ${
                    product.status === 'Available'
                      ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                      : 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      product.status === 'Available' ? 'bg-emerald-400' : 'bg-rose-400'
                    }`}
                  />
                  {product.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Product Details Modal */}
      {selectedProduct && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedProduct(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/65 dark:bg-black/80 backdrop-blur-md"
        >
          <div className="relative w-full max-w-xl rounded-3xl bg-white dark:bg-[#140824] border border-purple-300 dark:border-purple-500/40 overflow-hidden shadow-[0_0_60px_rgba(168,85,247,0.3)]">
            <button
              type="button"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close product details"
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 dark:bg-[#1b092f]/90 border border-purple-300 dark:border-purple-500/40 text-slate-700 dark:text-gray-200 hover:text-slate-900 dark:hover:text-white flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="h-64 bg-purple-100/70 dark:bg-[#0d0518] border-b border-purple-200 dark:border-purple-500/20 flex items-center justify-center overflow-hidden">
              {selectedProduct.image ? (
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <Package className="w-16 h-16 text-purple-500/40" />
              )}
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3 mb-2">
                <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-950/80 text-purple-700 dark:text-purple-300 border border-purple-300 dark:border-purple-500/30">
                  {selectedProduct.category?.name || 'Gear'}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase px-3 py-1 rounded-full border ${
                    selectedProduct.status === 'Available'
                      ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                      : 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30'
                  }`}
                >
                  {selectedProduct.status}
                </span>
              </div>

              <h3 className="font-display text-2xl font-black text-slate-900 dark:text-white mt-2">
                {selectedProduct.name}
              </h3>

              <p className="text-sm text-slate-600 dark:text-gray-300 mt-3 leading-relaxed">
                {selectedProduct.description}
              </p>

              <div className="mt-6 pt-5 border-t border-purple-200 dark:border-purple-500/20 flex items-center justify-between">
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-gray-400 font-semibold">
                    Price
                  </div>
                  <div className="font-display text-3xl font-black text-slate-900 dark:text-white">
                    ${Number(selectedProduct.price).toFixed(2)}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-gray-400 font-semibold">
                    Stock Quantity
                  </div>
                  <div className="font-mono text-lg font-bold text-purple-700 dark:text-purple-300">
                    {selectedProduct.quantity} units
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
