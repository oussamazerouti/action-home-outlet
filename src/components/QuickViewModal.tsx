import React, { useState } from 'react';
import { Heart, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { Currency, Language, Product } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { formatPrice } from '../utils/currency';
import { EditorialImage, StudioProductArtwork } from './ProductVisual';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  lang: Language;
  currency: Currency;
  isWishlisted: boolean;
  onToggleWishlist: (id: string) => void;
  onAddToCart: (product: Product, qty: number) => void;
  onViewFull: (product: Product) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  onClose,
  lang,
  currency,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onViewFull,
}) => {
  const t = TRANSLATIONS[lang];
  const [qty, setQty] = useState(1);
  const [activeSlide, setActiveSlide] = useState<'studio' | 'lifestyle'>('studio');

  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-[#252525]/55 backdrop-blur-xs" onClick={onClose} />
      <div className="relative z-10 w-full max-w-3xl bg-[#F8F6F1] border border-[#252525]/15 shadow-2xl grid grid-cols-1 md:grid-cols-2 overflow-hidden max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute top-3 end-3 z-20 w-10 h-10 flex items-center justify-center bg-white/90 text-[#252525] hover:text-[#B79A68] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Image Stage */}
        <div className="bg-[#EFE9DE] flex flex-col">
          <div className="aspect-[4/3] md:aspect-auto md:flex-1 relative overflow-hidden">
            {activeSlide === 'studio' ? (
              <StudioProductArtwork artworkKey={product.artworkKey} className="w-full h-full object-cover" />
            ) : (
              <EditorialImage
                src={product.lifestyleImage}
                alt={product.name[lang]}
                className="w-full h-full object-cover"
              />
            )}
          </div>
          <div className="flex border-t border-[#252525]/10 bg-white">
            <button
              type="button"
              onClick={() => setActiveSlide('studio')}
              className={`flex-1 py-2.5 text-xs font-medium transition-colors cursor-pointer ${
                activeSlide === 'studio' ? 'bg-[#252525] text-white' : 'text-[#252525]/70 hover:bg-[#EFE9DE]/50'
              }`}
            >
              Studio
            </button>
            <button
              type="button"
              onClick={() => setActiveSlide('lifestyle')}
              className={`flex-1 py-2.5 text-xs font-medium transition-colors cursor-pointer ${
                activeSlide === 'lifestyle' ? 'bg-[#252525] text-white' : 'text-[#252525]/70 hover:bg-[#EFE9DE]/50'
              }`}
            >
              Collection
            </button>
          </div>
        </div>

        {/* Right Info */}
        <div className="p-6 sm:p-8 flex flex-col justify-between bg-white">
          <div>
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.1em] text-[#252525]/55 mb-2">
              <span>{product.sku}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#9B7F50]">{product.stock > 5 ? t.inStock : t.lowStock}</span>
            </div>

            <h2 className="font-serif text-2xl font-medium text-[#252525] leading-snug">
              {product.name[lang]}
            </h2>
            <p className="text-xs text-[#252525]/60 mt-1">{product.subtitle[lang]}</p>

            <div className="mt-4 flex items-baseline gap-3 tabular-nums">
              <span className="text-xl font-semibold text-[#252525]">
                {formatPrice(product.priceDzd, currency, lang)}
              </span>
              {product.compareAtDzd && (
                <span className="text-sm text-[#252525]/40 line-through">
                  {formatPrice(product.compareAtDzd, currency, lang)}
                </span>
              )}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#252525]/75">
              {product.description[lang]}
            </p>

            <div className="mt-4 pt-4 border-t border-[#252525]/8 text-xs text-[#252525]/65 space-y-1">
              <p>
                <strong className="font-medium text-[#252525]">{product.material[lang]}</strong> · {product.dimensions}
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center border border-[#252525]/20 h-11">
                <button
                  type="button"
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="w-10 h-full flex items-center justify-center hover:bg-[#EFE9DE] cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-10 text-center text-sm font-medium tabular-nums">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty(qty + 1)}
                  className="w-10 h-full flex items-center justify-center hover:bg-[#EFE9DE] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, qty);
                  onClose();
                }}
                className="flex-1 h-11 bg-[#252525] text-white text-xs font-medium uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#B79A68] transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{t.addToCart}</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label="Toggle wishlist"
                className="w-11 h-11 border border-[#252525]/20 flex items-center justify-center hover:border-[#B79A68] cursor-pointer"
              >
                <Heart
                  className="w-4 h-4"
                  fill={isWishlisted ? '#B79A68' : 'none'}
                  color={isWishlisted ? '#B79A68' : '#252525'}
                />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onViewFull(product);
              }}
              className="w-full h-10 text-xs font-medium uppercase tracking-wider text-[#252525] border border-[#252525]/15 hover:border-[#252525] transition-colors cursor-pointer"
            >
              {t.pdpViewFull}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
