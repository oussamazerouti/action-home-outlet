import React from 'react';
import { ArrowRight, Instagram } from 'lucide-react';
import { CategoryId, Currency, Language, PageRoute, Product } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { ASSET_IMAGES } from '../data/products';
import { INSTAGRAM_GALLERY, TESTIMONIALS } from '../data/demoStoreData';
import { EditorialImage } from '../components/ProductVisual';
import { ProductCard } from '../components/ProductCard';

interface HomePageProps {
  lang: Language;
  currency: Currency;
  products: Product[];
  wishlist: string[];
  onToggleWishlist: (id: string) => void;
  onAddToCart: (product: Product, qty?: number) => void;
  onQuickView: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
  onNavigate: (route: PageRoute, category?: CategoryId) => void;
  onJumpToNewArrivalsShop: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  lang,
  currency,
  products,
  wishlist,
  onToggleWishlist,
  onAddToCart,
  onQuickView,
  onSelectProduct,
  onNavigate,
  onJumpToNewArrivalsShop,
}) => {
  const t = TRANSLATIONS[lang];

  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);
  const newArrivals = products.filter((p) => p.isNewArrival).slice(0, 4);

  const categories: {
    id: CategoryId;
    title: string;
    subtitle: string;
    image: string;
    count: number;
  }[] = [
    {
      id: 'vaisselle',
      title: t.catVaisselleTitle,
      subtitle: t.catVaisselleSub,
      image: ASSET_IMAGES.vaisselleCollection,
      count: products.filter((p) => p.category === 'vaisselle').length,
    },
    {
      id: 'decoration',
      title: t.catDecorationTitle,
      subtitle: t.catDecorationSub,
      image: ASSET_IMAGES.decorationCollection,
      count: products.filter((p) => p.category === 'decoration').length,
    },
    {
      id: 'cosmetique',
      title: t.catCosmetiqueTitle,
      subtitle: t.catCosmetiqueSub,
      image: ASSET_IMAGES.cosmetiqueCollection,
      count: products.filter((p) => p.category === 'cosmetique').length,
    },
  ];

  return (
    <div className="w-full">
      {/* 1. CINEMATIC HERO SECTION */}
      <section className="relative w-full min-h-[76vh] lg:min-h-[82vh] flex items-center overflow-hidden bg-[#252525]">
        <EditorialImage
          src={ASSET_IMAGES.heroLiving}
          alt={t.heroHeadline}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className={`absolute inset-0 ${
            lang === 'ar'
              ? 'bg-gradient-to-l from-[#252525]/82 via-[#252525]/48 to-transparent'
              : 'bg-gradient-to-r from-[#252525]/82 via-[#252525]/48 to-transparent'
          }`}
        />
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-8 py-20 lg:py-28">
          <div className="max-w-2xl space-y-6 text-white">
            <p className="text-xs uppercase tracking-[0.2em] text-[#EFE9DE]/90 font-medium">
              {t.heroKicker}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.08] tracking-tight text-balance">
              {t.heroHeadline}
            </h1>
            <p className="text-base sm:text-lg text-[#F8F6F1]/88 leading-relaxed max-w-xl">
              {t.heroSubtext}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('shop')}
                className="h-12 px-7 bg-[#B79A68] text-white text-xs font-medium uppercase tracking-[0.12em] hover:bg-[#9B7F50] transition-colors inline-flex items-center gap-2.5 whitespace-nowrap cursor-pointer"
              >
                <span>{t.heroCtaPrimary}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </button>
              <button
                type="button"
                onClick={onJumpToNewArrivalsShop}
                className="h-12 px-7 bg-white/12 backdrop-blur-sm border border-white/45 text-white text-xs font-medium uppercase tracking-[0.12em] hover:bg-white hover:text-[#252525] transition-colors whitespace-nowrap cursor-pointer"
              >
                {t.heroCtaSecondary}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THREE LARGE CATEGORY CARDS */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-20 lg:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#9B7F50] font-medium mb-2">
              {t.categoriesKicker}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#252525] text-balance">
              {t.categoriesTitle}
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onNavigate('category', cat.id)}
              className="group relative aspect-[4/5] sm:aspect-[4/4.6] overflow-hidden bg-[#EFE9DE] text-start cursor-pointer"
            >
              <EditorialImage
                src={cat.image}
                alt={cat.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#252525]/85 via-[#252525]/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 text-white space-y-2">
                <span className="block text-[11px] uppercase tracking-[0.16em] text-[#EFE9DE]/80 tabular-nums">
                  0{cat.id === 'vaisselle' ? 1 : cat.id === 'decoration' ? 2 : 3} · {cat.count} {t.resultsCount}
                </span>
                <h3 className="font-serif text-3xl font-medium tracking-wide">{cat.title}</h3>
                <p className="text-sm text-[#F8F6F1]/80 line-clamp-2">{cat.subtitle}</p>
                <div className="pt-2 inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#B79A68] font-medium group-hover:gap-3 transition-all">
                  <span>{t.exploreCategory}</span>
                  <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 3. BEST SELLERS SECTION */}
      <section className="bg-white border-y border-[#252525]/8 py-20 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#9B7F50] font-medium mb-2">
                {t.bestSellersKicker}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#252525]">
                {t.bestSellersTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] font-medium text-[#252525] hover:text-[#B79A68] transition-colors pb-1 border-b border-[#252525]/30 self-start sm:self-auto cursor-pointer"
            >
              <span>{t.viewAllShop}</span>
              <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map((product) => (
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
        </div>
      </section>

      {/* 4. PROMOTIONAL EDITORIAL BANNER */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch bg-[#EFE9DE] border border-[#252525]/8 overflow-hidden">
          <div className="lg:col-span-6 p-8 sm:p-12 lg:p-16 flex flex-col justify-center space-y-5">
            <p className="text-xs uppercase tracking-[0.18em] text-[#9B7F50] font-medium">
              {t.promoKicker}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#252525] leading-tight text-balance">
              {t.promoTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#252525]/75 leading-relaxed max-w-lg">
              {t.promoBody}
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('shop')}
                className="h-12 px-7 bg-[#252525] text-white text-xs font-medium uppercase tracking-[0.12em] hover:bg-[#B79A68] transition-colors inline-flex items-center gap-2.5 cursor-pointer"
              >
                <span>{t.promoCta}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 min-h-[300px] lg:min-h-[440px] relative">
            <EditorialImage
              src={ASSET_IMAGES.promoSignature}
              alt={t.promoTitle}
              className="w-full h-full object-cover lg:absolute lg:inset-0"
            />
          </div>
        </div>
      </section>

      {/* 5. NEW ARRIVALS SECTION */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 pb-20 lg:pb-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#9B7F50] font-medium mb-2">
              {t.newArrivalsKicker}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#252525]">
              {t.newArrivalsTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={onJumpToNewArrivalsShop}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] font-medium text-[#252525] hover:text-[#B79A68] transition-colors pb-1 border-b border-[#252525]/30 self-start sm:self-auto cursor-pointer"
          >
            <span>{t.viewAllShop}</span>
            <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newArrivals.map((product) => (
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
      </section>

      {/* 6. BRAND PRESENTATION SECTION */}
      <section className="bg-[#252525] text-[#F8F6F1] py-20 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 relative min-h-[320px] lg:min-h-[460px] overflow-hidden">
              <EditorialImage
                src={ASSET_IMAGES.atelierStory}
                alt={t.storyTitle}
                className="w-full h-full object-cover lg:absolute lg:inset-0"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-xs uppercase tracking-[0.2em] text-[#B79A68] font-medium">
                {t.storyKicker}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-medium leading-[1.15] text-white text-balance">
                {t.storyTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#F8F6F1]/78 leading-relaxed max-w-xl">
                {t.storyBody}
              </p>

              {/* Quantitative proof row placed directly adjacent to brand claim */}
              <div className="grid grid-cols-3 gap-6 pt-8 mt-2 border-t border-[#F8F6F1]/15">
                <div>
                  <div className="font-serif text-3xl sm:text-4xl text-[#B79A68] tabular-nums">
                    18+
                  </div>
                  <div className="text-xs text-[#F8F6F1]/70 mt-1">{t.storyStat1Label}</div>
                </div>
                <div>
                  <div className="font-serif text-3xl sm:text-4xl text-[#B79A68] tabular-nums">
                    48
                  </div>
                  <div className="text-xs text-[#F8F6F1]/70 mt-1">{t.storyStat2Label}</div>
                </div>
                <div>
                  <div className="font-serif text-3xl sm:text-4xl text-[#B79A68] tabular-nums">
                    99%
                  </div>
                  <div className="text-xs text-[#F8F6F1]/70 mt-1">{t.storyStat3Label}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CUSTOMER TESTIMONIALS */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-20 lg:py-24">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs uppercase tracking-[0.18em] text-[#9B7F50] font-medium mb-2">
            {t.testimonialsKicker}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#252525]">
            {t.testimonialsTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {TESTIMONIALS.map((item) => (
            <blockquote
              key={item.id}
              className="bg-white border border-[#252525]/8 p-8 flex flex-col justify-between gap-6"
            >
              <p className="font-serif text-lg sm:text-xl leading-relaxed text-[#252525]/90 italic">
                “{item.quote[lang]}”
              </p>
              <footer className="pt-4 border-t border-[#252525]/8">
                <div className="text-sm font-semibold text-[#252525]">{item.name}</div>
                <div className="text-xs text-[#252525]/55 mt-0.5 flex items-center gap-1.5">
                  <span>{item.location}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#9B7F50]">{item.product}</span>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* 8. INSTAGRAM-STYLE VISUAL GALLERY */}
      <section className="bg-white border-t border-[#252525]/8 py-20 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#9B7F50] font-medium mb-2">
                {t.igKicker}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#252525]">
                {t.igTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] font-medium text-[#252525] hover:text-[#B79A68] cursor-pointer"
            >
              <Instagram className="w-4 h-4" />
              <span>@actionhomeoutlet</span>
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {INSTAGRAM_GALLERY.map((post) => (
              <button
                key={post.id}
                type="button"
                onClick={() => onNavigate('shop')}
                className="group relative aspect-[3/4] overflow-hidden bg-[#EFE9DE] text-start cursor-pointer"
              >
                <EditorialImage
                  src={post.image}
                  alt={post.caption[lang]}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#252525]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col justify-end p-4 text-white">
                  <span className="text-[10px] uppercase tracking-[0.15em] text-[#B79A68] mb-1">
                    {post.tag}
                  </span>
                  <p className="text-xs leading-snug">{post.caption[lang]}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
