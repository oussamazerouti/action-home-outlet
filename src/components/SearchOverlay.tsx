import React, { useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { Currency, Language, Product } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { formatPrice } from '../utils/currency';
import { StudioProductArtwork } from './ProductVisual';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  lang: Language;
  currency: Currency;
  onSelectProduct: (product: Product) => void;
}

export const SearchOverlay: React.FC<SearchOverlayProps> = ({
  isOpen,
  onClose,
  products,
  lang,
  currency,
  onSelectProduct,
}) => {
  const t = TRANSLATIONS[lang];
  const [query, setQuery] = useState('');

  const quickQueries = useMemo(
    () =>
      lang === 'fr'
        ? ['Porcelaine', 'Travertin', 'Sérum', 'Bougie', 'Laiton', 'Coussin']
        : lang === 'ar'
        ? ['بورسلين', 'ترافرتين', 'سيروم', 'شمعة', 'نحاس', 'وسادة']
        : ['Porcelain', 'Travertine', 'Serum', 'Candle', 'Brass', 'Cushion'],
    [lang]
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 6);
    return products.filter(
      (p) =>
        p.name[lang].toLowerCase().includes(q) ||
        p.subtitle[lang].toLowerCase().includes(q) ||
        p.material[lang].toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }, [query, products, lang]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col">
      <div className="fixed inset-0 bg-[#252525]/45 backdrop-blur-xs" onClick={onClose} />
      <div className="relative bg-[#F8F6F1] border-b border-[#252525]/15 shadow-2xl max-h-[85vh] overflow-y-auto">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-8 py-8">
          <div className="flex items-center justify-between mb-6">
            <span className="text-xs uppercase tracking-[0.14em] text-[#252525]/60">
              {t.searchTitle}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="w-10 h-10 flex items-center justify-center text-[#252525] hover:text-[#B79A68] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative flex items-center border-b-2 border-[#252525] pb-3">
            <Search className="w-5 h-5 text-[#252525]/60 shrink-0 me-3" strokeWidth={1.6} />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full bg-transparent font-serif text-xl sm:text-2xl text-[#252525] placeholder:text-[#252525]/35 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="text-xs uppercase tracking-wider text-[#252525]/60 hover:text-[#252525] ms-2 cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          {/* Suggestions */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs text-[#252525]/50 me-1">{t.searchSuggestions}:</span>
            {quickQueries.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setQuery(tag)}
                className="px-3 py-1.5 text-xs bg-[#EFE9DE] text-[#252525] hover:bg-[#B79A68] hover:text-white transition-colors cursor-pointer"
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Results */}
          <div className="mt-8">
            {results.length === 0 ? (
              <p className="py-8 text-center text-sm text-[#252525]/60">{t.searchEmpty}</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {results.slice(0, 6).map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => {
                      onSelectProduct(product);
                      onClose();
                    }}
                    className="flex items-center gap-4 p-3 bg-white border border-[#252525]/8 hover:border-[#B79A68] text-start transition-colors group cursor-pointer"
                  >
                    <div className="w-20 h-16 shrink-0 bg-[#EFE9DE] overflow-hidden">
                      <StudioProductArtwork artworkKey={product.artworkKey} className="w-full h-full object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-serif text-base font-medium text-[#252525] truncate group-hover:text-[#B79A68]">
                        {product.name[lang]}
                      </p>
                      <p className="text-xs text-[#252525]/60 mt-0.5 tabular-nums">
                        {formatPrice(product.priceDzd, currency, lang)}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#252525]/35 group-hover:text-[#B79A68] shrink-0 rtl:rotate-180" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
