import { Search, PlusCircle, Pencil, Trash2, Package } from 'lucide-react';

export default function ProductsManager({
  products,
  categories,
  loading,
  filters,
  onFilterChange,
  onAddClick,
  onEditClick,
  onDeleteClick,
}) {
  return (
    <div className="space-y-6">
      {/* Search, Filter & Sort Toolbar */}
      <div className="rounded-2xl bg-[#12081f] border border-purple-500/25 p-4 sm:p-5">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          {/* Search by name */}
          <div className="md:col-span-4 relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={filters.search}
              onChange={(e) => onFilterChange({ ...filters, search: e.target.value })}
              placeholder="Search products by name..."
              className="w-full bg-[#0b0514] border border-purple-500/30 focus:border-purple-400 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none"
            />
          </div>

          {/* Filter by category */}
          <div className="md:col-span-3">
            <select
              value={filters.category}
              onChange={(e) => onFilterChange({ ...filters, category: e.target.value })}
              className="w-full bg-[#0b0514] border border-purple-500/30 focus:border-purple-400 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none"
            >
              <option value="all">All Categories</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* Filter by availability */}
          <div className="md:col-span-2">
            <select
              value={filters.status}
              onChange={(e) => onFilterChange({ ...filters, status: e.target.value })}
              className="w-full bg-[#0b0514] border border-purple-500/30 focus:border-purple-400 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none"
            >
              <option value="all">All Status</option>
              <option value="Available">Available</option>
              <option value="Out of Stock">Out of Stock</option>
            </select>
          </div>

          {/* Sort */}
          <div className="md:col-span-3 flex items-center gap-2">
            <select
              value={filters.sort}
              onChange={(e) => onFilterChange({ ...filters, sort: e.target.value })}
              className="w-full bg-[#0b0514] border border-purple-500/30 focus:border-purple-400 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none"
            >
              <option value="newest">Newest First</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>

            <button
              type="button"
              onClick={onAddClick}
              title="Add Product"
              className="shrink-0 px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-neon-purple"
            >
              <PlusCircle className="w-4 h-4" />
              <span className="hidden sm:inline">Add</span>
            </button>
          </div>
        </div>
      </div>

      {/* Table / Empty / Loading States */}
      <div className="rounded-2xl bg-[#12081f] border border-purple-500/25 overflow-hidden">
        {loading ? (
          <div className="p-10 text-center text-sm text-gray-400">
            Loading products...
          </div>
        ) : products.length === 0 ? (
          <div className="p-12 text-center">
            <Package className="w-10 h-10 text-purple-400 mx-auto mb-3 opacity-80" />
            <h3 className="font-display text-lg font-bold text-white">No Products Found</h3>
            <p className="text-xs text-gray-400 mt-1 mb-5">
              Try adjusting your search/filters or add a new gym product.
            </p>
            <button
              type="button"
              onClick={onAddClick}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold uppercase tracking-wider"
            >
              <PlusCircle className="w-4 h-4" />
              Add Product
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-purple-500/20 bg-[#0b0514] text-[11px] font-bold uppercase tracking-wider text-gray-400">
                  <th className="py-3.5 px-5">Product</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Price</th>
                  <th className="py-3.5 px-4">Quantity</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-purple-500/15 text-sm">
                {products.map((product) => (
                  <tr
                    key={product._id}
                    className="hover:bg-purple-950/30 transition-colors"
                  >
                    <td className="py-3.5 px-5">
                      <div className="flex items-center gap-3">
                        {product.image ? (
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-11 h-11 rounded-xl object-cover border border-purple-500/30 shrink-0"
                          />
                        ) : (
                          <div className="w-11 h-11 rounded-xl bg-purple-950/70 border border-purple-500/30 flex items-center justify-center text-purple-300 shrink-0">
                            <Package className="w-5 h-5" />
                          </div>
                        )}
                        <div className="min-w-0 max-w-xs">
                          <div className="font-bold text-white truncate">{product.name}</div>
                          <div className="text-xs text-gray-400 truncate">{product.description}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-purple-950/70 text-purple-300 border border-purple-500/30">
                        {product.category?.name || 'Uncategorized'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-mono font-bold text-white">
                      ${Number(product.price).toFixed(2)}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-gray-200">
                      {product.quantity}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase px-2.5 py-1 rounded-full ${
                          product.status === 'Available'
                            ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                            : 'bg-rose-500/15 text-rose-300 border border-rose-500/30'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            product.status === 'Available' ? 'bg-emerald-400' : 'bg-rose-400'
                          }`}
                        />
                        {product.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onEditClick(product)}
                          title="Edit Product"
                          className="p-2 rounded-lg bg-purple-950/70 hover:bg-purple-600 text-purple-300 hover:text-white border border-purple-500/30 transition-colors"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteClick(product)}
                          title="Delete Product"
                          className="p-2 rounded-lg bg-rose-500/10 hover:bg-rose-600 text-rose-300 hover:text-white border border-rose-500/30 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
