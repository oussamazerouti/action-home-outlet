import React, { useState } from 'react';
import { Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import { CartItem, Currency, Language, PromoCode } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { formatPrice } from '../utils/currency';
import { StudioProductArtwork } from './ProductVisual';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  lang: Language;
  currency: Currency;
  appliedPromo: PromoCode | null;
  promoCodes: PromoCode[];
  onApplyPromo: (promo: PromoCode | null) => void;
  onUpdateQty: (productId: string, qty: number) => void;
  onRemoveItem: (productId: string) => void;
  onCheckout: () => void;
  onContinueShopping: () => void;
}

const FREE_SHIPPING_THRESHOLD_DZD = 15000;
const STANDARD_ESTIMATED_SHIPPING_DZD = 650;

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  lang,
  currency,
  appliedPromo,
  promoCodes,
  onApplyPromo,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
  onContinueShopping,
}) => {
  const t = TRANSLATIONS[lang];
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState(false);

  if (!isOpen) return null;

  const subtotalDzd = items.reduce((sum, item) => sum + item.product.priceDzd * item.quantity, 0);
  const discountDzd =
    appliedPromo && subtotalDzd >= appliedPromo.minOrderDzd
      ? Math.round((subtotalDzd * appliedPromo.discountPercent) / 100)
      : 0;
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD_DZD - subtotalDzd);
  const freeProgress = Math.min(100, (subtotalDzd / FREE_SHIPPING_THRESHOLD_DZD) * 100);
  const shippingDzd =
    items.length === 0 ? 0 : remainingForFree === 0 ? 0 : STANDARD_ESTIMATED_SHIPPING_DZD;
  const totalDzd = Math.max(0, subtotalDzd - discountDzd + shippingDzd);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    const found = promoCodes.find((p) => p.code === code && p.active);
    if (!found || subtotalDzd < found.minOrderDzd) {
      setPromoError(true);
      return;
    }
    setPromoError(false);
    onApplyPromo(found);
    setPromoInput('');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-[#252525]/45 backdrop-blur-xs" onClick={onClose} />
      <aside className="relative w-full max-w-md bg-[#F8F6F1] h-full flex flex-col shadow-2xl">
        {/* Drawer Header */}
        <div className="px-6 py-5 bg-white border-b border-[#252525]/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#B79A68]" strokeWidth={1.6} />
            <h2 className="font-serif text-xl font-semibold text-[#252525]">{t.cartTitle}</h2>
            <span className="text-xs text-[#252525]/55 tabular-nums">
              ({items.reduce((acc, i) => acc + i.quantity, 0)})
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="w-10 h-10 flex items-center justify-center text-[#252525]/70 hover:text-[#252525] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Delivery Progress */}
        {items.length > 0 && (
          <div className="px-6 py-3.5 bg-[#EFE9DE]/70 border-b border-[#252525]/8">
            <p className="text-xs text-[#252525]/80 mb-2">
              {remainingForFree === 0
                ? t.cartFreeShippingUnlocked
                : t.cartFreeShippingRemaining.replace(
                    '{amount}',
                    formatPrice(remainingForFree, currency, lang)
                  )}
            </p>
            <div className="w-full h-1 bg-[#252525]/10 overflow-hidden">
              <div
                className="h-full bg-[#B79A68] transition-all duration-300"
                style={{ width: `${freeProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Itemized List */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <ShoppingBag className="w-10 h-10 text-[#B79A68]/60 mb-4" strokeWidth={1.2} />
              <p className="text-sm text-[#252525]/65 mb-6">{t.cartEmpty}</p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onContinueShopping();
                }}
                className="px-6 py-3 bg-[#252525] text-white text-xs font-medium uppercase tracking-wider hover:bg-[#B79A68] transition-colors cursor-pointer"
              >
                {t.cartContinue}
              </button>
            </div>
          ) : (
            items.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="flex gap-4 p-3.5 bg-white border border-[#252525]/8"
              >
                <div className="w-20 h-20 shrink-0 bg-[#EFE9DE]/60 overflow-hidden">
                  <StudioProductArtwork
                    artworkKey={product.artworkKey}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-serif text-base font-medium text-[#252525] leading-snug line-clamp-2">
                      {product.name[lang]}
                    </h3>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(product.id)}
                      aria-label="Remove item"
                      className="text-[#252525]/40 hover:text-red-700 transition-colors p-1 shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="inline-flex items-center border border-[#252525]/15 bg-[#F8F6F1]">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(product.id, quantity - 1)}
                        aria-label="Decrease quantity"
                        className="w-8 h-8 flex items-center justify-center text-[#252525] hover:bg-[#EFE9DE] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center text-xs font-medium tabular-nums">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(product.id, quantity + 1)}
                        aria-label="Increase quantity"
                        className="w-8 h-8 flex items-center justify-center text-[#252525] hover:bg-[#EFE9DE] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <span className="text-sm font-semibold tabular-nums text-[#252525]">
                      {formatPrice(product.priceDzd * quantity, currency, lang)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Summary & Actions Footer */}
        {items.length > 0 && (
          <div className="bg-white border-t border-[#252525]/10 px-6 py-5 space-y-4">
            {/* Promo Code Input */}
            <form onSubmit={handleApplyPromo} className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="w-3.5 h-3.5 text-[#252525]/45 absolute top-1/2 -translate-y-1/2 start-3" />
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => {
                    setPromoInput(e.target.value);
                    setPromoError(false);
                  }}
                  placeholder={t.cartPromoPlaceholder}
                  className="w-full h-10 ps-9 pe-3 text-xs bg-[#F8F6F1] border border-[#252525]/15 focus:border-[#B79A68] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="h-10 px-4 text-xs font-medium bg-[#EFE9DE] text-[#252525] hover:bg-[#252525] hover:text-white transition-colors whitespace-nowrap cursor-pointer"
              >
                {t.cartPromoApply}
              </button>
            </form>
            {promoError && <p className="text-xs text-red-700">{t.cartPromoInvalid}</p>}
            {appliedPromo && discountDzd > 0 && (
              <div className="flex items-center justify-between text-xs text-[#9B7F50]">
                <span>
                  {t.cartPromoApplied}: {appliedPromo.code} (-{appliedPromo.discountPercent}%)
                </span>
                <button
                  type="button"
                  onClick={() => onApplyPromo(null)}
                  className="underline cursor-pointer"
                >
                  ×
                </button>
              </div>
            )}

            <div className="space-y-2 text-sm border-t border-[#252525]/8 pt-3">
              <div className="flex justify-between text-[#252525]/70">
                <span>{t.cartSubtotal}</span>
                <span className="tabular-nums">{formatPrice(subtotalDzd, currency, lang)}</span>
              </div>
              {discountDzd > 0 && (
                <div className="flex justify-between text-[#9B7F50]">
                  <span>{t.cartDiscount}</span>
                  <span className="tabular-nums">-{formatPrice(discountDzd, currency, lang)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#252525]/70">
                <span>{t.cartShipping}</span>
                <span className="tabular-nums">
                  {shippingDzd === 0 ? 'Offert' : formatPrice(shippingDzd, currency, lang)}
                </span>
              </div>
              <div className="flex justify-between font-semibold text-base pt-2 border-t border-[#252525]/10">
                <span>{t.cartTotal}</span>
                <span className="tabular-nums">{formatPrice(totalDzd, currency, lang)}</span>
              </div>
            </div>

            <div className="space-y-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onCheckout();
                }}
                className="w-full h-12 bg-[#252525] text-white text-xs font-medium uppercase tracking-[0.1em] hover:bg-[#B79A68] transition-colors cursor-pointer"
              >
                {t.cartCheckout}
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onContinueShopping();
                }}
                className="w-full h-10 text-xs font-medium text-[#252525]/70 hover:text-[#252525] transition-colors cursor-pointer"
              >
                {t.cartContinue}
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
