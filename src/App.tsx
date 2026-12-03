import { useEffect, useMemo, useState } from 'react';
import { ShieldCheck, Sparkles, Truck, Undo2 } from 'lucide-react';
import { INITIAL_ORDERS, PICKUP_POINTS, PRODUCTS } from './data/catalog';
import {
  ActiveWorkspaceView,
  CartItem,
  CategoryId,
  OrderRecord,
  OrderStatus,
  OrdersTab,
  PickupPoint,
  Product,
  ProductReview,
  UserProfile,
} from './types/marketplace';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CatalogSection, PriceBracket, SortOption } from './components/CatalogSection';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import {
  NasiyaWorkspace,
  OrdersAccountWorkspace,
  PickupPointsWorkspace,
} from './components/WorkspaceViews';

const STORAGE_KEYS = {
  cart: 'rizo_cart_v1',
  wishlist: 'rizo_wishlist_v1',
  orders: 'rizo_orders_v1',
  profile: 'rizo_profile_v1',
  point: 'rizo_point_v1',
  reviews: 'rizo_reviews_v1',
};

const DEFAULT_PROFILE: UserProfile = {
  name: 'Muhammadrizo Bahodirov',
  phone: '+998 90 123 45 67',
  city: 'Toshkent',
  address: 'Chilonzor tumani, Bunyodkor ko‘chasi 42',
};

