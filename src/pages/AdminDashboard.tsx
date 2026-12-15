import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BarChart3,
  Boxes,
  FolderTree,
  Menu,
  Package,
  Plus,
  Search,
  ShoppingBag,
  Tag,
  Truck,
  Users,
  X,
} from 'lucide-react';
import {
  CategoryId,
  Currency,
  CustomerProfile,
  Language,
  Order,
  OrderStatus,
  Product,
  PromoCode,
  WilayaZone,
} from '../types';
import { TRANSLATIONS } from '../data/translations';
import { REVENUE_SERIES } from '../data/demoStoreData';
import { ASSET_IMAGES } from '../data/products';
import { formatPrice } from '../utils/currency';
import { StudioProductArtwork } from '../components/ProductVisual';

interface AdminDashboardProps {
  lang: Language;
  currency: Currency;
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  orders: Order[];
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
  customers: CustomerProfile[];
  wilayas: WilayaZone[];
  setWilayas: React.Dispatch<React.SetStateAction<WilayaZone[]>>;
  promos: PromoCode[];
  setPromos: React.Dispatch<React.SetStateAction<PromoCode[]>>;
  onExitAdmin: () => void;
}

type AdminSection =
  | 'overview'
  | 'orders'
  | 'products'
  | 'categories'
  | 'inventory'
  | 'customers'
  | 'delivery'
  | 'promotions';

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  lang,
  currency,
  products,
  setProducts,
  orders,
  setOrders,
  customers,
  wilayas,
  setWilayas,
  promos,
  setPromos,
  onExitAdmin,
}) => {
  const t = TRANSLATIONS[lang];
  const [section, setSection] = useState<AdminSection>('overview');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [chartPeriod, setChartPeriod] = useState<'monthly' | 'weekly'>('monthly');
  const [hoveredBarIndex, setHoveredBarIndex] = useState<number | null>(null);
  const [orderSearch, setOrderSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState<'all' | OrderStatus>('all');
  const [productSearch, setProductSearch] = useState('');
  const [showAddProductModal, setShowAddProductModal] = useState(false);

  // Add Product Form State
  const [newNameFr, setNewNameFr] = useState('');
  const [newCategory, setNewCategory] = useState<CategoryId>('decoration');
  const [newPriceDzd, setNewPriceDzd] = useState('7500');
  const [newStock, setNewStock] = useState('15');

  const navLinks: { id: AdminSection; label: string; icon: React.ReactNode }[] = [
    { id: 'overview', label: t.adminOverview, icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'orders', label: t.adminOrders, icon: <ShoppingBag className="w-4 h-4" /> },
    { id: 'products', label: t.adminProducts, icon: <Package className="w-4 h-4" /> },
    { id: 'categories', label: t.adminCategories, icon: <FolderTree className="w-4 h-4" /> },
    { id: 'inventory', label: t.adminInventory, icon: <Boxes className="w-4 h-4" /> },
    { id: 'customers', label: t.adminCustomers, icon: <Users className="w-4 h-4" /> },
    { id: 'delivery', label: t.adminDelivery, icon: <Truck className="w-4 h-4" /> },
    { id: 'promotions', label: t.adminPromotions, icon: <Tag className="w-4 h-4" /> },
  ];

  const totalOrderRevenueDzd = useMemo(
    () => orders.reduce((acc, o) => acc + o.totalDzd, 0) + 1120000,
    [orders]
  );

  const avgOrderDzd = useMemo(() => {
    if (orders.length === 0) return 0;
    return Math.round(orders.reduce((acc, o) => acc + o.totalDzd, 0) / orders.length);
  }, [orders]);

  const chartData = REVENUE_SERIES[chartPeriod];
  const maxChartVal = Math.max(...chartData.map((d) => d.revenueDzd), 1);

  const filteredOrders = useMemo(() => {
    return orders.filter((o) => {
      const matchesStatus = orderStatusFilter === 'all' || o.status === orderStatusFilter;
      const q = orderSearch.trim().toLowerCase();
      const matchesQuery =
        !q ||
        o.id.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        o.wilaya.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [orders, orderStatusFilter, orderSearch]);

  const filteredProducts = useMemo(() => {
    const q = productSearch.trim().toLowerCase();
    return products.filter(
      (p) =>
        !q ||
        p.name[lang].toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }, [products, productSearch, lang]);

  const handleUpdateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
  };

  const handleRestock = (productId: string, delta: number) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, stock: Math.max(0, p.stock + delta) } : p))
    );
  };

  const handleTogglePromo = (code: string) => {
    setPromos((prev) => prev.map((p) => (p.code === code ? { ...p, active: !p.active } : p)));
  };

  const handleToggleWilaya = (code: string) => {
    setWilayas((prev) => prev.map((w) => (w.code === code ? { ...w, active: !w.active } : w)));
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNameFr.trim()) return;
    const created: Product = {
      id: `custom-${Date.now()}`,
      sku: `AHO-NEW-${Math.floor(100 + Math.random() * 899)}`,
      category: newCategory,
      name: { fr: newNameFr, en: newNameFr, ar: newNameFr },
      subtitle: {
        fr: 'Édition ajoutée depuis l’Admin',
        en: 'Added via Admin Console',
        ar: 'أُضيف عبر لوحة الإدارة',
      },
      description: {
        fr: 'Nouvelle référence de démonstration créée en direct dans le catalogue.',
        en: 'Demo catalog product created live during presentation.',
        ar: 'منتج تجريبي مضاف مباشرة من لوحة الإدارة.',
      },
      details: { fr: 'Finition atelier', en: 'Atelier finish', ar: 'تشطيب حرفي' },
      care: { fr: 'Entretien délicat', en: 'Gentle care', ar: 'عناية لطيفة' },
      dimensions: '20 cm × 15 cm',
      material: { fr: 'Céramique & laiton', en: 'Ceramic & Brass', ar: 'سيراميك ونحاس' },
      priceDzd: Math.max(500, Number(newPriceDzd) || 7500),
      stock: Math.max(0, Number(newStock) || 15),
      isNewArrival: true,
      artworkKey:
        newCategory === 'vaisselle'
          ? 'ribbed-plates'
          : newCategory === 'decoration'
          ? 'fluted-amphora'
          : 'amber-serum',
      lifestyleImage:
        newCategory === 'vaisselle'
          ? ASSET_IMAGES.vaisselleCollection
          : newCategory === 'decoration'
          ? ASSET_IMAGES.decorationCollection
          : ASSET_IMAGES.cosmetiqueCollection,
      atelierImage: ASSET_IMAGES.atelierStory,
    };
    setProducts((prev) => [created, ...prev]);
    setNewNameFr('');
    setShowAddProductModal(false);
  };

  const getStatusLabel = (s: OrderStatus) => {
    if (s === 'pending') return t.statusPending;
    if (s === 'confirmed') return t.statusConfirmed;
    if (s === 'shipped') return t.statusShipped;
    return t.statusDelivered;
  };

  const getStatusTextClass = (s: OrderStatus) => {
    if (s === 'delivered') return 'text-[#16A34A]';
    if (s === 'shipped') return 'text-[#2563EB]';
    if (s === 'confirmed') return 'text-[#9B7F50]';
    return 'text-[#D97706]';
  };

  return (
    <div className="min-h-screen bg-[#F8F6F1] text-[#252525] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 shrink-0 bg-[#252525] text-[#F8F6F1] flex-col justify-between border-e border-[#252525]/15">
        <div>
          <div className="px-6 h-[72px] flex flex-col justify-center border-b border-white/10">
            <span className="font-serif text-base tracking-[0.14em] font-semibold text-white">
              {t.brandName}
            </span>
            <span className="text-[10px] uppercase tracking-[0.16em] text-[#B79A68]">
              {t.adminTitle}
            </span>
          </div>

          <nav className="p-3 space-y-1">
            {navLinks.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSection(item.id)}
                className={`w-full flex items-center gap-3 px-4 h-11 text-xs font-medium tracking-wide transition-colors cursor-pointer ${
                  section === item.id
                    ? 'bg-[#B79A68] text-white'
                    : 'text-[#F8F6F1]/75 hover:bg-white/8 hover:text-white'
                }`}
              >
                {item.icon}
                <span className="truncate">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="p-4 border-t border-white/10">
          <button
            type="button"
            onClick={onExitAdmin}
            className="w-full h-11 px-4 border border-white/25 text-xs font-medium uppercase tracking-wider text-white hover:bg-white hover:text-[#252525] transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" />
            <span>{t.adminBackStore}</span>
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/50" onClick={() => setMobileNavOpen(false)} />
          <aside className="relative w-64 bg-[#252525] text-white h-full flex flex-col justify-between p-4">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
                <span className="font-serif text-sm tracking-[0.12em]">{t.adminTitle}</span>
                <button type="button" onClick={() => setMobileNavOpen(false)} className="p-1 cursor-pointer">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="space-y-1">
                {navLinks.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setSection(item.id);
                      setMobileNavOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 h-10 text-xs font-medium cursor-pointer ${
                      section === item.id ? 'bg-[#B79A68] text-white' : 'text-white/75'
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </button>
                ))}
              </nav>
            </div>
            <button
              type="button"
              onClick={onExitAdmin}
              className="h-10 border border-white/25 text-xs uppercase tracking-wider cursor-pointer"
            >
              {t.adminBackStore}
            </button>
          </aside>
        </div>
      )}

      {/* Main Content Viewport */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="h-[72px] bg-white border-b border-[#252525]/10 px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="lg:hidden w-10 h-10 flex items-center justify-center text-[#252525] cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-xs sm:text-sm truncate">
              <span className="text-[#252525]/50">{t.adminTitle}</span>
              <span className="text-[#252525]/30">/</span>
              <span className="font-semibold text-[#252525]">
                {navLinks.find((l) => l.id === section)?.label}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setShowAddProductModal(true)}
              className="h-10 px-4 bg-[#252525] text-white text-xs font-medium inline-flex items-center gap-1.5 hover:bg-[#B79A68] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t.adminAddProduct}</span>
            </button>
            <button
              type="button"
              onClick={onExitAdmin}
              className="lg:hidden h-10 px-3 border border-[#252525]/20 text-xs font-medium cursor-pointer"
            >
              {t.navShop}
            </button>
          </div>
        </header>

        {/* Admin Body */}
        <main className="flex-1 p-4 sm:p-8 max-w-[1280px] w-full mx-auto space-y-8">
          {/* SECTION 1: OVERVIEW */}
          {section === 'overview' && (
            <>
              {/* 4 KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                <div className="bg-white border border-[#252525]/10 p-6">
                  <div className="text-xs uppercase tracking-wider text-[#252525]/55">
                    {t.adminKpiRevenue}
                  </div>
                  <div className="mt-2 font-serif text-3xl font-semibold tabular-nums text-[#252525]">
                    {formatPrice(totalOrderRevenueDzd, currency, lang)}
                  </div>
                  <div className="mt-2 text-xs text-[#16A34A] tabular-nums">+18.4% vs mois dernier</div>
                </div>

                <div className="bg-white border border-[#252525]/10 p-6">
                  <div className="text-xs uppercase tracking-wider text-[#252525]/55">
                    {t.adminKpiOrders}
                  </div>
                  <div className="mt-2 font-serif text-3xl font-semibold tabular-nums text-[#252525]">
                    {92 + orders.length}
                  </div>
                  <div className="mt-2 text-xs text-[#9B7F50] tabular-nums">
                    {orders.filter((o) => o.status === 'pending').length} {t.statusPending.toLowerCase()}
                  </div>
                </div>

                <div className="bg-white border border-[#252525]/10 p-6">
                  <div className="text-xs uppercase tracking-wider text-[#252525]/55">
                    {t.adminKpiBasket}
                  </div>
                  <div className="mt-2 font-serif text-3xl font-semibold tabular-nums text-[#252525]">
                    {formatPrice(avgOrderDzd, currency, lang)}
                  </div>
                  <div className="mt-2 text-xs text-[#16A34A] tabular-nums">+6.2% panier</div>
                </div>

                <div className="bg-white border border-[#252525]/10 p-6">
                  <div className="text-xs uppercase tracking-wider text-[#252525]/55">
                    {t.adminKpiConversion}
                  </div>
                  <div className="mt-2 font-serif text-3xl font-semibold tabular-nums text-[#252525]">
                    3.84%
                  </div>
                  <div className="mt-2 text-xs text-[#252525]/55">Trafic boutique démo</div>
                </div>
              </div>

              {/* Revenue Chart + Category Breakdown */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-8 bg-white border border-[#252525]/10 p-6 space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h2 className="font-serif text-2xl font-medium text-[#252525]">
                        {t.adminRevenueChartTitle}
                      </h2>
                      <p className="text-xs text-[#252525]/55 mt-0.5 tabular-nums">
                        {hoveredBarIndex !== null
                          ? `${chartData[hoveredBarIndex].label}: ${formatPrice(
                              chartData[hoveredBarIndex].revenueDzd,
                              currency,
                              lang
                            )} · ${chartData[hoveredBarIndex].orders} cmd`
                          : 'Survolez une colonne pour le détail'}
                      </p>
                    </div>
                    <div className="flex border border-[#252525]/15 bg-[#F8F6F1] p-0.5">
                      <button
                        type="button"
                        onClick={() => setChartPeriod('monthly')}
                        className={`px-3 py-1.5 text-xs font-medium cursor-pointer ${
                          chartPeriod === 'monthly' ? 'bg-[#252525] text-white' : 'text-[#252525]/70'
                        }`}
                      >
                        6 Mois
                      </button>
                      <button
                        type="button"
                        onClick={() => setChartPeriod('weekly')}
                        className={`px-3 py-1.5 text-xs font-medium cursor-pointer ${
                          chartPeriod === 'weekly' ? 'bg-[#252525] text-white' : 'text-[#252525]/70'
                        }`}
                      >
                        7 Jours
                      </button>
                    </div>
                  </div>

                  {/* Clean Custom SVG Bar Chart */}
                  <div className="w-full h-64 flex items-end gap-3 sm:gap-5 pt-6 border-b border-[#252525]/12 pb-2">
                    {chartData.map((d, idx) => {
                      const heightPct = Math.round((d.revenueDzd / maxChartVal) * 100);
                      const isHovered = hoveredBarIndex === idx;
                      return (
                        <div
                          key={d.label}
                          onMouseEnter={() => setHoveredBarIndex(idx)}
                          onMouseLeave={() => setHoveredBarIndex(null)}
                          className="flex-1 h-full flex flex-col justify-end items-center gap-2 cursor-pointer group"
                        >
                          <span className="text-[10px] font-mono text-[#252525]/60 tabular-nums opacity-0 group-hover:opacity-100 transition-opacity">
                            {Math.round(d.revenueDzd / 1000)}k
                          </span>
                          <div
                            className={`w-full max-w-[48px] transition-all duration-300 ${
                              isHovered ? 'bg-[#B79A68]' : 'bg-[#252525]'
                            }`}
                            style={{ height: `${Math.max(10, heightPct)}%` }}
                          />
                        </div>
                      );
                    })}
                  </div>
                  <div className="flex justify-between gap-3 sm:gap-5 text-xs text-[#252525]/65">
                    {chartData.map((d) => (
                      <div key={d.label} className="flex-1 text-center font-medium">
                        {d.label}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Category Share */}
                <div className="lg:col-span-4 bg-white border border-[#252525]/10 p-6 flex flex-col justify-between space-y-6">
                  <div>
                    <h2 className="font-serif text-2xl font-medium text-[#252525] mb-1">
                      {t.adminCategories}
                    </h2>
                    <p className="text-xs text-[#252525]/55">Répartition du chiffre d’affaires</p>
                  </div>

                  <div className="space-y-5">
                    {[
                      { name: t.catVaisselleTitle, pct: 44, revenue: 519200 },
                      { name: t.catDecorationTitle, pct: 34, revenue: 401200 },
                      { name: t.catCosmetiqueTitle, pct: 22, revenue: 259600 },
                    ].map((c) => (
                      <div key={c.name} className="space-y-1.5">
                        <div className="flex justify-between text-xs font-medium">
                          <span>{c.name}</span>
                          <span className="tabular-nums text-[#252525]/70">
                            {c.pct}% · {formatPrice(c.revenue, currency, lang)}
                          </span>
                        </div>
                        <div className="w-full h-2 bg-[#EFE9DE]">
                          <div className="h-full bg-[#B79A68]" style={{ width: `${c.pct}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSection('orders')}
                    className="h-10 border border-[#252525]/20 text-xs font-medium uppercase tracking-wider hover:bg-[#252525] hover:text-white transition-colors cursor-pointer"
                  >
                    {t.adminOrders}
                  </button>
                </div>
              </div>

              {/* Recent Orders Preview */}
              <div className="bg-white border border-[#252525]/10 p-6">
                <h2 className="font-serif text-2xl font-medium text-[#252525] mb-4">
                  {t.adminOrders} récentes
                </h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-start text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-[#252525]/10 text-[11px] uppercase tracking-wider text-[#252525]/55">
                        <th className="py-3 pe-4 text-start font-medium">ID</th>
                        <th className="py-3 px-4 text-start font-medium">Client</th>
                        <th className="py-3 px-4 text-start font-medium">Wilaya</th>
                        <th className="py-3 px-4 text-start font-medium">Statut</th>
                        <th className="py-3 ps-4 text-end font-medium">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.slice(0, 5).map((o) => (
                        <tr key={o.id} className="border-b border-[#252525]/6 hover:bg-[#F8F6F1]/70">
                          <td className="py-3.5 pe-4 font-mono text-xs">{o.id}</td>
                          <td className="py-3.5 px-4 font-medium">{o.customerName}</td>
                          <td className="py-3.5 px-4 text-[#252525]/70">{o.wilaya}</td>
                          <td className={`py-3.5 px-4 text-xs font-medium ${getStatusTextClass(o.status)}`}>
                            {getStatusLabel(o.status)}
                          </td>
                          <td className="py-3.5 ps-4 text-end font-medium tabular-nums">
                            {formatPrice(o.totalDzd, currency, lang)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {/* SECTION 2: ORDERS */}
          {section === 'orders' && (
            <div className="bg-white border border-[#252525]/10 p-6 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {(['all', 'pending', 'confirmed', 'shipped', 'delivered'] as const).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setOrderStatusFilter(st)}
                      className={`h-9 px-3.5 text-xs font-medium border cursor-pointer ${
                        orderStatusFilter === st
                          ? 'bg-[#252525] text-white border-[#252525]'
                          : 'bg-[#F8F6F1] border-[#252525]/15 text-[#252525]/75'
                      }`}
                    >
                      {st === 'all' ? t.filterAll : getStatusLabel(st)}
                    </button>
                  ))}
                </div>
                <div className="relative w-full sm:w-64">
                  <Search className="w-4 h-4 text-[#252525]/45 absolute top-1/2 -translate-y-1/2 start-3" />
                  <input
                    type="text"
                    value={orderSearch}
                    onChange={(e) => setOrderSearch(e.target.value)}
                    placeholder="ID, client, wilaya..."
                    className="w-full h-10 ps-9 pe-3 text-xs bg-[#F8F6F1] border border-[#252525]/15 focus:outline-none"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-[#252525]/10 text-[11px] uppercase tracking-wider text-[#252525]/55">
                      <th className="py-3 pe-4 text-start font-medium">Référence</th>
                      <th className="py-3 px-4 text-start font-medium">Date</th>
                      <th className="py-3 px-4 text-start font-medium">Client</th>
                      <th className="py-3 px-4 text-start font-medium">Wilaya</th>
                      <th className="py-3 px-4 text-start font-medium">Paiement</th>
                      <th className="py-3 px-4 text-start font-medium">Statut</th>
                      <th className="py-3 ps-4 text-end font-medium">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredOrders.map((o) => (
                      <tr key={o.id} className="border-b border-[#252525]/6 hover:bg-[#F8F6F1]/70">
                        <td className="py-3.5 pe-4 font-mono text-xs">{o.id}</td>
                        <td className="py-3.5 px-4 text-xs tabular-nums text-[#252525]/65">{o.date}</td>
                        <td className="py-3.5 px-4">
                          <div className="font-medium">{o.customerName}</div>
                          <div className="text-xs text-[#252525]/55 tabular-nums">{o.phone}</div>
                        </td>
                        <td className="py-3.5 px-4 text-xs text-[#252525]/75">
                          {o.wilaya} · {o.commune}
                        </td>
                        <td className="py-3.5 px-4 text-xs uppercase font-mono">{o.paymentMethod}</td>
                        <td className="py-3.5 px-4">
                          <select
                            value={o.status}
                            onChange={(e) => handleUpdateOrderStatus(o.id, e.target.value as OrderStatus)}
                            className={`h-8 px-2 text-xs font-medium bg-[#F8F6F1] border border-[#252525]/15 cursor-pointer ${getStatusTextClass(
                              o.status
                            )}`}
                          >
                            <option value="pending">{t.statusPending}</option>
                            <option value="confirmed">{t.statusConfirmed}</option>
                            <option value="shipped">{t.statusShipped}</option>
                            <option value="delivered">{t.statusDelivered}</option>
                          </select>
                        </td>
                        <td className="py-3.5 ps-4 text-end font-semibold tabular-nums">
                          {formatPrice(o.totalDzd, currency, lang)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* SECTION 3: PRODUCTS */}
          {section === 'products' && (
            <div className="bg-white border border-[#252525]/10 p-6 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 text-[#252525]/45 absolute top-1/2 -translate-y-1/2 start-3" />
                  <input
                    type="text"
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    placeholder={t.searchPlaceholder}
                    className="w-full h-10 ps-9 pe-3 text-xs bg-[#F8F6F1] border border-[#252525]/15 focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setShowAddProductModal(true)}
                  className="h-10 px-5 bg-[#252525] text-white text-xs font-medium uppercase tracking-wider hover:bg-[#B79A68] transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>{t.adminAddProduct}</span>
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-[#252525]/10 text-[11px] uppercase tracking-wider text-[#252525]/55">
                      <th className="py-3 pe-4 text-start font-medium">Produit</th>
                      <th className="py-3 px-4 text-start font-medium">SKU</th>
                      <th className="py-3 px-4 text-start font-medium">Catégorie</th>
                      <th className="py-3 px-4 text-end font-medium">Prix</th>
                      <th className="py-3 px-4 text-end font-medium">Stock</th>
                      <th className="py-3 ps-4 text-end font-medium">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.map((p) => (
                      <tr key={p.id} className="border-b border-[#252525]/6 hover:bg-[#F8F6F1]/70">
                        <td className="py-3 pe-4">
                          <div className="flex items-center gap-3">
                            <div className="w-11 h-9 bg-[#EFE9DE] shrink-0 overflow-hidden">
                              <StudioProductArtwork artworkKey={p.artworkKey} className="w-full h-full object-cover" />
                            </div>
                            <span className="font-medium line-clamp-1">{p.name[lang]}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 font-mono text-xs text-[#252525]/65">{p.sku}</td>
                        <td className="py-3 px-4 text-xs uppercase tracking-wider">{p.category}</td>
                        <td className="py-3 px-4 text-end font-medium tabular-nums">
                          {formatPrice(p.priceDzd, currency, lang)}
                        </td>
                        <td className="py-3 px-4 text-end tabular-nums font-medium">{p.stock}</td>
                        <td className="py-3 ps-4 text-end">
                          <button
                            type="button"
                            onClick={() => handleRestock(p.id, 5)}
                            className="text-xs text-[#9B7F50] hover:underline cursor-pointer"
                          >
                            +5 stock
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* SECTION 4: CATEGORIES */}
          {section === 'categories' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {(['vaisselle', 'decoration', 'cosmetique'] as CategoryId[]).map((cid) => {
                const catItems = products.filter((p) => p.category === cid);
                const totalUnits = catItems.reduce((a, b) => a + b.stock, 0);
                const inventoryValue = catItems.reduce((a, b) => a + b.priceDzd * b.stock, 0);
                const title =
                  cid === 'vaisselle'
                    ? t.catVaisselleTitle
                    : cid === 'decoration'
                    ? t.catDecorationTitle
                    : t.catCosmetiqueTitle;
                return (
                  <div key={cid} className="bg-white border border-[#252525]/10 p-6 space-y-4">
                    <div className="text-xs uppercase tracking-[0.14em] text-[#9B7F50]">Actif</div>
                    <h3 className="font-serif text-2xl font-medium">{title}</h3>
                    <div className="space-y-2 pt-3 border-t border-[#252525]/8 text-sm">
                      <div className="flex justify-between">
                        <span className="text-[#252525]/60">Références</span>
                        <span className="font-medium tabular-nums">{catItems.length}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#252525]/60">Unités en stock</span>
                        <span className="font-medium tabular-nums">{totalUnits}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#252525]/60">Valeur stock</span>
                        <span className="font-medium tabular-nums">{formatPrice(inventoryValue, currency, lang)}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* SECTION 5: INVENTORY */}
          {section === 'inventory' && (
            <div className="bg-white border border-[#252525]/10 p-6 space-y-4">
              <h2 className="font-serif text-2xl font-medium">{t.adminInventory}</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-[#252525]/10 text-[11px] uppercase tracking-wider text-[#252525]/55">
                      <th className="py-3 pe-4 text-start font-medium">SKU</th>
                      <th className="py-3 px-4 text-start font-medium">Article</th>
                      <th className="py-3 px-4 text-start font-medium">Niveau</th>
                      <th className="py-3 px-4 text-end font-medium">Quantité</th>
                      <th className="py-3 ps-4 text-end font-medium">Réapprovisionnement</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((p) => {
                      const isLow = p.stock <= 12;
                      return (
                        <tr key={p.id} className="border-b border-[#252525]/6">
                          <td className="py-3 pe-4 font-mono text-xs">{p.sku}</td>
                          <td className="py-3 px-4 font-medium">{p.name[lang]}</td>
                          <td className={`py-3 px-4 text-xs font-medium ${isLow ? 'text-[#D97706]' : 'text-[#16A34A]'}`}>
                            {isLow ? 'Seuil bas' : 'Optimal'}
                          </td>
                          <td className="py-3 px-4 text-end font-semibold tabular-nums">{p.stock}</td>
                          <td className="py-3 ps-4 text-end">
                            <button
                              type="button"
                              onClick={() => handleRestock(p.id, 10)}
                              className="h-8 px-3 bg-[#EFE9DE] text-xs font-medium hover:bg-[#252525] hover:text-white transition-colors cursor-pointer"
                            >
                              +10 unités
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* SECTION 6: CUSTOMERS */}
          {section === 'customers' && (
            <div className="bg-white border border-[#252525]/10 p-6 space-y-4">
              <h2 className="font-serif text-2xl font-medium">{t.adminCustomers}</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-[#252525]/10 text-[11px] uppercase tracking-wider text-[#252525]/55">
                      <th className="py-3 pe-4 text-start font-medium">Client</th>
                      <th className="py-3 px-4 text-start font-medium">Wilaya</th>
                      <th className="py-3 px-4 text-start font-medium">Segment</th>
                      <th className="py-3 px-4 text-end font-medium">Commandes</th>
                      <th className="py-3 ps-4 text-end font-medium">Total dépensé</th>
                    </tr>
                  </thead>
                  <tbody>
                    {customers.map((c) => (
                      <tr key={c.id} className="border-b border-[#252525]/6">
                        <td className="py-3.5 pe-4">
                          <div className="font-medium">{c.name}</div>
                          <div className="text-xs text-[#252525]/55">{c.email}</div>
                        </td>
                        <td className="py-3.5 px-4 text-[#252525]/75">{c.wilaya}</td>
                        <td className="py-3.5 px-4 text-xs font-medium text-[#9B7F50]">{c.tier}</td>
                        <td className="py-3.5 px-4 text-end tabular-nums">{c.ordersCount}</td>
                        <td className="py-3.5 ps-4 text-end font-medium tabular-nums">
                          {formatPrice(c.totalSpentDzd, currency, lang)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* SECTION 7: DELIVERY MANAGEMENT */}
          {section === 'delivery' && (
            <div className="bg-white border border-[#252525]/10 p-6 space-y-4">
              <h2 className="font-serif text-2xl font-medium">{t.adminDelivery}</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-[#252525]/10 text-[11px] uppercase tracking-wider text-[#252525]/55">
                      <th className="py-3 pe-4 text-start font-medium">Wilaya</th>
                      <th className="py-3 px-4 text-start font-medium">Transporteur</th>
                      <th className="py-3 px-4 text-start font-medium">Délai</th>
                      <th className="py-3 px-4 text-end font-medium">Tarif</th>
                      <th className="py-3 ps-4 text-end font-medium">État</th>
                    </tr>
                  </thead>
                  <tbody>
                    {wilayas.map((w) => (
                      <tr key={w.code} className="border-b border-[#252525]/6">
                        <td className="py-3.5 pe-4 font-medium">{lang === 'ar' ? w.nameAr : w.nameFr}</td>
                        <td className="py-3.5 px-4 text-xs text-[#252525]/75">{w.courier}</td>
                        <td className="py-3.5 px-4 text-xs text-[#252525]/65">{w.estimatedDays}</td>
                        <td className="py-3.5 px-4 text-end tabular-nums font-medium">
                          {formatPrice(w.shippingDzd, currency, lang)}
                        </td>
                        <td className="py-3.5 ps-4 text-end">
                          <button
                            type="button"
                            onClick={() => handleToggleWilaya(w.code)}
                            className={`h-8 px-3 text-xs font-medium border cursor-pointer ${
                              w.active
                                ? 'bg-[#252525] text-white border-[#252525]'
                                : 'bg-[#F8F6F1] text-[#252525]/55 border-[#252525]/15'
                            }`}
                          >
                            {w.active ? 'Active' : 'Pause'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* SECTION 8: PROMOTIONS */}
          {section === 'promotions' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {promos.map((promo) => (
                <div key={promo.code} className="bg-white border border-[#252525]/10 p-6 flex flex-col justify-between gap-5">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-base font-semibold tracking-wider text-[#252525]">
                        {promo.code}
                      </span>
                      <span className="text-sm font-semibold text-[#9B7F50] tabular-nums">
                        -{promo.discountPercent}%
                      </span>
                    </div>
                    <p className="text-xs text-[#252525]/70">{promo.description[lang]}</p>
                  </div>

                  <div className="pt-4 border-t border-[#252525]/8 flex items-center justify-between text-xs">
                    <span className="text-[#252525]/55 tabular-nums">{promo.usageCount} utilisations</span>
                    <button
                      type="button"
                      onClick={() => handleTogglePromo(promo.code)}
                      className={`h-8 px-3.5 font-medium border cursor-pointer ${
                        promo.active
                          ? 'bg-[#252525] text-white border-[#252525]'
                          : 'bg-[#F8F6F1] text-[#252525]/60 border-[#252525]/15'
                      }`}
                    >
                      {promo.active ? 'Actif' : 'Inactif'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>

      {/* Add Product Demo Modal */}
      {showAddProductModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/50" onClick={() => setShowAddProductModal(false)} />
          <form
            onSubmit={handleCreateProduct}
            className="relative z-10 w-full max-w-md bg-white border border-[#252525]/15 p-6 sm:p-8 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#252525]/10">
              <h3 className="font-serif text-2xl font-medium">{t.adminAddProduct}</h3>
              <button
                type="button"
                onClick={() => setShowAddProductModal(false)}
                className="p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#252525]/65 mb-1.5">
                Nom du produit
              </label>
              <input
                type="text"
                required
                value={newNameFr}
                onChange={(e) => setNewNameFr(e.target.value)}
                placeholder="Ex: Bol Sculpté en Travertin"
                className="w-full h-10 px-3 bg-[#F8F6F1] border border-[#252525]/15 text-sm focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#252525]/65 mb-1.5">
                Catégorie
              </label>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as CategoryId)}
                className="w-full h-10 px-3 bg-[#F8F6F1] border border-[#252525]/15 text-sm"
              >
                <option value="vaisselle">{t.catVaisselleTitle}</option>
                <option value="decoration">{t.catDecorationTitle}</option>
                <option value="cosmetique">{t.catCosmetiqueTitle}</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#252525]/65 mb-1.5">
                  Prix (DZD)
                </label>
                <input
                  type="number"
                  required
                  value={newPriceDzd}
                  onChange={(e) => setNewPriceDzd(e.target.value)}
                  className="w-full h-10 px-3 bg-[#F8F6F1] border border-[#252525]/15 text-sm tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#252525]/65 mb-1.5">
                  Stock initial
                </label>
                <input
                  type="number"
                  required
                  value={newStock}
                  onChange={(e) => setNewStock(e.target.value)}
                  className="w-full h-10 px-3 bg-[#F8F6F1] border border-[#252525]/15 text-sm tabular-nums"
                />
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAddProductModal(false)}
                className="h-10 px-4 border border-[#252525]/20 text-xs font-medium cursor-pointer"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="h-10 px-5 bg-[#252525] text-white text-xs font-medium uppercase tracking-wider hover:bg-[#B79A68] cursor-pointer"
              >
                Enregistrer
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
