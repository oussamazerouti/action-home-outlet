import React, { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import {
  CartItem,
  CategoryId,
  Currency,
  CustomerProfile,
  Language,
  Order,
  PageRoute,
  Product,
  PromoCode,
  WilayaZone,
} from './types';
import { INITIAL_PRODUCTS } from './data/products';
import {
  INITIAL_CUSTOMERS,
  INITIAL_ORDERS,
  INITIAL_PROMOS,
  WILAYA_ZONES,
} from './data/demoStoreData';
import { TRANSLATIONS } from './data/translations';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { SearchOverlay } from './components/SearchOverlay';
import { CartDrawer } from './components/CartDrawer';
import { QuickViewModal } from './components/QuickViewModal';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { CategoryPage } from './pages/CategoryPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { AccountPage } from './pages/AccountPage';
import { AdminDashboard } from './pages/AdminDashboard';

export default function App() {
  const [lang, setLang] = useState<Language>('fr');
  const [currency, setCurrency] = useState<Currency>('DZD');
  const [route, setRoute] = useState<PageRoute>('home');
  const [activeCategory, setActiveCategory] = useState<CategoryId | null>(null);
  const [shopInitialSort, setShopInitialSort] = useState<'featured' | 'newest'>('featured');

  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [customers] = useState<CustomerProfile[]>(INITIAL_CUSTOMERS);
  const [wilayas, setWilayas] = useState<WilayaZone[]>(WILAYA_ZONES);
  const [promos, setPromos] = useState<PromoCode[]>(INITIAL_PROMOS);

  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>(['v-01', 'd-01']);
  const [appliedPromo, setAppliedPromo] = useState<PromoCode | null>(null);

  const [selectedProduct, setSelectedProduct] = useState<Product>(INITIAL_PRODUCTS[0]);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const t = TRANSLATIONS[lang];

  // Sync HTML lang and RTL direction
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const navigate = (nextRoute: PageRoute, category?: CategoryId) => {
    setRoute(nextRoute);
    if (nextRoute === 'category' && category) {
      setActiveCategory(category);
    } else if (nextRoute !== 'category') {
      setActiveCategory(null);
    }
    if (nextRoute === 'shop') {
      setShopInitialSort('featured');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToNewArrivals = () => {
    setShopInitialSort('newest');
    setRoute('shop');
    setActiveCategory(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    setRoute('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const handleAddToCart = (product: Product, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + qty } : i
        );
      }
      return [...prev, { product, quantity: qty }];
    });
    setToastMessage(product.name[lang]);
    setTimeout(() => {
      setToastMessage((curr) => (curr === product.name[lang] ? null : curr));
    }, 2800);
  };

  const handleUpdateCartQty = (productId: string, qty: number) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((i) => i.product.id !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i.product.id === productId ? { ...i, quantity: qty } : i))
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart((prev) => prev.filter((i) => i.product.id !== productId));
  };

  const handlePlaceOrder = (order: Order) => {
    setOrders((prev) => [order, ...prev]);
    setCart([]);
    setAppliedPromo(null);
  };

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Separate Admin Interface View
  if (route === 'admin') {
    return (
      <AdminDashboard
        lang={lang}
        currency={currency}
        products={products}
        setProducts={setProducts}
        orders={orders}
        setOrders={setOrders}
        customers={customers}
        wilayas={wilayas}
        setWilayas={setWilayas}
        promos={promos}
        setPromos={setPromos}
        onExitAdmin={() => navigate('home')}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F6F1] text-[#252525]">
      <Header
        lang={lang}
        setLang={setLang}
        currency={currency}
        setCurrency={setCurrency}
        currentRoute={route}
        activeCategory={activeCategory}
        cartCount={totalCartItems}
        wishlistCount={wishlist.length}
        onNavigate={navigate}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1">
        {route === 'home' && (
          <HomePage
            lang={lang}
            currency={currency}
            products={products}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
            onQuickView={(p) => setQuickViewProduct(p)}
            onSelectProduct={handleSelectProduct}
            onNavigate={navigate}
            onJumpToNewArrivalsShop={handleJumpToNewArrivals}
          />
        )}

        {route === 'shop' && (
          <ShopPage
            lang={lang}
            currency={currency}
            products={products}
            wishlist={wishlist}
            initialSort={shopInitialSort}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
            onQuickView={(p) => setQuickViewProduct(p)}
            onSelectProduct={handleSelectProduct}
          />
        )}

        {route === 'category' && activeCategory && (
          <CategoryPage
            categoryId={activeCategory}
            lang={lang}
            currency={currency}
            products={products}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
            onQuickView={(p) => setQuickViewProduct(p)}
            onSelectProduct={handleSelectProduct}
            onNavigate={navigate}
          />
        )}

        {route === 'product' && (
          <ProductDetailPage
            product={selectedProduct}
            allProducts={products}
            lang={lang}
            currency={currency}
            wishlist={wishlist}
            isWishlisted={wishlist.includes(selectedProduct.id)}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
            onQuickView={(p) => setQuickViewProduct(p)}
            onSelectProduct={handleSelectProduct}
            onNavigate={navigate}
          />
        )}

        {route === 'checkout' && (
          <CheckoutPage
            lang={lang}
            currency={currency}
            items={cart}
            appliedPromo={appliedPromo}
            onPlaceOrder={handlePlaceOrder}
            onNavigate={navigate}
          />
        )}

        {route === 'account' && (
          <AccountPage
            lang={lang}
            currency={currency}
            orders={orders}
            products={products}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
            onSelectProduct={handleSelectProduct}
          />
        )}
      </main>

      <Footer lang={lang} onNavigate={navigate} />

      {/* Overlays & Modals */}
      <SearchOverlay
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        products={products}
        lang={lang}
        currency={currency}
        onSelectProduct={handleSelectProduct}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        lang={lang}
        currency={currency}
        appliedPromo={appliedPromo}
        promoCodes={promos}
        onApplyPromo={setAppliedPromo}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveFromCart}
        onCheckout={() => navigate('checkout')}
        onContinueShopping={() => navigate('shop')}
      />

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        lang={lang}
        currency={currency}
        isWishlisted={quickViewProduct ? wishlist.includes(quickViewProduct.id) : false}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
        onViewFull={handleSelectProduct}
      />

      {/* Non-intrusive Add-to-Bag Toast */}
      {toastMessage && (
        <div className="fixed bottom-5 end-5 z-40 bg-[#252525] text-white px-4 py-3 shadow-xl border border-[#B79A68]/40 flex items-center gap-3 max-w-sm">
          <Check className="w-4 h-4 text-[#B79A68] shrink-0" />
          <div className="text-xs min-w-0">
            <span className="text-[#B79A68] font-medium me-1.5">{t.addedToCart}:</span>
            <span className="truncate">{toastMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setIsCartOpen(true);
            }}
            className="text-[11px] uppercase tracking-wider underline text-[#EFE9DE] hover:text-[#B79A68] shrink-0 cursor-pointer"
          >
            {t.cartTitle}
          </button>
        </div>
      )}
    </div>
  );
}
