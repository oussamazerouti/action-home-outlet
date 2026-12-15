import React, { useState } from 'react';
import { Banknote, CheckCircle2, CreditCard, Info, ShieldCheck } from 'lucide-react';
import { CartItem, Currency, Language, Order, PageRoute, PromoCode } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { WILAYA_ZONES } from '../data/demoStoreData';
import { formatPrice } from '../utils/currency';
import { StudioProductArtwork } from '../components/ProductVisual';

interface CheckoutPageProps {
  lang: Language;
  currency: Currency;
  items: CartItem[];
  appliedPromo: PromoCode | null;
  onPlaceOrder: (order: Order) => void;
  onNavigate: (route: PageRoute) => void;
}

const FREE_SHIPPING_THRESHOLD_DZD = 15000;

export const CheckoutPage: React.FC<CheckoutPageProps> = ({
  lang,
  currency,
  items,
  appliedPromo,
  onPlaceOrder,
  onNavigate,
}) => {
  const t = TRANSLATIONS[lang];

  const [fullName, setFullName] = useState('Samira Benkhelifa');
  const [phone, setPhone] = useState('0551 74 28 90');
  const [email, setEmail] = useState('samira.benkhelifa@example.dz');
  const [selectedWilayaCode, setSelectedWilayaCode] = useState('16');
  const [commune, setCommune] = useState('Hydra');
  const [address, setAddress] = useState('18 Rue Sidi Yahia, Bâtiment B');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'card'>('cod');
  const [cardNumber, setCardNumber] = useState('6280 •••• •••• 4812');
  const [cardExpiry, setCardExpiry] = useState('08/29');
  const [cardCvc, setCardCvc] = useState('842');
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  const wilaya = WILAYA_ZONES.find((w) => w.code === selectedWilayaCode) || WILAYA_ZONES[0];
  const subtotalDzd = items.reduce((sum, item) => sum + item.product.priceDzd * item.quantity, 0);
  const discountDzd =
    appliedPromo && subtotalDzd >= appliedPromo.minOrderDzd
      ? Math.round((subtotalDzd * appliedPromo.discountPercent) / 100)
      : 0;
  const shippingDzd = subtotalDzd >= FREE_SHIPPING_THRESHOLD_DZD ? 0 : wilaya.shippingDzd;
  const totalDzd = Math.max(0, subtotalDzd - discountDzd + shippingDzd);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    const order: Order = {
      id: `AHO-2026-${Math.floor(1055 + Math.random() * 8900)}`,
      customerName: fullName,
      phone,
      email,
      wilaya: lang === 'ar' ? wilaya.nameAr : wilaya.nameFr,
      commune,
      address,
      paymentMethod,
      items: items.map((i) => ({
        productId: i.product.id,
        name: i.product.name[lang],
        quantity: i.quantity,
        priceDzd: i.product.priceDzd,
      })),
      subtotalDzd,
      shippingDzd,
      discountDzd,
      totalDzd,
      status: 'confirmed',
      date: new Date().toISOString().slice(0, 10),
    };

    onPlaceOrder(order);
    setConfirmedOrder(order);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (confirmedOrder) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-8 py-16 lg:py-24">
        <div className="bg-white border border-[#252525]/12 p-8 sm:p-12 text-center space-y-6">
          <div className="w-14 h-14 mx-auto flex items-center justify-center bg-[#EFE9DE] text-[#B79A68]">
            <CheckCircle2 className="w-7 h-7" strokeWidth={1.6} />
          </div>

          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.16em] text-[#9B7F50] font-medium">
              {t.checkoutOrderNumber} · <span className="font-mono">{confirmedOrder.id}</span>
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[#252525]">
              {t.checkoutSuccessTitle}
            </h1>
            <p className="text-sm text-[#252525]/70 max-w-md mx-auto leading-relaxed">
              {t.checkoutSuccessSub}
            </p>
          </div>

          <div className="text-start bg-[#F8F6F1] border border-[#252525]/8 p-6 space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-[#252525]/60">{t.checkoutFullName}</span>
              <span className="font-medium">{confirmedOrder.customerName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#252525]/60">{t.checkoutWilaya}</span>
              <span className="font-medium">
                {confirmedOrder.wilaya} — {confirmedOrder.commune}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#252525]/60">{t.checkoutPaymentMethod}</span>
              <span className="font-medium">
                {confirmedOrder.paymentMethod === 'cod' ? t.checkoutCod : t.checkoutOnline}
              </span>
            </div>
            <div className="flex justify-between pt-3 border-t border-[#252525]/10 font-semibold text-base">
              <span>{t.cartTotal}</span>
              <span className="tabular-nums">{formatPrice(confirmedOrder.totalDzd, currency, lang)}</span>
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className="h-11 px-6 bg-[#252525] text-white text-xs font-medium uppercase tracking-wider hover:bg-[#B79A68] transition-colors cursor-pointer"
            >
              {t.checkoutViewAdmin}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className="h-11 px-6 border border-[#252525]/25 text-[#252525] text-xs font-medium uppercase tracking-wider hover:border-[#252525] transition-colors cursor-pointer"
            >
              {t.cartContinue}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12 lg:py-16">
      <div className="mb-8">
        <h1 className="font-serif text-4xl font-medium text-[#252525]">{t.checkoutTitle}</h1>
      </div>

      {/* Explicit Demo Notice */}
      <div className="mb-10 bg-[#EFE9DE] border border-[#B79A68]/40 px-5 py-4 flex items-start gap-3 text-xs sm:text-sm text-[#252525]">
        <Info className="w-4 h-4 text-[#9B7F50] shrink-0 mt-0.5" />
        <p className="leading-relaxed">{t.checkoutDemoNotice}</p>
      </div>

      {items.length === 0 ? (
        <div className="bg-white border border-[#252525]/10 p-12 text-center space-y-4">
          <p className="text-base text-[#252525]/70">{t.cartEmpty}</p>
          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className="h-11 px-7 bg-[#252525] text-white text-xs font-medium uppercase tracking-wider hover:bg-[#B79A68] transition-colors cursor-pointer"
          >
            {t.cartContinue}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Checkout Form */}
          <div className="lg:col-span-7 space-y-8">
            {/* Customer Info */}
            <section className="bg-white border border-[#252525]/10 p-6 sm:p-8 space-y-5">
              <h2 className="font-serif text-2xl font-medium text-[#252525] pb-3 border-b border-[#252525]/8">
                {t.checkoutCustomerInfo}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs uppercase tracking-wider text-[#252525]/65 mb-2">
                    {t.checkoutFullName}
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full h-11 px-3.5 bg-[#F8F6F1] border border-[#252525]/15 text-sm focus:border-[#B79A68] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#252525]/65 mb-2">
                    {t.checkoutPhone}
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full h-11 px-3.5 bg-[#F8F6F1] border border-[#252525]/15 text-sm tabular-nums focus:border-[#B79A68] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#252525]/65 mb-2">
                    {t.checkoutEmail}
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-11 px-3.5 bg-[#F8F6F1] border border-[#252525]/15 text-sm focus:border-[#B79A68] focus:outline-none"
                  />
                </div>
              </div>
            </section>

            {/* Delivery Info */}
            <section className="bg-white border border-[#252525]/10 p-6 sm:p-8 space-y-5">
              <h2 className="font-serif text-2xl font-medium text-[#252525] pb-3 border-b border-[#252525]/8">
                {t.checkoutDeliveryInfo}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#252525]/65 mb-2">
                    {t.checkoutWilaya}
                  </label>
                  <select
                    value={selectedWilayaCode}
                    onChange={(e) => setSelectedWilayaCode(e.target.value)}
                    className="w-full h-11 px-3.5 bg-[#F8F6F1] border border-[#252525]/15 text-sm focus:border-[#B79A68] focus:outline-none cursor-pointer"
                  >
                    {WILAYA_ZONES.filter((z) => z.active).map((z) => (
                      <option key={z.code} value={z.code}>
                        {lang === 'ar' ? z.nameAr : z.nameFr} ({formatPrice(z.shippingDzd, currency, lang)})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#252525]/65 mb-2">
                    {t.checkoutCommune}
                  </label>
                  <input
                    type="text"
                    required
                    value={commune}
                    onChange={(e) => setCommune(e.target.value)}
                    className="w-full h-11 px-3.5 bg-[#F8F6F1] border border-[#252525]/15 text-sm focus:border-[#B79A68] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs uppercase tracking-wider text-[#252525]/65 mb-2">
                    {t.checkoutAddress}
                  </label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full h-11 px-3.5 bg-[#F8F6F1] border border-[#252525]/15 text-sm focus:border-[#B79A68] focus:outline-none"
                  />
                </div>
              </div>
              <p className="text-xs text-[#252525]/60">
                {wilaya.courier} · {wilaya.estimatedDays}
              </p>
            </section>

            {/* Payment Selection */}
            <section className="bg-white border border-[#252525]/10 p-6 sm:p-8 space-y-4">
              <h2 className="font-serif text-2xl font-medium text-[#252525] pb-3 border-b border-[#252525]/8">
                {t.checkoutPaymentMethod}
              </h2>

              <label
                className={`flex items-start gap-3.5 p-4 border cursor-pointer transition-colors ${
                  paymentMethod === 'cod'
                    ? 'border-[#252525] bg-[#EFE9DE]/40'
                    : 'border-[#252525]/15 hover:border-[#252525]/40'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={paymentMethod === 'cod'}
                  onChange={() => setPaymentMethod('cod')}
                  className="mt-1 accent-[#252525]"
                />
                <Banknote className="w-5 h-5 text-[#B79A68] shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-medium text-[#252525]">{t.checkoutCod}</div>
                  <p className="text-xs text-[#252525]/65 mt-0.5">{t.checkoutCodDesc}</p>
                </div>
              </label>

              <label
                className={`flex items-start gap-3.5 p-4 border cursor-pointer transition-colors ${
                  paymentMethod === 'card'
                    ? 'border-[#252525] bg-[#EFE9DE]/40'
                    : 'border-[#252525]/15 hover:border-[#252525]/40'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={paymentMethod === 'card'}
                  onChange={() => setPaymentMethod('card')}
                  className="mt-1 accent-[#252525]"
                />
                <CreditCard className="w-5 h-5 text-[#B79A68] shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-medium text-[#252525]">{t.checkoutOnline}</div>
                  <p className="text-xs text-[#252525]/65 mt-0.5">{t.checkoutOnlineDesc}</p>
                </div>
              </label>

              {paymentMethod === 'card' && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  <div className="sm:col-span-3">
                    <label className="block text-[11px] uppercase tracking-wider text-[#252525]/60 mb-1.5">
                      {t.checkoutCardNumber}
                    </label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full h-10 px-3 bg-[#F8F6F1] border border-[#252525]/15 font-mono text-xs"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] uppercase tracking-wider text-[#252525]/60 mb-1.5">
                      {t.checkoutCardExpiry}
                    </label>
                    <input
                      type="text"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      className="w-full h-10 px-3 bg-[#F8F6F1] border border-[#252525]/15 font-mono text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-[#252525]/60 mb-1.5">
                      {t.checkoutCardCvc}
                    </label>
                    <input
                      type="text"
                      value={cardCvc}
                      onChange={(e) => setCardCvc(e.target.value)}
                      className="w-full h-10 px-3 bg-[#F8F6F1] border border-[#252525]/15 font-mono text-xs"
                    />
                  </div>
                </div>
              )}
            </section>
          </div>

          {/* Right Order Summary */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-white border border-[#252525]/10 p-6 sm:p-8 space-y-6">
            <h2 className="font-serif text-2xl font-medium text-[#252525] pb-3 border-b border-[#252525]/8">
              {t.checkoutSummary}
            </h2>

            <div className="space-y-4 max-h-80 overflow-y-auto pe-1">
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="flex items-center gap-3.5">
                  <div className="w-16 h-16 shrink-0 bg-[#EFE9DE]/60 overflow-hidden">
                    <StudioProductArtwork artworkKey={product.artworkKey} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-serif text-sm font-medium text-[#252525] line-clamp-1">
                      {product.name[lang]}
                    </p>
                    <p className="text-xs text-[#252525]/55 tabular-nums">
                      × {quantity}
                    </p>
                  </div>
                  <span className="text-sm font-medium tabular-nums">
                    {formatPrice(product.priceDzd * quantity, currency, lang)}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-2.5 text-sm pt-4 border-t border-[#252525]/10">
              <div className="flex justify-between text-[#252525]/70">
                <span>{t.cartSubtotal}</span>
                <span className="tabular-nums">{formatPrice(subtotalDzd, currency, lang)}</span>
              </div>
              {discountDzd > 0 && (
                <div className="flex justify-between text-[#9B7F50]">
                  <span>{t.cartDiscount} ({appliedPromo?.code})</span>
                  <span className="tabular-nums">-{formatPrice(discountDzd, currency, lang)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#252525]/70">
                <span>{t.cartShipping}</span>
                <span className="tabular-nums">
                  {shippingDzd === 0 ? 'Offert' : formatPrice(shippingDzd, currency, lang)}
                </span>
              </div>
              <div className="flex justify-between font-semibold text-lg pt-3 border-t border-[#252525]/10">
                <span>{t.cartTotal}</span>
                <span className="tabular-nums">{formatPrice(totalDzd, currency, lang)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full h-12 bg-[#252525] text-white text-xs font-medium uppercase tracking-[0.12em] hover:bg-[#B79A68] transition-colors cursor-pointer"
            >
              {t.checkoutConfirm}
            </button>

            <div className="flex items-center justify-center gap-2 text-[11px] text-[#252525]/55">
              <ShieldCheck className="w-4 h-4 text-[#B79A68]" />
              <span>Prototype UI/UX · Aucune carte réelle débitée</span>
            </div>
          </aside>
        </form>
      )}
    </div>
  );
};
