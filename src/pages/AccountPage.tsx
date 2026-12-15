import React, { useState } from 'react';
import { Heart, LogOut, MapPin, Package, User } from 'lucide-react';
import { Currency, Language, Order, Product } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { formatPrice } from '../utils/currency';
import { StudioProductArtwork } from '../components/ProductVisual';

interface AccountPageProps {
  lang: Language;
  currency: Currency;
  orders: Order[];
  products: Product[];
  wishlist: string[];
  onToggleWishlist: (id: string) => void;
  onAddToCart: (product: Product, qty?: number) => void;
  onSelectProduct: (product: Product) => void;
}

export const AccountPage: React.FC<AccountPageProps> = ({
  lang,
  currency,
  orders,
  products,
  wishlist,
  onToggleWishlist,
  onAddToCart,
  onSelectProduct,
}) => {
  const t = TRANSLATIONS[lang];
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [activeTab, setActiveTab] = useState<'orders' | 'wishlist' | 'addresses'>('orders');

  const [emailInput, setEmailInput] = useState('meriem.benali@example.dz');
  const [passwordInput, setPasswordInput] = useState('••••••••');
  const [nameInput, setNameInput] = useState('Meriem Benali');

  const wishlistedProducts = products.filter((p) => wishlist.includes(p.id));

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setUser({
      name: mode === 'register' ? nameInput : nameInput || 'Meriem Benali',
      email: emailInput,
    });
  };

  if (!user) {
    return (
      <div className="max-w-lg mx-auto px-4 sm:px-8 py-16 lg:py-24">
        <div className="bg-white border border-[#252525]/12 p-8 sm:p-10 space-y-6">
          <div className="text-center space-y-2">
            <p className="text-xs uppercase tracking-[0.18em] text-[#9B7F50]">ACTION HOME OUTLET</p>
            <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[#252525]">
              {t.accountTitle}
            </h1>
          </div>

          {/* Auth Mode Tabs */}
          <div className="grid grid-cols-2 border-b border-[#252525]/10">
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`pb-3 text-xs font-medium uppercase tracking-wider border-b-2 transition-colors cursor-pointer ${
                mode === 'login' ? 'border-[#252525] text-[#252525]' : 'border-transparent text-[#252525]/50'
              }`}
            >
              {t.accountSignIn}
            </button>
            <button
              type="button"
              onClick={() => setMode('register')}
              className={`pb-3 text-xs font-medium uppercase tracking-wider border-b-2 transition-colors cursor-pointer ${
                mode === 'register' ? 'border-[#252525] text-[#252525]' : 'border-transparent text-[#252525]/50'
              }`}
            >
              {t.accountRegister}
            </button>
          </div>

          <form onSubmit={handleAuth} className="space-y-4">
            {mode === 'register' && (
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#252525]/65 mb-2">
                  {t.checkoutFullName}
                </label>
                <input
                  type="text"
                  required
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  className="w-full h-11 px-3.5 bg-[#F8F6F1] border border-[#252525]/15 text-sm focus:border-[#B79A68] focus:outline-none"
                />
              </div>
            )}

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#252525]/65 mb-2">
                {t.checkoutEmail}
              </label>
              <input
                type="email"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                className="w-full h-11 px-3.5 bg-[#F8F6F1] border border-[#252525]/15 text-sm focus:border-[#B79A68] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#252525]/65 mb-2">
                {t.accountPassword}
              </label>
              <input
                type="password"
                required
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="w-full h-11 px-3.5 bg-[#F8F6F1] border border-[#252525]/15 text-sm focus:border-[#B79A68] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full h-12 bg-[#252525] text-white text-xs font-medium uppercase tracking-[0.12em] hover:bg-[#B79A68] transition-colors cursor-pointer"
            >
              {mode === 'login' ? t.accountSignIn : t.accountRegister}
            </button>
          </form>

          <div className="pt-4 border-t border-[#252525]/10">
            <button
              type="button"
              onClick={() => setUser({ name: 'Meriem Benali', email: 'meriem.benali@example.dz' })}
              className="w-full h-10 bg-[#EFE9DE] text-[#252525] text-xs font-medium hover:bg-[#B79A68] hover:text-white transition-colors cursor-pointer"
            >
              {t.accountDemoQuick}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-12 lg:py-16">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 mb-8 border-b border-[#252525]/10">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-[#252525] text-[#B79A68] flex items-center justify-center">
            <User className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.14em] text-[#9B7F50]">{t.accountWelcome}</p>
            <h1 className="font-serif text-3xl font-medium text-[#252525]">{user.name}</h1>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setUser(null)}
          className="inline-flex items-center gap-2 px-4 h-10 border border-[#252525]/20 text-xs font-medium hover:border-[#252525] self-start sm:self-auto cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>{t.accountLogout}</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-8">
        <button
          type="button"
          onClick={() => setActiveTab('orders')}
          className={`h-10 px-5 text-xs font-medium uppercase tracking-wider border inline-flex items-center gap-2 cursor-pointer ${
            activeTab === 'orders' ? 'bg-[#252525] text-white border-[#252525]' : 'bg-white border-[#252525]/15'
          }`}
        >
          <Package className="w-3.5 h-3.5" />
          <span>{t.accountOrdersTab} ({orders.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('wishlist')}
          className={`h-10 px-5 text-xs font-medium uppercase tracking-wider border inline-flex items-center gap-2 cursor-pointer ${
            activeTab === 'wishlist' ? 'bg-[#252525] text-white border-[#252525]' : 'bg-white border-[#252525]/15'
          }`}
        >
          <Heart className="w-3.5 h-3.5" />
          <span>{t.accountWishlistTab} ({wishlistedProducts.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('addresses')}
          className={`h-10 px-5 text-xs font-medium uppercase tracking-wider border inline-flex items-center gap-2 cursor-pointer ${
            activeTab === 'addresses' ? 'bg-[#252525] text-white border-[#252525]' : 'bg-white border-[#252525]/15'
          }`}
        >
          <MapPin className="w-3.5 h-3.5" />
          <span>{t.accountAddressesTab}</span>
        </button>
      </div>

      {activeTab === 'orders' && (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="bg-white border border-[#252525]/10 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-3 text-xs text-[#252525]/60">
                  <span className="font-mono font-medium text-[#252525]">{order.id}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{order.date}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#9B7F50] font-medium">
                    {order.status === 'delivered'
                      ? t.statusDelivered
                      : order.status === 'shipped'
                      ? t.statusShipped
                      : order.status === 'confirmed'
                      ? t.statusConfirmed
                      : t.statusPending}
                  </span>
                </div>
                <p className="text-sm text-[#252525]">
                  {order.items.map((i) => `${i.name} (×${i.quantity})`).join(', ')}
                </p>
              </div>
              <div className="text-base font-semibold tabular-nums">
                {formatPrice(order.totalDzd, currency, lang)}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'wishlist' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlistedProducts.map((product) => (
            <div key={product.id} className="bg-white border border-[#252525]/10 p-4 flex flex-col gap-3">
              <div
                onClick={() => onSelectProduct(product)}
                className="aspect-[4/3] bg-[#EFE9DE] overflow-hidden cursor-pointer"
              >
                <StudioProductArtwork artworkKey={product.artworkKey} className="w-full h-full object-cover" />
              </div>
              <h3 className="font-serif text-lg font-medium">{product.name[lang]}</h3>
              <p className="text-sm font-semibold tabular-nums">{formatPrice(product.priceDzd, currency, lang)}</p>
              <div className="flex gap-2 mt-auto pt-2">
                <button
                  type="button"
                  onClick={() => onAddToCart(product, 1)}
                  className="flex-1 h-10 bg-[#252525] text-white text-xs uppercase tracking-wider hover:bg-[#B79A68] cursor-pointer"
                >
                  {t.addToCart}
                </button>
                <button
                  type="button"
                  onClick={() => onToggleWishlist(product.id)}
                  className="px-3 h-10 border border-[#252525]/15 text-xs text-[#252525]/70 hover:text-red-700 cursor-pointer"
                >
                  ×
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'addresses' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-[#252525]/10 p-6 space-y-2">
            <div className="text-xs uppercase tracking-wider text-[#9B7F50]">Adresse Principale</div>
            <p className="font-semibold text-base">{user.name}</p>
            <p className="text-sm text-[#252525]/75">14 Rue Yahia Mazouni, Hydra</p>
            <p className="text-sm text-[#252525]/75">16 - Alger · Algérie</p>
            <p className="text-xs text-[#252525]/55 pt-2 tabular-nums">0554 82 19 30</p>
          </div>
        </div>
      )}
    </div>
  );
};
