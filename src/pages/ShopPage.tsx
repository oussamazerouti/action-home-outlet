import React, { useEffect, useMemo, useState } from 'react';
import { Heart, Search, SlidersHorizontal } from 'lucide-react';
import { CategoryId, Currency, Language, Product } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { ProductCard } from '../components/ProductCard';

interface ShopPageProps {
  lang: Language;
  currency: Currency;
  products: Product[];
  wishlist: string[];
  initialSort?: 'featured' | 'price-asc' | 'price-desc' | 'newest';
  onToggleWishlist: (id: string) => void;
  onAddToCart: (product: Product, qty?: number) => void;
  onQuickView: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
}

type CategoryFilter = 'all' | CategoryId | 'wishlist';
type PriceFilter = 'all' | 'under5k' | '5kto12k' | 'over12k';
type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest';

export const ShopPage: React.FC<ShopPageProps> = ({
  lang,
  currency,
  products,
  wishlist,
  initialSort = 'featured',
  onToggleWishlist,
  onAddToCart,
  onQuickView,
  onSelectProduct,
}) => {
  const t = TRANSLATIONS[lang];
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [priceFilter, setPriceFilter] = useState<PriceFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>(initialSort);
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(9);

  useEffect(() => {
    setSortBy(initialSort);
  }, [initialSort]);

  useEffect(() => {
    setVisibleCount(9);
  }, [categoryFilter, priceFilter, sortBy, searchQuery]);

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (categoryFilter === 'wishlist') {
      list = list.filter((p) => wishlist.includes(p.id));
    } else if (categoryFilter !== 'all') {
      list = list.filter((p) => p.category === categoryFilter);
    }

    if (priceFilter === 'under5k') {
      list = list.filter((p) => p.priceDzd < 5000);
    } else if (priceFilter === '5kto12k') {
      list = list.filter((p) => p.priceDzd >= 5000 && p.priceDzd <= 12000);
    } else if (priceFilter === 'over12k') {
      list = list.filter((p) => p.priceDzd > 12000);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name[lang].toLowerCase().includes(q) ||
          p.subtitle[lang].toLowerCase().includes(q) ||
          p.material[lang].toLowerCase().includes(q)
      );
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.priceDzd - b.priceDzd);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.priceDzd - a.priceDzd);
    } else if (sortBy === 'newest') {
      list.sort((a, b) => Number(Boolean(b.isNewArrival)) - Number(Boolean(a.isNewArrival)));
    } else {
      list.sort((a, b) => Number(Boolean(b.isBestSeller)) - Number(Boolean(a.isBestSeller)));
    }

    return list;
  }, [products, categoryFilter, priceFilter, sortBy, searchQuery, wishlist, lang]);

  const displayedProducts = filteredProducts.slice(0, visibleCount);

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12 lg:py-16">
      {/* Page Title */}
      <div className="border-b border-[#252525]/10 pb-8 mb-8">
        <p className="text-xs uppercase tracking-[0.18em] text-[#9B7F50] font-medium mb-2">
          ACTION HOME OUTLET
        </p>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#252525]">
              {t.shopTitle}
            </h1>
            <p className="text-sm text-[#252525]/70 mt-2 max-w-xl">{t.shopSubtitle}</p>
          </div>
          <p className="text-xs uppercase tracking-[0.12em] text-[#252525]/55 tabular-nums">
            {filteredProducts.length} {t.resultsCount}
          </p>
        </div>
      </div>

      {/* Filters & Controls Bar */}
      <div className="space-y-4 mb-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Category Segmented Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'all', label: t.filterAll },
                { id: 'vaisselle', label: t.catVaisselleTitle },
                { id: 'decoration', label: t.catDecorationTitle },
                { id: 'cosmetique', label: t.catCosmetiqueTitle },
                { id: 'wishlist', label: `${t.filterWishlist} (${wishlist.length})` },
              ] as { id: CategoryFilter; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategoryFilter(tab.id)}
                className={`h-10 px-4 text-xs font-medium uppercase tracking-wider border transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                  categoryFilter === tab.id
                    ? 'bg-[#252525] text-white border-[#252525]'
                    : 'bg-white text-[#252525]/75 border-[#252525]/15 hover:border-[#252525]'
                }`}
              >
                {tab.id === 'wishlist' && <Heart className="w-3.5 h-3.5" />}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Search, Price Filter & Sort */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:flex-initial sm:w-56">
              <Search className="w-4 h-4 text-[#252525]/45 absolute top-1/2 -translate-y-1/2 start-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full h-10 ps-9 pe-3 text-xs bg-white border border-[#252525]/15 focus:border-[#B79A68] focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2 bg-white border border-[#252525]/15 px-3 h-10">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#252525]/50 shrink-0" />
              <select
                aria-label={t.priceRange}
                value={priceFilter}
                onChange={(e) => setPriceFilter(e.target.value as PriceFilter)}
                className="text-xs bg-transparent text-[#252525] focus:outline-none cursor-pointer"
              >
                <option value="all">{t.priceAll}</option>
                <option value="under5k">{t.priceUnder5k}</option>
                <option value="5kto12k">{t.price5kTo12k}</option>
                <option value="over12k">{t.priceOver12k}</option>
              </select>
            </div>

            <div className="flex items-center gap-2 bg-white border border-[#252525]/15 px-3 h-10">
              <span className="text-[11px] text-[#252525]/50 whitespace-nowrap">{t.sortLabel}:</span>
              <select
                aria-label={t.sortLabel}
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="text-xs bg-transparent font-medium text-[#252525] focus:outline-none cursor-pointer"
              >
                <option value="featured">{t.sortFeatured}</option>
                <option value="newest">{t.sortNewest}</option>
                <option value="price-asc">{t.sortPriceAsc}</option>
                <option value="price-desc">{t.sortPriceDesc}</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {displayedProducts.length === 0 ? (
        <div className="py-20 text-center bg-white border border-[#252525]/8">
          <p className="font-serif text-2xl text-[#252525] mb-2">{t.searchEmpty}</p>
          <button
            type="button"
            onClick={() => {
              setCategoryFilter('all');
              setPriceFilter('all');
              setSearchQuery('');
            }}
            className="mt-4 px-6 py-2.5 bg-[#252525] text-white text-xs uppercase tracking-wider hover:bg-[#B79A68] transition-colors cursor-pointer"
          >
            {t.filterAll}
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {displayedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                lang={lang}
                currency={currency}
                isWishlisted={wishlist.includes(product.id)}
                onToggleWishlist={onToggleWishlist}
                onAddToCart={onAddToCart}
                onQuickView={onQuickView}
                onSelectProduct={onSelectProduct}
              />
            ))}
          </div>

          {/* Load More / Pagination */}
          {visibleCount < filteredProducts.length && (
            <div className="mt-14 text-center space-y-3">
              <p className="text-xs text-[#252525]/60 tabular-nums">
                {t.showingOf} {displayedProducts.length} {t.outOf} {filteredProducts.length}
              </p>
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 6)}
                className="h-12 px-8 bg-white border border-[#252525] text-[#252525] text-xs font-medium uppercase tracking-[0.12em] hover:bg-[#252525] hover:text-white transition-colors cursor-pointer"
              >
                {t.loadMore}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};
