import {
  LayoutDashboard,
  Package,
  PlusCircle,
  Tags,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  Dumbbell,
  Globe,
  X,
} from 'lucide-react';

const MENU_ITEMS = [
  { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'products', label: 'Products', icon: Package },
  { id: 'add-product', label: 'Add Product', icon: PlusCircle },
  { id: 'categories', label: 'Categories', icon: Tags },
];

export default function AdminSidebar({
  activeTab,
  onSelectTab,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  onBackToSite,
  onLogout,
}) {
  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#0b0612] border-r border-purple-500/25 text-gray-100">
      {/* Brand Header */}
      <div className="flex items-center justify-between px-4 py-5 border-b border-purple-500/20">
        <div className="flex items-center gap-2.5 overflow-hidden">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-500 to-fuchsia-600 flex items-center justify-center text-white shrink-0 shadow-[0_0_15px_rgba(168,85,247,0.6)]">
            <Dumbbell className="w-5 h-5" />
          </div>
          {!collapsed && (
            <div className="leading-tight truncate">
              <div className="font-display text-sm font-black tracking-widest text-white">
                DREAM <span className="text-purple-400">FITNESS</span>
              </div>
              <div className="text-[10px] uppercase tracking-widest text-gray-400">
                Admin Panel
              </div>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onToggleCollapse}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className="hidden lg:flex w-8 h-8 rounded-lg bg-purple-950/60 hover:bg-purple-800/50 border border-purple-500/30 items-center justify-center text-purple-300 transition-colors"
        >
          {collapsed ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
        </button>

        <button
          type="button"
          onClick={onCloseMobile}
          className="lg:hidden w-8 h-8 rounded-lg bg-purple-950/60 border border-purple-500/30 flex items-center justify-center text-gray-300"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 px-3 py-5 space-y-1.5 overflow-y-auto">
        {MENU_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelectTab(item.id);
                onCloseMobile();
              }}
              title={collapsed ? item.label : undefined}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-semibold transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-purple-600/90 to-fuchsia-600/80 text-white shadow-[0_0_20px_rgba(168,85,247,0.4)]'
                  : 'text-gray-300 hover:bg-purple-950/60 hover:text-white'
              } ${collapsed ? 'justify-center' : ''}`}
            >
              <Icon className="w-5 h-5 shrink-0" />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </button>
          );
        })}
      </nav>

      {/* Bottom Actions */}
      <div className="p-3 border-t border-purple-500/20 space-y-2">
        <button
          type="button"
          onClick={onBackToSite}
          title={collapsed ? 'View Website' : undefined}
          className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-purple-300 hover:bg-purple-950/60 hover:text-white border border-purple-500/20 transition-all ${
            collapsed ? 'justify-center' : ''
          }`}
        >
          <Globe className="w-4 h-4 shrink-0" />
          {!collapsed && <span>View Website</span>}
        </button>

        <button
          type="button"
          onClick={onLogout}
          title={collapsed ? 'Logout' : undefined}
          className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-rose-300 hover:bg-rose-500/20 border border-rose-500/30 transition-all ${
            collapsed ? 'justify-center' : ''
          }`}
        >
          <LogOut className="w-4 h-4 shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:block shrink-0 transition-all duration-300 ${
          collapsed ? 'w-20' : 'w-64'
        }`}
      >
        <div className="sticky top-0 h-screen">{sidebarContent}</div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            onClick={onCloseMobile}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />
          <div className="relative z-10 w-64 h-full">{sidebarContent}</div>
        </div>
      )}
    </>
  );
}