export default function App() {
  const [activeView, setActiveView] = useState<ActiveWorkspaceView>('storefront');
  const [ordersTab, setOrdersTab] = useState<OrdersTab>('orders');

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [priceBracket, setPriceBracket] = useState<PriceBracket>('all');
  const [onlyDiscounts, setOnlyDiscounts] = useState(false);
  const [onlyInstallment, setOnlyInstallment] = useState(false);

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const [customReviews, setCustomReviews] = useState<Record<string, ProductReview[]>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.reviews);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.cart);
      return raw ? JSON.parse(raw) : [{ productId: 'rz-102', variantId: 'v1', quantity: 1 }];
    } catch {
      return [];
    }
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.wishlist);
      return raw ? JSON.parse(raw) : ['rz-101', 'rz-105'];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.orders);
      return raw ? JSON.parse(raw) : INITIAL_ORDERS;
    } catch {
      return INITIAL_ORDERS;
    }
  });

  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.profile);
      return raw ? JSON.parse(raw) : DEFAULT_PROFILE;
    } catch {
      return DEFAULT_PROFILE;
    }
  });

  const [selectedPointId, setSelectedPointId] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.point) || PICKUP_POINTS[0].id;
    } catch {
      return PICKUP_POINTS[0].id;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlistIds));
  }, [wishlistIds]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(userProfile));
  }, [userProfile]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.point, selectedPointId);
  }, [selectedPointId]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.reviews, JSON.stringify(customReviews));
  }, [customReviews]);

  const productsWithReviews = useMemo(() => {
    return PRODUCTS.map((p) => {
      const extra = customReviews[p.id] || [];
      if (extra.length === 0) return p;
      return {
        ...p,
        reviews: [...extra, ...p.reviews],
        reviewCount: p.reviewCount + extra.length,
      };
    });
  }, [customReviews]);

  const selectedPoint: PickupPoint =
    PICKUP_POINTS.find((pt) => pt.id === selectedPointId) ?? PICKUP_POINTS[0];

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = productsWithReviews.filter((p) => {
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
      if (onlyDiscounts && !p.oldPrice) return false;
      if (onlyInstallment && !p.installmentEligible) return false;
      if (priceBracket === 'under_500k' && p.price > 500000) return false;
      if (priceBracket === '500k_3m' && (p.price < 500000 || p.price > 3000000)) return false;
      if (priceBracket === 'over_3m' && p.price <= 3000000) return false;

      if (q) {
        const hay = `${p.title} ${p.brand} ${p.categoryLabel} ${p.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'price_asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price_desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      list = [...list].sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    } else {
      list = [...list].sort((a, b) => b.ordersCount - a.ordersCount);
    }

    return list;
  }, [
    productsWithReviews,
    selectedCategory,
    onlyDiscounts,
    onlyInstallment,
    priceBracket,
    searchQuery,
    sortBy,
  ]);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (product: Product, variantId?: string) => {
    const vid = variantId ?? product.variants[0]?.id ?? 'v1';
    setCartItems((prev) => {
      const existing = prev.find((i) => i.productId === product.id && i.variantId === vid);
      if (existing) {
        return prev.map((i) =>
          i.productId === product.id && i.variantId === vid
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { productId: product.id, variantId: vid, quantity: 1 }];
    });
  };

  const handleUpdateCartQuantity = (productId: string, variantId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((i) =>
          i.productId === productId && i.variantId === variantId
            ? { ...i, quantity: i.quantity + delta }
            : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const handleRemoveCartItem = (productId: string, variantId: string) => {
    setCartItems((prev) =>
      prev.filter((i) => !(i.productId === productId && i.variantId === variantId))
    );
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const handleBuyNow = (product: Product, variantId: string) => {
    handleAddToCart(product, variantId);
    setSelectedProduct(null);
    setIsCartOpen(true);
  };

  const handleAddReview = (
    productId: string,
    review: Omit<ProductReview, 'id' | 'date' | 'verifiedPurchase'>
  ) => {
    const newRev: ProductReview = {
      ...review,
      id: `rev-${Date.now()}`,
      date: 'Bugun',
      verifiedPurchase: true,
    };
    setCustomReviews((prev) => ({
      ...prev,
      [productId]: [newRev, ...(prev[productId] || [])],
    }));
  };

  const handleAdvanceOrderStatus = (orderId: string) => {
    const sequence: OrderStatus[] = ['accepted', 'sorting', 'in_transit', 'ready', 'delivered'];
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== orderId) return order;
        const idx = sequence.indexOf(order.status);
        const nextStatus = sequence[Math.min(sequence.length - 1, idx + 1)];
        return { ...order, status: nextStatus };
      })
    );
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setPriceBracket('all');
    setOnlyDiscounts(false);
    setOnlyInstallment(false);
    setSortBy('popular');
  };

  const wishlistProducts = productsWithReviews.filter((p) => wishlistIds.includes(p.id));
  const activeModalProduct = selectedProduct
    ? productsWithReviews.find((p) => p.id === selectedProduct.id) ?? selectedProduct
    : null;

  return (
    <div id="top" className="flex min-h-screen flex-col bg-white text-[#14141A]">
      <Header
        activeView={activeView}
        onSelectView={setActiveView}
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1">
        <HeroSection
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedPoint={selectedPoint}
          onOpenPickupSelector={() => setActiveView('pickup')}
          wishlistCount={wishlistIds.length}
          onOpenWishlist={() => {
            setOrdersTab('wishlist');
            setActiveView('orders');
          }}
          onBrowseCatalog={() => {
            setActiveView('storefront');
            setTimeout(() => {
              document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
            }, 40);
          }}
          onOpenNasiya={() => setActiveView('nasiya')}
          products={productsWithReviews}
          onSelectProduct={(p) => setSelectedProduct(p)}
          activeView={activeView}
          onSelectView={setActiveView}
        />

        {activeView === 'storefront' && (
          <>
            <CatalogSection
              products={filteredProducts}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              sortBy={sortBy}
              onSortChange={setSortBy}
              priceBracket={priceBracket}
              onPriceBracketChange={setPriceBracket}
              onlyDiscounts={onlyDiscounts}
              onToggleDiscounts={() => setOnlyDiscounts((v) => !v)}
              onlyInstallment={onlyInstallment}
              onToggleInstallment={() => setOnlyInstallment((v) => !v)}
              searchQuery={searchQuery}
              onResetFilters={handleResetFilters}
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
              cartItems={cartItems}
              onAddToCart={handleAddToCart}
              onUpdateCartQuantity={handleUpdateCartQuantity}
              onOpenProduct={(p) => setSelectedProduct(p)}
            />

            {/* Single Clean Trust & Delivery Guarantee Strip */}
            <section className="border-t border-black/[0.06] bg-[#FAFAFC]">
              <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="flex items-start gap-3.5">
                    <Truck className="mt-0.5 h-5 w-5 shrink-0 text-[#7000FF]" />
                    <div>
                      <h3 className="font-display text-sm font-bold text-[#14141A]">
                        1 kunda bepul yetkazish
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#6B6B76]">
                        O‘zbekiston bo‘ylab 120 dan ortiq topshirish punktlariga ertasi kuni yetib boradi.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3.5">
                    <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[#7000FF]" />
                    <div>
                      <h3 className="font-display text-sm font-bold text-[#14141A]">
                        Halol Rizo Nasiya
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#6B6B76]">
                        0% boshlang‘ich to‘lov bilan 3, 6 yoki 12 oyga bo‘lib to‘lash imkoniyati.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3.5">
                    <Undo2 className="mt-0.5 h-5 w-5 shrink-0 text-[#7000FF]" />
                    <div>
                      <h3 className="font-display text-sm font-bold text-[#14141A]">
                        10 kunda oson qaytarish
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#6B6B76]">
                        Kiyim va poyabzallarni punktda kiyib ko‘ring, mos kelmasa o‘sha zahoti qaytaring.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3.5">
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#7000FF]" />
                    <div>
                      <h3 className="font-display text-sm font-bold text-[#14141A]">
                        Sertifikatlangan kafolat
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#6B6B76]">
                        Barcha smartfon va maishiy texnika rasmiy UZIMEI va servis kafolati bilan.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {activeView === 'nasiya' && (
          <NasiyaWorkspace
            products={productsWithReviews}
            onOpenProduct={(p) => setSelectedProduct(p)}
          />
        )}

        {activeView === 'pickup' && (
          <PickupPointsWorkspace
            selectedPoint={selectedPoint}
            onSelectPoint={(pt) => {
              setSelectedPointId(pt.id);
              setActiveView('storefront');
            }}
          />
        )}

        {activeView === 'orders' && (
          <OrdersAccountWorkspace
            activeTab={ordersTab}
            onSelectTab={setOrdersTab}
            orders={orders}
            onAdvanceOrderStatus={handleAdvanceOrderStatus}
            wishlistProducts={wishlistProducts}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={(p) => handleAddToCart(p)}
            onOpenProduct={(p) => setSelectedProduct(p)}
            userProfile={userProfile}
            onSaveProfile={setUserProfile}
          />
        )}
      </main>

      {/* Clean Marketplace Footer */}
      <footer className="border-t border-black/[0.08] bg-white">
        <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            <div>
              <span className="font-display text-lg font-extrabold text-[#14141A]">
                Rizo<span className="text-[#7000FF]">.uz</span>
              </span>
              <p className="mt-2.5 text-xs leading-relaxed text-[#6B6B76]">
                O‘zbekistondagi tez yetkazib berish va qulay muddatli to‘lovga asoslangan milliy onlayn bozor.
              </p>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#14141A]">
                Xaridorlarga
              </h4>
              <ul className="mt-3 space-y-2 text-xs text-[#6B6B76]">
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveView('storefront')}
                    className="hover:text-[#14141A] cursor-pointer"
                  >
                    Mahsulotlar katalogi
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveView('pickup')}
                    className="hover:text-[#14141A] cursor-pointer"
                  >
                    Topshirish punktlari
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveView('nasiya')}
                    className="hover:text-[#14141A] cursor-pointer"
                  >
                    Rizo Nasiya shartlari
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#14141A]">
                Kabinet
              </h4>
              <ul className="mt-3 space-y-2 text-xs text-[#6B6B76]">
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setOrdersTab('orders');
                      setActiveView('orders');
                    }}
                    className="hover:text-[#14141A] cursor-pointer"
                  >
                    Buyurtmalarni kuzatish
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setOrdersTab('wishlist');
                      setActiveView('orders');
                    }}
                    className="hover:text-[#14141A] cursor-pointer"
                  >
                    Sevimlilar ro‘yxati
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setOrdersTab('profile');
                      setActiveView('orders');
                    }}
                    className="hover:text-[#14141A] cursor-pointer"
                  >
                    Promo kodlar
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#14141A]">
                Aloqa markazi
              </h4>
              <p className="mt-3 font-mono-num text-sm font-semibold text-[#14141A]">
                +998 (71) 200-00-00
              </p>
              <p className="mt-1 text-xs text-[#6B6B76]">Har kuni 08:00 dan 22:00 gacha</p>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-black/[0.06] pt-6 text-xs text-[#6B6B76] sm:flex-row sm:items-center">
            <p>© 2026 Rizo.uz — Barcha huquqlar himoyalangan.</p>
            <p>Payme · Click · Uzcard · Humo · Rizo Nasiya</p>
          </div>
        </div>
      </footer>

      {/* Product Detail Modal */}
      {activeModalProduct && (
        <ProductModal
          product={activeModalProduct}
          selectedPoint={selectedPoint}
          isWishlisted={wishlistIds.includes(activeModalProduct.id)}
          onToggleWishlist={handleToggleWishlist}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
          onBuyNow={handleBuyNow}
          onAddReview={handleAddReview}
        />
      )}

      {/* Slide-Over Cart & Checkout Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        products={productsWithReviews}
        selectedPoint={selectedPoint}
        userProfile={userProfile}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={() => setCartItems([])}
        onPlaceOrder={(order) => setOrders((prev) => [order, ...prev])}
        onOpenOrders={() => {
          setOrdersTab('orders');
          setActiveView('orders');
        }}
      />
    </div>
  );
}
