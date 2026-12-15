import { CustomerProfile, Order, PromoCode, WilayaZone } from '../types';
import { ASSET_IMAGES } from './products';

export const WILAYA_ZONES: WilayaZone[] = [
  { code: '16', nameFr: '16 - Alger', nameAr: '16 - الجزائر العاصمة', shippingDzd: 500, estimatedDays: '24h – 48h', courier: 'Action Express', active: true },
  { code: '09', nameFr: '09 - Blida', nameAr: '09 - البليدة', shippingDzd: 600, estimatedDays: '24h – 48h', courier: 'Action Express', active: true },
  { code: '35', nameFr: '35 - Boumerdès', nameAr: '35 - بومرداس', shippingDzd: 650, estimatedDays: '48h', courier: 'Action Express', active: true },
  { code: '42', nameFr: '42 - Tipaza', nameAr: '42 - تيبازة', shippingDzd: 650, estimatedDays: '48h', courier: 'Action Express', active: true },
  { code: '31', nameFr: '31 - Oran', nameAr: '31 - وهران', shippingDzd: 800, estimatedDays: '2 – 3 jours', courier: 'Yalidine Express', active: true },
  { code: '25', nameFr: '25 - Constantine', nameAr: '25 - قسنطينة', shippingDzd: 800, estimatedDays: '2 – 3 jours', courier: 'Yalidine Express', active: true },
  { code: '19', nameFr: '19 - Sétif', nameAr: '19 - سطيف', shippingDzd: 750, estimatedDays: '2 – 3 jours', courier: 'ZR Express', active: true },
  { code: '06', nameFr: '06 - Béjaïa', nameAr: '06 - بجاية', shippingDzd: 750, estimatedDays: '2 – 3 jours', courier: 'ZR Express', active: true },
  { code: '15', nameFr: '15 - Tizi Ouzou', nameAr: '15 - تيزي وزو', shippingDzd: 700, estimatedDays: '48h – 72h', courier: 'ZR Express', active: true },
  { code: '23', nameFr: '23 - Annaba', nameAr: '23 - عنابة', shippingDzd: 850, estimatedDays: '2 – 4 jours', courier: 'Yalidine Express', active: true },
  { code: '13', nameFr: '13 - Tlemcen', nameAr: '13 - تلمسان', shippingDzd: 900, estimatedDays: '3 – 4 jours', courier: 'Yalidine Express', active: true },
  { code: '30', nameFr: '30 - Ouargla', nameAr: '30 - ورقلة', shippingDzd: 1100, estimatedDays: '3 – 5 jours', courier: 'Yalidine Express', active: true },
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'AHO-2026-1048',
    customerName: 'Meriem Benali',
    phone: '0554 82 19 30',
    email: 'meriem.benali@example.dz',
    wilaya: '16 - Alger',
    commune: 'Hydra',
    address: '14 Rue Yahia Mazouni, Hydra',
    paymentMethod: 'cod',
    items: [
      { productId: 'v-01', name: 'Service d’Assiettes Côtelées Solène (6 pcs)', quantity: 1, priceDzd: 14800 },
      { productId: 'c-04', name: 'Bougie Parfumée Ambre & Bois de Oud', quantity: 2, priceDzd: 4800 },
    ],
    subtotalDzd: 24400,
    shippingDzd: 0,
    discountDzd: 0,
    totalDzd: 24400,
    status: 'delivered',
    date: '2026-12-12',
  },
  {
    id: 'AHO-2026-1049',
    customerName: 'Yacine Khelifi',
    phone: '0661 45 90 12',
    email: 'yacine.k@example.dz',
    wilaya: '31 - Oran',
    commune: 'Canastel',
    address: 'Résidence Les Falaises, Bloc B',
    paymentMethod: 'card',
    items: [
      { productId: 'd-01', name: 'Vase Arche Sculpté en Travertin Pur', quantity: 1, priceDzd: 13400 },
      { productId: 'd-03', name: 'Paire de Bougeoirs Élan en Laiton Brossé', quantity: 1, priceDzd: 8600 },
    ],
    subtotalDzd: 22000,
    shippingDzd: 0,
    discountDzd: 2200,
    totalDzd: 19800,
    status: 'shipped',
    date: '2026-12-13',
  },
  {
    id: 'AHO-2026-1050',
    customerName: 'Lina Boudiaf',
    phone: '0770 31 64 88',
    email: 'lina.boudiaf@example.dz',
    wilaya: '25 - Constantine',
    commune: 'Nouvelle Ville Ali Mendjeli',
    address: 'UV 07 Villa N° 42',
    paymentMethod: 'cod',
    items: [
      { productId: 'c-01', name: 'Sérum Éclat Botanique Acide Hyaluronique & Rose', quantity: 1, priceDzd: 4900 },
      { productId: 'c-02', name: 'Crème Velours Nuit Jasmin & Argousier', quantity: 1, priceDzd: 5600 },
    ],
    subtotalDzd: 10500,
    shippingDzd: 800,
    discountDzd: 0,
    totalDzd: 11300,
    status: 'confirmed',
    date: '2026-12-14',
  },
  {
    id: 'AHO-2026-1051',
    customerName: 'Amira Mansouri',
    phone: '0550 98 22 04',
    email: 'amira.mansouri@example.dz',
    wilaya: '16 - Alger',
    commune: 'Cheraga',
    address: 'Lotissement El Qods N° 18',
    paymentMethod: 'cod',
    items: [
      { productId: 'v-05', name: 'Plateau de Service Travertin & Laiton', quantity: 1, priceDzd: 12900 },
    ],
    subtotalDzd: 12900,
    shippingDzd: 500,
    discountDzd: 0,
    totalDzd: 13400,
    status: 'pending',
    date: '2026-12-15',
  },
];

