import React, { useState } from 'react';
import { Eye, Heart, ShoppingBag, Check } from 'lucide-react';
import { Currency, Language, Product } from '../types';
import { formatPrice } from '../utils/currency';
import { TRANSLATIONS } from '../data/translations';
import { EditorialImage, StudioProductArtwork } from './ProductVisual';

interface ProductCardProps {
  product: Product;
  lang: Language;
  currency: Currency;
  isWishlisted: boolean;
  onToggleWishlist: (id: string) => void;
  onAddToCart: (product: Product, qty?: number) => void;
  onQuickView: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  lang,
  currency,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onQuickView,
  onSelectProduct,
}) => {
  const t = TRANSLATIONS[lang];
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  const categoryLabel =
    product.category === 'vaisselle'
      ? t.catVaisselleTitle
      : product.category === 'decoration'
      ? t.catDecorationTitle
      : t.catCosmetiqueTitle;

  const statusText = product.isBestSeller
    ? t.bestSellerTag
    : product.isNewArrival
    ? t.newTag
    : null;

  return (
    <article className="group flex flex-col bg-white border border-[#252525]/8 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-12px_rgba(37,37,37,0.12)]">
      {/* Image Frame */}
      <div
        onClick={() => onSelectProduct(product)}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFE9DE]/60 cursor-pointer"
      >
        {/* Studio Object Illustration */}
        <StudioProductArtwork
          artworkKey={product.artworkKey}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />

        {/* Editorial Collection Hover Reveal */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <EditorialImage
            src={product.lifestyleImage}
            alt={product.name[lang]}
            className="w-full h-full object-cover"
            fallbackTitle={product.name[lang]}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#252525]/35 via-transparent to-transparent" />
        </div>

        {/* Wishlist Icon Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
          aria-label={isWishlisted ? t.pdpRemoveWishlist : t.pdpAddWishlist}
          className="absolute top-3 end-3 z-10 w-10 h-10 flex items-center justify-center bg-white/90 backdrop-blur-sm border border-[#252525]/10 text-[#252525] hover:text-[#B79A68] transition-colors cursor-pointer"
        >
          <Heart
            className="w-4 h-4"
            strokeWidth={1.6}
            fill={isWishlisted ? '#B79A68' : 'none'}
            color={isWishlisted ? '#B79A68' : 'currentColor'}
          />
        </button>

        {/* Subtle Hover Quick View Action */}
        <div className="absolute inset-x-3 bottom-3 z-10 flex items-center gap-2 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="flex-1 h-10 bg-white/95 backdrop-blur-sm text-[#252525] text-xs font-medium tracking-wide flex items-center justify-center gap-1.5 border border-[#252525]/10 hover:bg-[#252525] hover:text-white transition-colors whitespace-nowrap cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" strokeWidth={1.6} />
            <span>{t.quickView}</span>
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="flex flex-col flex-1 p-5 gap-2">
        {/* Zero-pill unboxed metadata kicker */}
        <div className="flex items-center gap-2 text-[11px] tracking-[0.08em] uppercase text-[#252525]/55">
          <span>{categoryLabel}</span>
          {statusText && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-[#9B7F50] font-medium">{statusText}</span>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => onSelectProduct(product)}
          className="text-start font-serif text-lg leading-snug font-medium text-[#252525] hover:text-[#B79A68] transition-colors line-clamp-2 cursor-pointer"
        >
          {product.name[lang]}
        </button>

        <p className="text-xs text-[#252525]/60 line-clamp-1">{product.subtitle[lang]}</p>

        <div className="mt-auto pt-3 flex items-center justify-between gap-3 border-t border-[#252525]/8">
          <div className="flex items-baseline gap-2 tabular-nums">
            <span className="text-[15px] font-semibold text-[#252525]">
              {formatPrice(product.priceDzd, currency, lang)}
            </span>
            {product.compareAtDzd && (
              <span className="text-xs text-[#252525]/40 line-through">
                {formatPrice(product.compareAtDzd, currency, lang)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className={`h-10 px-4 text-xs font-medium flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              justAdded
                ? 'bg-[#B79A68] text-white'
                : 'bg-[#252525] text-white hover:bg-[#B79A68]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" strokeWidth={2} />
                <span>{t.addedToCart}</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.6} />
                <span>{t.addToCart}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};
