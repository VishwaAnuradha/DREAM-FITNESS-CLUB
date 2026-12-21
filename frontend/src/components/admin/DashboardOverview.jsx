import { Package, CheckCircle2, AlertCircle, Tags, Clock, TrendingUp, PlusCircle } from 'lucide-react';

export default function DashboardOverview({ stats, loading, onNavigate }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="h-32 rounded-2xl bg-[#130920] border border-purple-500/20 animate-pulse p-6"
          />
        ))}
      </div>
    );
  }

  const total = stats?.totalProducts || 0;
  const available = stats?.availableProducts || 0;
  const outOfStock = stats?.outOfStockProducts || 0;
  const categories = stats?.totalCategories || 0;
  const availablePct = total > 0 ? Math.round((available / total) * 100) : 0;

  const cards = [
    {
      label: 'Total Products',
      value: total,
      icon: Package,
      accent: 'from-purple-600/25 to-violet-900/20 border-purple-500/35 text-purple-300',
    },
    {
      label: 'Available Products',
      value: available,
      icon: CheckCircle2,
      accent: 'from-emerald-600/20 to-emerald-950/20 border-emerald-500/35 text-emerald-300',
    },
    {
      label: 'Out of Stock Products',
      value: outOfStock,
      icon: AlertCircle,
      accent: 'from-rose-600/20 to-rose-950/20 border-rose-500/35 text-rose-300',
    },
    {
      label: 'Total Categories',
      value: categories,
      icon: Tags,
      accent: 'from-fuchsia-600/25 to-purple-950/20 border-fuchsia-500/35 text-fuchsia-300',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className={`rounded-2xl bg-gradient-to-br ${card.accent} border p-6 transition-all hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(168,85,247,0.18)]`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-300">
                  {card.label}
                </span>
                <div className="w-10 h-10 rounded-xl bg-black/40 border border-white/10 flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <div className="font-display text-4xl font-black text-white mt-4">
                {card.value}
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Products + Stock Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recent Products */}
        <div className="lg:col-span-7 rounded-2xl bg-[#12081f] border border-purple-500/25 p-6">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2.5">
              <Clock className="w-5 h-5 text-purple-400" />
              <h3 className="font-display text-lg font-bold text-white">Recent Products</h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="text-xs font-semibold text-purple-300 hover:text-white transition-colors"
            >
              View All →
            </button>
          </div>

          {!stats?.recentProducts?.length ? (
            <div className="py-10 text-center">
              <p className="text-sm text-gray-400 mb-4">No products added yet.</p>
              <button
                type="button"
                onClick={() => onNavigate('add-product')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold uppercase tracking-wider"
              >
                <PlusCircle className="w-4 h-4" />
                Add First Product
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {stats.recentProducts.map((product) => (
                <div
                  key={product._id}
                  className="flex items-center justify-between gap-4 p-3 rounded-xl bg-[#0b0514] border border-purple-500/15 hover:border-purple-500/40 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-11 h-11 rounded-lg object-cover border border-purple-500/25 shrink-0"
                      />
                    ) : (
                      <div className="w-11 h-11 rounded-lg bg-purple-950/80 border border-purple-500/25 flex items-center justify-center text-purple-300 shrink-0">
                        <Package className="w-5 h-5" />
                      </div>
                    )}
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-white truncate">{product.name}</div>
                      <div className="text-xs text-gray-400 truncate">
                        {product.category?.name || 'Uncategorized'} • Qty: {product.quantity}
                      </div>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="text-sm font-bold text-white">
                      ${Number(product.price).toFixed(2)}
                    </div>
                    <span
                      className={`inline-block mt-1 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                        product.status === 'Available'
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : 'bg-rose-500/20 text-rose-300'
                      }`}
                    >
                      {product.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Stock Overview */}
        <div className="lg:col-span-5 rounded-2xl bg-[#12081f] border border-purple-500/25 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <TrendingUp className="w-5 h-5 text-fuchsia-400" />
              <h3 className="font-display text-lg font-bold text-white">Stock Overview</h3>
            </div>

            <div className="p-4 rounded-xl bg-[#0b0514] border border-purple-500/15 mb-5">
              <div className="flex items-center justify-between text-xs font-semibold mb-2">
                <span className="text-gray-300">Inventory Availability</span>
                <span className="text-purple-300 font-mono">{availablePct}% Available</span>
              </div>
              <div className="w-full h-3 rounded-full bg-gray-800 overflow-hidden flex">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-purple-500 transition-all duration-500"
                  style={{ width: `${availablePct}%` }}
                />
              </div>
              <div className="flex justify-between text-[11px] text-gray-400 mt-2">
                <span>In Stock: {available}</span>
                <span>Out of Stock: {outOfStock}</span>
              </div>
            </div>

            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">
              Low / Out-of-Stock Alerts (Qty &le; 5)
            </h4>

            {!stats?.lowStockProducts?.length ? (
              <p className="text-xs text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 rounded-xl p-3">
                All products have healthy stock levels.
              </p>
            ) : (
              <div className="space-y-2">
                {stats.lowStockProducts.map((item) => (
                  <div
                    key={item._id}
                    className="flex items-center justify-between text-xs p-2.5 rounded-xl bg-[#0b0514] border border-purple-500/15"
                  >
                    <span className="text-gray-200 font-medium truncate pr-2">{item.name}</span>
                    <span
                      className={`font-mono font-bold px-2 py-0.5 rounded-full shrink-0 ${
                        item.quantity === 0
                          ? 'bg-rose-500/20 text-rose-300'
                          : 'bg-amber-500/20 text-amber-300'
                      }`}
                    >
                      {item.quantity === 0 ? 'Out of Stock' : `${item.quantity} left`}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