export const INITIAL_CUSTOMERS: CustomerProfile[] = [
  { id: 'CUS-01', name: 'Meriem Benali', email: 'meriem.benali@example.dz', phone: '0554 82 19 30', wilaya: 'Alger', ordersCount: 6, totalSpentDzd: 94200, joinedDate: '2026-04-12', tier: 'VIP' },
  { id: 'CUS-02', name: 'Yacine Khelifi', email: 'yacine.k@example.dz', phone: '0661 45 90 12', wilaya: 'Oran', ordersCount: 4, totalSpentDzd: 58600, joinedDate: '2026-06-03', tier: 'Privilège' },
  { id: 'CUS-03', name: 'Lina Boudiaf', email: 'lina.boudiaf@example.dz', phone: '0770 31 64 88', wilaya: 'Constantine', ordersCount: 3, totalSpentDzd: 36400, joinedDate: '2026-08-19', tier: 'Privilège' },
  { id: 'CUS-04', name: 'Amira Mansouri', email: 'amira.mansouri@example.dz', phone: '0550 98 22 04', wilaya: 'Alger', ordersCount: 2, totalSpentDzd: 21800, joinedDate: '2026-10-08', tier: 'Standard' },
  { id: 'CUS-05', name: 'Karim Ziani', email: 'karim.ziani@example.dz', phone: '0662 11 73 45', wilaya: 'Sétif', ordersCount: 5, totalSpentDzd: 71900, joinedDate: '2026-05-21', tier: 'VIP' },
];

export const INITIAL_PROMOS: PromoCode[] = [
  {
    code: 'BIENVENUE10',
    discountPercent: 10,
    description: {
      fr: '10% de remise sur la première commande',
      en: '10% off your first order',
      ar: 'خصم 10% على الطلب الأول',
    },
    active: true,
    usageCount: 142,
    minOrderDzd: 5000,
  },
  {
    code: 'AHO2026',
    discountPercent: 15,
    description: {
      fr: '15% sur les coffrets Vaisselle & Décoration dès 18 000 DZD',
      en: '15% off orders above 18,000 DZD',
      ar: 'خصم 15% للطلبات فوق 18,000 دج',
    },
    active: true,
    usageCount: 68,
    minOrderDzd: 18000,
  },
  {
    code: 'PRIVILEGE20',
    discountPercent: 20,
    description: {
      fr: 'Offre membres VIP — 20% dès 30 000 DZD',
      en: 'VIP Member Offer — 20% off above 30,000 DZD',
      ar: 'عرض كبار الشخصيات — 20% فوق 30,000 دج',
    },
    active: false,
    usageCount: 19,
    minOrderDzd: 30000,
  },
];

