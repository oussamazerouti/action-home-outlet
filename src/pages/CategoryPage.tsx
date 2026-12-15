import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { CategoryId, Currency, Language, PageRoute, Product } from '../types';
import { ASSET_IMAGES } from '../data/products';
import { TRANSLATIONS } from '../data/translations';
import { EditorialImage } from '../components/ProductVisual';
import { ProductCard } from '../components/ProductCard';

interface CategoryPageProps {
  categoryId: CategoryId;
  lang: Language;
  currency: Currency;
  products: Product[];
  wishlist: string[];
  onToggleWishlist: (id: string) => void;
  onAddToCart: (product: Product, qty?: number) => void;
  onQuickView: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
  onNavigate: (route: PageRoute, category?: CategoryId) => void;
}

const CATEGORY_COPY: Record<
  CategoryId,
  {
    image: string;
    editorialTitle: Record<Language, string>;
    editorialLead: Record<Language, string>;
    highlights: Record<Language, string[]>;
  }
> = {
  vaisselle: {
    image: ASSET_IMAGES.vaisselleCollection,
    editorialTitle: {
      fr: 'L’Art de la Table & Céramiques d’Auteur',
      en: 'The Art of Dining & Artisanal Ceramics',
      ar: 'فن المائدة والخزف الحرفي الرفيع',
    },
    editorialLead: {
      fr: 'Porcelaine côtelée cuite à haute température, grès minéral moucheté et couverts en laiton champagne pour sublimer chaque moment de partage.',
      en: 'High-fired fluted porcelain, speckled mineral stoneware, and champagne-brushed cutlery designed for elevated daily dining.',
      ar: 'بورسلين مضلع مشوي بدرجة حرارة عالية، خزف حجري مرقط، وأدوات مائدة بلون الشامبانيا لتجعل كل وجبة لحظة استثنائية.',
    },
    highlights: {
      fr: ['Porcelaine vitrifiée', 'Grès chamotté naturel', 'Finition or champagne'],
      en: ['Vitrified porcelain', 'Natural speckled stoneware', 'Champagne gold detailing'],
      ar: ['بورسلين مزجج فاخر', 'خزف حجري طبيعي', 'لمسات ذهب الشامبانيا'],
    },
  },
  decoration: {
    image: ASSET_IMAGES.decorationCollection,
    editorialTitle: {
      fr: 'Objets Architecturaux & Matières Minérales',
      en: 'Architectural Objects & Raw Stone',
      ar: 'تحف معمارية وخامات حجرية أصيلة',
    },
    editorialLead: {
      fr: 'Vases sculptés dans le travertin massif, amphores cannelées mates et bougeoirs élancés en laiton brossé pour structurer l’espace avec sérénité.',
      en: 'Solid carved travertine vessels, matte fluted amphoras, and slender brass taper holders that anchor contemporary interiors.',
      ar: 'مزهريات منحوتة من حجر الترافرتين الصلب، جرار مطفأة مضلعة، وحوامل شموع نحاسية تضفي سكينة وأناقة على المساحات.',
    },
    highlights: {
      fr: ['Travertin pur taillé', 'Laiton massif tourné', 'Laine bouclée écrue'],
      en: ['Solid honed travertine', 'Turned solid brass', 'Tactile ecru bouclé'],
      ar: ['ترافرتين طبيعي منحوت', 'نحاس صلب مصقول', 'صوف بوكليه دافئ'],
    },
  },
  cosmetique: {
    image: ASSET_IMAGES.cosmetiqueCollection,
    editorialTitle: {
      fr: 'Apothicaire Botanique & Parfums d’Intérieur',
      en: 'Botanical Apothecary & Home Fragrance',
      ar: 'عناية نباتية فاخرة وعطور منزلية',
    },
    editorialLead: {
      fr: 'Formules concentrées en actifs végétaux purs, savons surgras saponifiés à froid et bougies ambrées coulées à la main pour un rituel sensoriel complet.',
      en: 'Concentrated botanical actives, cold-process superfatted soaps, and hand-poured amber candles crafted for restorative daily rituals.',
      ar: 'تركيبات غنية بالمستخلصات النباتية النقية، صابون بارد حرفي وشموع عنبرية مصبوبة يدوياً لطقوس عناية متكاملة.',
    },
    highlights: {
      fr: ['99% d’origine naturelle', 'Verre apothicaire ambré', 'Cires & huiles botaniques'],
      en: ['99% natural origin', 'UV amber apothecary glass', 'Botanical waxes & oils'],
      ar: ['مكونات طبيعية بنسبة 99%', 'زجاج عنبري واقٍ', 'زيوت وشموع نباتية نقية'],
    },
  },
};

export const CategoryPage: React.FC<CategoryPageProps> = ({
  categoryId,
  lang,
  currency,
  products,
  wishlist,
  onToggleWishlist,
  onAddToCart,
  onQuickView,
  onSelectProduct,
  onNavigate,
}) => {
  const t = TRANSLATIONS[lang];
  const copy = CATEGORY_COPY[categoryId];
  const categoryProducts = products.filter((p) => p.category === categoryId);

  const categoryName =
    categoryId === 'vaisselle'
      ? t.catVaisselleTitle
      : categoryId === 'decoration'
      ? t.catDecorationTitle
      : t.catCosmetiqueTitle;

  return (
    <div className="w-full">
      {/* Category Hero */}
      <section className="relative bg-[#252525] text-white overflow-hidden">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 px-4 sm:px-8 lg:px-14 py-14 lg:py-20 flex flex-col justify-center space-y-5">
            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#B79A68] hover:text-white transition-colors self-start cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" />
              <span>{t.navShop}</span>
            </button>
            <p className="text-xs uppercase tracking-[0.18em] text-[#EFE9DE]/70">
              {categoryName}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium leading-tight text-balance">
              {copy.editorialTitle[lang]}
            </h1>
            <p className="text-sm sm:text-base text-[#F8F6F1]/80 leading-relaxed max-w-lg">
              {copy.editorialLead[lang]}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs text-[#B79A68]">
              {copy.highlights[lang].map((item, idx) => (
                <React.Fragment key={item}>
                  {idx > 0 && <span className="text-white/30" aria-hidden="true">·</span>}
                  <span>{item}</span>
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 relative min-h-[280px] lg:min-h-[420px]">
            <EditorialImage
              src={copy.image}
              alt={categoryName}
              className="w-full h-full object-cover lg:absolute lg:inset-0"
            />
          </div>
        </div>
      </section>

      {/* Category Switcher + Product Grid */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-14 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 mb-10 border-b border-[#252525]/10">
          <div className="flex flex-wrap items-center gap-2">
            {(['vaisselle', 'decoration', 'cosmetique'] as CategoryId[]).map((cid) => (
              <button
                key={cid}
                type="button"
                onClick={() => onNavigate('category', cid)}
                className={`h-10 px-5 text-xs font-medium uppercase tracking-wider border transition-colors cursor-pointer ${
                  categoryId === cid
                    ? 'bg-[#252525] text-white border-[#252525]'
                    : 'bg-white text-[#252525]/70 border-[#252525]/15 hover:border-[#252525]'
                }`}
              >
                {cid === 'vaisselle'
                  ? t.catVaisselleTitle
                  : cid === 'decoration'
                  ? t.catDecorationTitle
                  : t.catCosmetiqueTitle}
              </button>
            ))}
          </div>
          <span className="text-xs uppercase tracking-[0.12em] text-[#252525]/55 tabular-nums">
            {categoryProducts.length} {t.resultsCount}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {categoryProducts.map((product) => (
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
    </div>
  );
};
