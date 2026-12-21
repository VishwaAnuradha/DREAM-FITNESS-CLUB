import { useState, useEffect, useCallback } from 'react';
import { Menu, RefreshCw } from 'lucide-react';
import AdminSidebar from '../components/admin/AdminSidebar';
import DashboardOverview from '../components/admin/DashboardOverview';
import ProductsManager from '../components/admin/ProductsManager';
import ProductForm from '../components/admin/ProductForm';
import CategoriesManager from '../components/admin/CategoriesManager';
import ConfirmDialog from '../components/admin/ConfirmDialog';
import { dashboardApi, productApi, categoryApi } from '../services/api';

const TAB_TITLES = {
  overview: 'Dashboard Overview',
  products: 'Product Management',
  'add-product': 'Product Editor',
  categories: 'Category Management',
};

export default function AdminDashboard({ user, onBackToSite, onLogout, onShowToast }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Data state
  const [stats, setStats] = useState(null);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loadingStats, setLoadingStats] = useState(true);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Product filters
  const [filters, setFilters] = useState({
    search: '',
    category: 'all',
    status: 'all',
    sort: 'newest',
  });

  // Edit & Delete states
  const [editingProduct, setEditingProduct] = useState(null);
  const [confirmState, setConfirmState] = useState({
    isOpen: false,
    type: null, // 'product' | 'category'
    item: null,
  });

  const fetchStats = useCallback(async () => {
    setLoadingStats(true);
    try {
      const data = await dashboardApi.getStats();
      setStats(data);
    } catch (err) {
      onShowToast(err.message || 'Failed to load dashboard statistics');
    } finally {
      setLoadingStats(false);
    }
  }, [onShowToast]);

  const fetchCategories = useCallback(async () => {
    setLoadingCategories(true);
    try {
      const data = await categoryApi.getAll();
      setCategories(data);
    } catch (err) {
      onShowToast(err.message || 'Failed to load categories');
    } finally {
      setLoadingCategories(false);
    }
  }, [onShowToast]);

  const fetchProducts = useCallback(async () => {
    setLoadingProducts(true);
    try {
      const data = await productApi.getAll(filters);
      setProducts(data);
    } catch (err) {
      onShowToast(err.message || 'Failed to load products');
    } finally {
      setLoadingProducts(false);
    }
  }, [filters, onShowToast]);

  useEffect(() => {
    fetchStats();
    fetchCategories();
  }, [fetchStats, fetchCategories]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const refreshAll = () => {
    fetchStats();
    fetchCategories();
    fetchProducts();
  };

  const handleSelectTab = (tab) => {
    if (tab === 'add-product') {
      setEditingProduct(null);
    }
    setActiveTab(tab);
  };

  const handleProductSubmit = async (formData) => {
    setIsSubmitting(true);
    try {
      if (editingProduct) {
        await productApi.update(editingProduct._id, formData);
        onShowToast('Product updated successfully!');
      } else {
        await productApi.create(formData);
        onShowToast('Product added successfully!');
      }
      setEditingProduct(null);
      setActiveTab('products');
      refreshAll();
    } catch (err) {
      onShowToast(err.message || 'Failed to save product');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCreateCategory = async (payload) => {
    setIsSubmitting(true);
    try {
      await categoryApi.create(payload);
      onShowToast(`Category "${payload.name}" created!`);
      refreshAll();
      return true;
    } catch (err) {
      onShowToast(err.message || 'Failed to create category');
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdateCategory = async (id, payload) => {
    setIsSubmitting(true);
    try {
      await categoryApi.update(id, payload);
      onShowToast(`Category "${payload.name}" updated!`);
      refreshAll();
      return true;
    } catch (err) {
      onShowToast(err.message || 'Failed to update category');
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!confirmState.item) return;
    setIsSubmitting(true);
    try {
      if (confirmState.type === 'product') {
        await productApi.remove(confirmState.item._id);
        onShowToast(`Deleted "${confirmState.item.name}"`);
      } else if (confirmState.type === 'category') {
        await categoryApi.remove(confirmState.item._id);
        onShowToast(`Deleted category "${confirmState.item.name}"`);
      }
      setConfirmState({ isOpen: false, type: null, item: null });
      refreshAll();
    } catch (err) {
      onShowToast(err.message || 'Delete operation failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#07040c] text-gray-100 flex">
      <AdminSidebar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
        onBackToSite={onBackToSite}
        onLogout={onLogout}
      />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-[#0b0612]/90 backdrop-blur-xl border-b border-purple-500/20 px-4 sm:px-8 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden w-9 h-9 rounded-xl bg-purple-950/70 border border-purple-500/30 flex items-center justify-center text-purple-300"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="font-display text-xl sm:text-2xl font-black text-white tracking-tight">
                {TAB_TITLES[activeTab] || 'Admin Dashboard'}
              </h1>
              <p className="text-xs text-gray-400">
                Signed in as <span className="text-purple-300 font-semibold">{user?.email}</span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={refreshAll}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-purple-950/70 hover:bg-purple-800/50 border border-purple-500/30 text-xs font-semibold text-purple-200 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Refresh</span>
          </button>
        </header>

        {/* Main Workspace */}
        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto">
          {activeTab === 'overview' && (
            <DashboardOverview
              stats={stats}
              loading={loadingStats}
              onNavigate={handleSelectTab}
            />
          )}

          {activeTab === 'products' && (
            <ProductsManager
              products={products}
              categories={categories}
              loading={loadingProducts}
              filters={filters}
              onFilterChange={setFilters}
              onAddClick={() => {
                setEditingProduct(null);
                setActiveTab('add-product');
              }}
              onEditClick={(product) => {
                setEditingProduct(product);
                setActiveTab('add-product');
              }}
              onDeleteClick={(product) =>
                setConfirmState({ isOpen: true, type: 'product', item: product })
              }
            />
          )}

          {activeTab === 'add-product' && (
            <ProductForm
              categories={categories}
              editingProduct={editingProduct}
              isSubmitting={isSubmitting}
              onSubmit={handleProductSubmit}
              onCancel={() => {
                setEditingProduct(null);
                setActiveTab('products');
              }}
            />
          )}

          {activeTab === 'categories' && (
            <CategoriesManager
              categories={categories}
              loading={loadingCategories}
              isSubmitting={isSubmitting}
              onCreateCategory={handleCreateCategory}
              onUpdateCategory={handleUpdateCategory}
              onDeleteClick={(cat) =>
                setConfirmState({ isOpen: true, type: 'category', item: cat })
              }
            />
          )}
        </main>
      </div>

      <ConfirmDialog
        isOpen={confirmState.isOpen}
        title={
          confirmState.type === 'category' ? 'Delete Category' : 'Delete Product'
        }
        message={
          confirmState.type === 'category'
            ? `Are you sure you want to delete category "${confirmState.item?.name}"?`
            : `Are you sure you want to permanently delete "${confirmState.item?.name}"?`
        }
        isLoading={isSubmitting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setConfirmState({ isOpen: false, type: null, item: null })}
      />
    </div>
  );
}