export const REVENUE_SERIES = {
  monthly: [
    { label: 'Juil', revenueDzd: 420000, orders: 34 },
    { label: 'Août', revenueDzd: 515000, orders: 41 },
    { label: 'Sept', revenueDzd: 640000, orders: 52 },
    { label: 'Oct', revenueDzd: 785000, orders: 61 },
    { label: 'Nov', revenueDzd: 940000, orders: 74 },
    { label: 'Déc', revenueDzd: 1180000, orders: 92 },
  ],
  weekly: [
    { label: 'Sam', revenueDzd: 145000, orders: 11 },
    { label: 'Dim', revenueDzd: 182000, orders: 14 },
    { label: 'Lun', revenueDzd: 129000, orders: 10 },
    { label: 'Mar', revenueDzd: 168000, orders: 13 },
    { label: 'Mer', revenueDzd: 214000, orders: 17 },
    { label: 'Jeu', revenueDzd: 248000, orders: 19 },
    { label: 'Ven', revenueDzd: 94000, orders: 8 },
  ],
};

export const TESTIMONIALS = [
  {
    id: 't-1',
    name: 'Meriem Benali',
    location: 'Hydra, Alger',
    product: 'Service Solène & Bougeoirs Élan',
    quote: {
      fr: 'La qualité de la porcelaine côtelée dépasse tout ce que j’avais trouvé localement. Chaque dîner à la maison prend immédiatement l’allure d’une table de magazine.',
      en: 'The fluted porcelain craftsmanship exceeds expectations. Every dinner at home instantly feels like a curated editorial table.',
      ar: 'جودة البورسلين المضلع تفوق التوقعات. كل عشاء في المنزل أصبح يبدو وكأنه لوحة فنية راقية.',
    },
  },
  {
    id: 't-2',
    name: 'Yacine Khelifi',
    location: 'Canastel, Oran',
    product: 'Vase Arche en Travertin Pur',
    quote: {
      fr: 'Emballage irréprochable jusqu’à Oran en 48h. La pierre de travertin a un veinage naturel magnifique et un vrai poids architectural.',
      en: 'Impeccable packaging delivered to Oran in 48 hours. The solid travertine has gorgeous natural veining and architectural weight.',
      ar: 'تغليف متقن وتوصيل سريع إلى وهران خلال 48 ساعة. حجر الترافرتين طبيعي وذو حضور معماري لافت.',
    },
  },
  {
    id: 't-3',
    name: 'Lina Boudiaf',
    location: 'Constantine',
    product: 'Sérum Éclat & Bougie Ambre & Oud',
    quote: {
      fr: 'Le sérum à la rose musquée laisse la peau veloutée sans fini gras, et la bougie embaume tout le salon même éteinte. Mon nouveau rituel du soir.',
      en: 'The rosehip serum leaves skin velvety without residue, and the amber oud candle scents the whole living room. My new evening ritual.',
      ar: 'السيروم يترك البشرة ناعمة ومشرقة، والشمعة تملأ الصالون بعبقها الفاخر. أصبحت روتيني المسائي المفضل.',
    },
  },
];

export const INSTAGRAM_GALLERY = [
  { id: 'ig-1', image: ASSET_IMAGES.heroLiving, caption: { fr: 'Lumière dorée sur notre table en travertin', en: 'Golden hour on our travertine dining table', ar: 'إضاءة ذهبية على مائدة الترافرتين' }, tag: '@actionhomeoutlet' },
  { id: 'ig-2', image: ASSET_IMAGES.vaisselleCollection, caption: { fr: 'Rituels du matin · Solène & Or Champagne', en: 'Morning rituals · Solène & Champagne Gold', ar: 'طقوس الصباح · بورسلين وذهب شامبانيا' }, tag: 'Vaisselle' },
  { id: 'ig-3', image: ASSET_IMAGES.decorationCollection, caption: { fr: 'Dialogue minéral : travertin, céramique et laiton', en: 'Mineral dialogue: travertine, ceramic & brass', ar: 'حوار الخامات: الترافرتين والسيراميك والنحاس' }, tag: 'Décoration' },
  { id: 'ig-4', image: ASSET_IMAGES.cosmetiqueCollection, caption: { fr: 'Formules botaniques sur pierre brute', en: 'Botanical skincare on raw travertine', ar: 'تركيبات نباتية على الحجر الطبيعي' }, tag: 'Cosmétique' },
  { id: 'ig-5', image: ASSET_IMAGES.promoSignature, caption: { fr: 'L’art du coffret d’intérieur', en: 'The art of the curated home gift', ar: 'فن تنسيق أطقم الهدايا المنزلية' }, tag: 'Atelier' },
  { id: 'ig-6', image: ASSET_IMAGES.atelierStory, caption: { fr: 'Dans notre showroom d’Hydra', en: 'Inside our Hydra showroom', ar: 'من داخل صالة العرض في حيدرة' }, tag: 'Showroom' },
];
