import React, { useEffect, useState } from 'react';
import { ArrowLeft, Check, Heart, Minus, Plus, ShieldCheck, ShoppingBag, Truck } from 'lucide-react';
import { CategoryId, Currency, Language, PageRoute, Product } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { formatPrice } from '../utils/currency';
import { EditorialImage, StudioProductArtwork } from '../components/ProductVisual';
import { ProductCard } from '../components/ProductCard';

interface ProductDetailPageProps {
  product: Product;
  allProducts: Product[];
  lang: Language;
  currency: Currency;
  wishlist: string[];
  isWishlisted: boolean;
  onToggleWishlist: (id: string) => void;
  onAddToCart: (product: Product, qty?: number) => void;
  onQuickView: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
  onNavigate: (route: PageRoute, category?: CategoryId) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  product,
  allProducts,
  lang,
  currency,
  wishlist,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onQuickView,
  onSelectProduct,
  onNavigate,
}) => {
  const t = TRANSLATIONS[lang];
  const [activeImage, setActiveImage] = useState<'studio' | 'lifestyle' | 'atelier'>('studio');
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState<'details' | 'care'>('details');
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setActiveImage('studio');
    setQty(1);
    setAddedFeedback(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product.id]);

  const relatedProducts = allProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  const categoryName =
    product.category === 'vaisselle'
      ? t.catVaisselleTitle
      : product.category === 'decoration'
      ? t.catDecorationTitle
      : t.catCosmetiqueTitle;

  const handleAdd = () => {
    onAddToCart(product, qty);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1400);
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-10 lg:py-14">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center gap-2 text-xs text-[#252525]/60 mb-8">
        <button
          type="button"
          onClick={() => onNavigate('shop')}
          className="inline-flex items-center gap-1.5 hover:text-[#252525] cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" />
          <span>{t.pdpBack}</span>
        </button>
        <span aria-hidden="true">/</span>
        <button
          type="button"
          onClick={() => onNavigate('category', product.category)}
          className="hover:text-[#B79A68] cursor-pointer"
        >
          {categoryName}
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-[#252525] font-medium truncate max-w-xs">{product.name[lang]}</span>
      </div>

      {/* Contiguous 2-Column Purchase Module */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Gallery */}
        <div className="lg:col-span-7 space-y-4">
          <div className="aspect-[4/3] w-full bg-[#EFE9DE] border border-[#252525]/10 overflow-hidden">
            {activeImage === 'studio' && (
              <StudioProductArtwork artworkKey={product.artworkKey} className="w-full h-full object-cover" />
            )}
            {activeImage === 'lifestyle' && (
              <EditorialImage
                src={product.lifestyleImage}
                alt={product.name[lang]}
                className="w-full h-full object-cover"
              />
            )}
            {activeImage === 'atelier' && (
              <EditorialImage
                src={product.atelierImage}
                alt={product.name[lang]}
                className="w-full h-full object-cover"
              />
            )}
          </div>

          <div className="grid grid-cols-3 gap-4">
            <button
              type="button"
              onClick={() => setActiveImage('studio')}
              className={`aspect-[4/3] overflow-hidden border transition-all cursor-pointer ${
                activeImage === 'studio' ? 'border-[#252525] ring-1 ring-[#252525]' : 'border-[#252525]/12 opacity-75 hover:opacity-100'
              }`}
            >
              <StudioProductArtwork artworkKey={product.artworkKey} className="w-full h-full object-cover" />
            </button>
            <button
              type="button"
              onClick={() => setActiveImage('lifestyle')}
              className={`aspect-[4/3] overflow-hidden border transition-all cursor-pointer ${
                activeImage === 'lifestyle' ? 'border-[#252525] ring-1 ring-[#252525]' : 'border-[#252525]/12 opacity-75 hover:opacity-100'
              }`}
            >
              <EditorialImage src={product.lifestyleImage} alt="Collection view" className="w-full h-full object-cover" />
            </button>
            <button
              type="button"
              onClick={() => setActiveImage('atelier')}
              className={`aspect-[4/3] overflow-hidden border transition-all cursor-pointer ${
                activeImage === 'atelier' ? 'border-[#252525] ring-1 ring-[#252525]' : 'border-[#252525]/12 opacity-75 hover:opacity-100'
              }`}
            >
              <EditorialImage src={product.atelierImage} alt="Atelier view" className="w-full h-full object-cover" />
            </button>
          </div>
        </div>

        {/* Right Sticky Purchase Info */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 bg-white border border-[#252525]/10 p-6 sm:p-8 lg:p-10 space-y-6">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-[#252525]/55">
            <span>{categoryName}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">{product.sku}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#9B7F50] font-medium">
              {product.stock > 5 ? t.inStock : `${t.lowStock} (${product.stock})`}
            </span>
          </div>

          <div>
            <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[#252525] leading-tight">
              {product.name[lang]}
            </h1>
            <p className="text-sm text-[#252525]/60 mt-2">{product.subtitle[lang]}</p>
          </div>

          <div className="flex items-baseline gap-3 pb-6 border-b border-[#252525]/10 tabular-nums">
            <span className="text-2xl font-semibold text-[#252525]">
              {formatPrice(product.priceDzd, currency, lang)}
            </span>
            {product.compareAtDzd && (
              <span className="text-base text-[#252525]/40 line-through">
                {formatPrice(product.compareAtDzd, currency, lang)}
              </span>
            )}
          </div>

          <p className="text-sm sm:text-[15px] leading-relaxed text-[#252525]/80">
            {product.description[lang]}
          </p>

          {/* Quantity & Actions */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between text-xs uppercase tracking-wider text-[#252525]/60">
              <span>{t.pdpQuantity}</span>
              <span className="tabular-nums">{product.stock} disponibles</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center border border-[#252525]/20 h-12 bg-[#F8F6F1]">
                <button
                  type="button"
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="w-11 h-full flex items-center justify-center hover:bg-[#EFE9DE] cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-11 text-center text-sm font-medium tabular-nums">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty(Math.min(product.stock, qty + 1))}
                  className="w-11 h-full flex items-center justify-center hover:bg-[#EFE9DE] cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className={`flex-1 h-12 text-xs font-medium uppercase tracking-[0.12em] flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  addedFeedback ? 'bg-[#B79A68] text-white' : 'bg-[#252525] text-white hover:bg-[#B79A68]'
                }`}
              >
                {addedFeedback ? <Check className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
                <span>{addedFeedback ? t.addedToCart : t.addToCart}</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label={isWishlisted ? t.pdpRemoveWishlist : t.pdpAddWishlist}
                className="w-12 h-12 border border-[#252525]/20 flex items-center justify-center hover:border-[#B79A68] transition-colors cursor-pointer"
              >
                <Heart
                  className="w-4 h-4"
                  fill={isWishlisted ? '#B79A68' : 'none'}
                  color={isWishlisted ? '#B79A68' : '#252525'}
                />
              </button>
            </div>
          </div>

          {/* Details & Care Tabs */}
          <div className="pt-4 border-t border-[#252525]/10">
            <div className="flex border-b border-[#252525]/10 mb-4">
              <button
                type="button"
                onClick={() => setActiveTab('details')}
                className={`pb-3 pe-5 text-xs font-medium uppercase tracking-wider border-b-2 transition-colors cursor-pointer ${
                  activeTab === 'details'
                    ? 'border-[#B79A68] text-[#252525]'
                    : 'border-transparent text-[#252525]/55 hover:text-[#252525]'
                }`}
              >
                {t.pdpDetailsTab}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('care')}
                className={`pb-3 px-5 text-xs font-medium uppercase tracking-wider border-b-2 transition-colors cursor-pointer ${
                  activeTab === 'care'
                    ? 'border-[#B79A68] text-[#252525]'
                    : 'border-transparent text-[#252525]/55 hover:text-[#252525]'
                }`}
              >
                {t.pdpCareTab}
              </button>
            </div>

            {activeTab === 'details' ? (
              <div className="text-xs sm:text-sm text-[#252525]/75 space-y-2 leading-relaxed">
                <p>{product.details[lang]}</p>
                <p className="text-[#252525]">
                  <strong>{product.material[lang]}</strong>
                </p>
              </div>
            ) : (
              <div className="text-xs sm:text-sm text-[#252525]/75 space-y-2 leading-relaxed">
                <p>{product.care[lang]}</p>
                <p className="font-mono text-xs text-[#252525]">{product.dimensions}</p>
              </div>
            )}
          </div>

          {/* Service Assurances */}
          <div className="pt-4 border-t border-[#252525]/10 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#252525]/70">
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-[#B79A68] shrink-0" />
              <span>24h – 72h · 48 Wilayas</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#B79A68] shrink-0" />
              <span>Emballage antichoc sécurisé</span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="mt-20 pt-14 border-t border-[#252525]/10">
        <h2 className="font-serif text-3xl font-medium text-[#252525] mb-8">{t.pdpRelated}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {relatedProducts.map((rel) => (
            <ProductCard
              key={rel.id}
              product={rel}
              lang={lang}
              currency={currency}
              isWishlisted={wishlist.includes(rel.id)}
              onToggleWishlist={onToggleWishlist}
              onAddToCart={onAddToCart}
              onQuickView={onQuickView}
              onSelectProduct={onSelectProduct}
            />
          ))}
        </div>
      </section>
    </div>
  );
};
