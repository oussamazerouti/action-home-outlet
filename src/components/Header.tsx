import React, { useState } from 'react';
import { Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { CategoryId, Currency, Language, PageRoute } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface HeaderProps {
  lang: Language;
  setLang: (lang: Language) => void;
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  currentRoute: PageRoute;
  activeCategory: CategoryId | null;
  cartCount: number;
  wishlistCount: number;
  onNavigate: (route: PageRoute, category?: CategoryId) => void;
  onOpenSearch: () => void;
  onOpenCart: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  setLang,
  currency,
  setCurrency,
  currentRoute,
  activeCategory,
  cartCount,
  onNavigate,
  onOpenSearch,
  onOpenCart,
}) => {
  const t = TRANSLATIONS[lang];
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { label: string; route: PageRoute; category?: CategoryId }[] = [
    { label: t.navHome, route: 'home' },
    { label: t.navShop, route: 'shop' },
    { label: t.navVaisselle, route: 'category', category: 'vaisselle' },
    { label: t.navDecoration, route: 'category', category: 'decoration' },
    { label: t.navCosmetique, route: 'category', category: 'cosmetique' },
    { label: t.navAdmin, route: 'admin' },
  ];

  const isActive = (item: { route: PageRoute; category?: CategoryId }) => {
    if (item.route === 'category') {
      return currentRoute === 'category' && activeCategory === item.category;
    }
    return currentRoute === item.route;
  };

  return (
    <>
      {/* Slim Announcement Bar (non-sticky so mobile sticky cap remains < 15%) */}
      {showAnnouncement && (
        <div className="bg-[#252525] text-[#F8F6F1] text-[11px] tracking-[0.06em]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-9 flex items-center justify-between gap-4">
            <div className="hidden lg:flex items-center gap-3 shrink-0">
              {(['fr', 'ar', 'en'] as Language[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`uppercase transition-colors cursor-pointer ${
                    lang === code ? 'text-[#B79A68] font-semibold' : 'text-[#F8F6F1]/70 hover:text-white'
                  }`}
                >
                  {code}
                </button>
              ))}
              <span className="text-[#F8F6F1]/25" aria-hidden="true">|</span>
              {(['DZD', 'EUR', 'USD'] as Currency[]).map((curr) => (
                <button
                  key={curr}
                  type="button"
                  onClick={() => setCurrency(curr)}
                  className={`transition-colors tabular-nums cursor-pointer ${
                    currency === curr ? 'text-[#B79A68] font-semibold' : 'text-[#F8F6F1]/70 hover:text-white'
                  }`}
                >
                  {curr}
                </button>
              ))}
            </div>

            <p className="truncate text-center flex-1 text-[#F8F6F1]/90">
              {t.announcementText}
            </p>

            <button
              type="button"
              onClick={() => setShowAnnouncement(false)}
              aria-label="Close announcement"
              className="text-[#F8F6F1]/60 hover:text-white transition-colors shrink-0 p-1 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 bg-[#F8F6F1]/95 backdrop-blur-md border-b border-[#252525]/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-4 lg:gap-8">
          {/* Mobile menu button + Brand Wordmark */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="lg:hidden w-10 h-10 flex items-center justify-center text-[#252525] hover:text-[#B79A68] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" strokeWidth={1.6} />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-serif text-lg sm:text-xl lg:text-2xl tracking-[0.14em] font-semibold text-[#252525] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.brandName}
            </button>
          </div>

          {/* Center Navigation Links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-7 text-[13px] tracking-[0.06em] uppercase font-medium">
            {navItems.map((item) => {
              const active = isActive(item);
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => onNavigate(item.route, item.category)}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active ? 'text-[#252525]' : 'text-[#252525]/65 hover:text-[#252525]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-0 bottom-0 h-[1.5px] bg-[#B79A68] transition-transform duration-200 origin-left ${
                      active ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Right Utility Actions */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            {/* Compact Lang/Currency trigger when announcement is dismissed */}
            {!showAnnouncement && (
              <div className="hidden xl:flex items-center gap-2 me-2 text-[11px] text-[#252525]/70">
                <select
                  aria-label="Language"
                  value={lang}
                  onChange={(e) => setLang(e.target.value as Language)}
                  className="bg-transparent uppercase font-medium cursor-pointer focus:outline-none"
                >
                  <option value="fr">FR</option>
                  <option value="ar">AR</option>
                  <option value="en">EN</option>
                </select>
                <span aria-hidden="true">/</span>
                <select
                  aria-label="Currency"
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as Currency)}
                  className="bg-transparent font-medium cursor-pointer focus:outline-none"
                >
                  <option value="DZD">DZD</option>
                  <option value="EUR">EUR</option>
                  <option value="USD">USD</option>
                </select>
              </div>
            )}

            <button
              type="button"
              onClick={onOpenSearch}
              aria-label={t.searchTitle}
              className="w-10 h-10 flex items-center justify-center text-[#252525] hover:text-[#B79A68] transition-colors cursor-pointer"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.6} />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('account')}
              aria-label={t.accountTitle}
              className={`w-10 h-10 flex items-center justify-center transition-colors cursor-pointer ${
                currentRoute === 'account' ? 'text-[#B79A68]' : 'text-[#252525] hover:text-[#B79A68]'
              }`}
            >
              <User className="w-[18px] h-[18px]" strokeWidth={1.6} />
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={t.cartTitle}
              className="relative h-10 px-2.5 flex items-center gap-1.5 text-[#252525] hover:text-[#B79A68] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.6} />
              <span className="text-xs font-medium tabular-nums">({cartCount})</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#252525]/45 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-80 max-w-[85vw] bg-[#F8F6F1] h-full flex flex-col justify-between p-6 shadow-2xl overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-[#252525]/10">
                <span className="font-serif text-lg tracking-[0.12em] font-semibold">
                  {t.brandName}
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                  className="w-10 h-10 flex items-center justify-center text-[#252525] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="mt-6 flex flex-col gap-1">
                {navItems.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      onNavigate(item.route, item.category);
                      setMobileMenuOpen(false);
                    }}
                    className={`text-start py-3.5 px-2 text-base font-medium border-b border-[#252525]/6 transition-colors cursor-pointer ${
                      isActive(item) ? 'text-[#B79A68]' : 'text-[#252525]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('account');
                    setMobileMenuOpen(false);
                  }}
                  className="text-start py-3.5 px-2 text-base font-medium text-[#252525] border-b border-[#252525]/6 cursor-pointer"
                >
                  {t.accountTitle}
                </button>
              </nav>
            </div>

            <div className="pt-6 border-t border-[#252525]/10 space-y-4">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#252525]/55 mb-2">
                  Langue / Language
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {(['fr', 'ar', 'en'] as Language[]).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setLang(code)}
                      className={`h-10 text-xs font-medium uppercase border transition-colors cursor-pointer ${
                        lang === code
                          ? 'bg-[#252525] text-white border-[#252525]'
                          : 'bg-white text-[#252525] border-[#252525]/15'
                      }`}
                    >
                      {code}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#252525]/55 mb-2">
                  Devise / Currency
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {(['DZD', 'EUR', 'USD'] as Currency[]).map((curr) => (
                    <button
                      key={curr}
                      type="button"
                      onClick={() => setCurrency(curr)}
                      className={`h-10 text-xs font-medium border transition-colors cursor-pointer ${
                        currency === curr
                          ? 'bg-[#B79A68] text-white border-[#B79A68]'
                          : 'bg-white text-[#252525] border-[#252525]/15'
                      }`}
                    >
                      {curr}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
