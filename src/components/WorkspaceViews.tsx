import React, { useState } from 'react';
import { Check, Clock, Copy, Heart, MapPin, Package, ShieldCheck, User } from 'lucide-react';
import { PICKUP_POINTS, PROMO_CODES, formatUzs } from '../data/catalog';
import {
  OrderRecord,
  OrderStatus,
  OrdersTab,
  PickupPoint,
  Product,
  UserProfile,
} from '../types/marketplace';
import { ProductArtwork } from './ProductArtwork';

/* 1. Rizo Nasiya Calculator Workspace */
export const NasiyaWorkspace: React.FC<{
  products: Product[];
  onOpenProduct: (p: Product) => void;
}> = ({ products, onOpenProduct }) => {
  const [amount, setAmount] = useState(4500000);
  const [months, setMonths] = useState<3 | 6 | 12 | 24>(12);

  const monthly = Math.ceil(amount / months);
  const nasiyaProducts = products.filter((p) => p.installmentEligible).slice(0, 6);

  return (
    <section className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 rounded-2xl border border-black/[0.08] bg-white p-6 sm:p-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#7000FF]">
            Rizo Nasiya · 0% Boshlang‘ich to‘lov
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#14141A]">
            Istalgan mahsulotni qulay oylik to‘lovga oling
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#52525E]">
            Pasport va bank kartasi orqali 2 daqiqada tasdiqlanadi. Yashirin komissiyalarsiz va
            kafillarsiz 3, 6, 12 yoki 24 oylik grafik.
          </p>

          <div className="mt-7 space-y-5 rounded-xl bg-[#F7F7FA] p-5">
            <div>
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-[#14141A]">Xarid summasi</span>
                <span className="font-mono-num font-bold text-[#7000FF]">
                  {formatUzs(amount)}
                </span>
              </div>
              <input
                type="range"
                min={300000}
                max={20000000}
                step={100000}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="mt-3 w-full accent-[#7000FF] cursor-pointer"
              />
              <div className="mt-1 flex justify-between font-mono-num text-xs text-[#6B6B76]">
                <span>300 000 so‘m</span>
                <span>20 000 000 so‘m</span>
              </div>
            </div>

            <div>
              <span className="block text-sm font-medium text-[#14141A]">Muddatni tanlang</span>
              <div className="mt-2 grid grid-cols-4 gap-2">
                {([3, 6, 12, 24] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMonths(m)}
                    className={`h-10 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      months === m
                        ? 'bg-[#7000FF] text-white'
                        : 'border border-black/[0.08] bg-white text-[#14141A] hover:bg-[#EFEFF4]'
                    }`}
                  >
                    {m} oy
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-black/[0.08] bg-[#FAFAFC] p-6 lg:col-span-6">
          <div>
            <p className="text-xs font-medium text-[#6B6B76]">Hisoblangan to‘lov jadvali</p>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="font-mono-num text-4xl font-bold text-[#14141A]">
                {formatUzs(monthly)}
              </span>
              <span className="text-sm text-[#6B6B76]">/ oyiga</span>
            </div>

            <dl className="mt-6 space-y-3 border-t border-black/[0.06] pt-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-[#6B6B76]">Boshlang‘ich to‘lov</dt>
                <dd className="font-mono-num font-semibold text-emerald-700">0 so‘m</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#6B6B76]">To‘lov muddati</dt>
                <dd className="font-mono-num font-semibold text-[#14141A]">{months} oy</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#6B6B76]">Maksimal limit</dt>
                <dd className="font-mono-num font-semibold text-[#14141A]">25 000 000 so‘m</dd>
              </div>
            </dl>
          </div>

          <div className="mt-6 flex items-center gap-2.5 rounded-lg bg-white p-3.5 text-xs text-[#52525E] border border-black/[0.06]">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#7000FF]" />
            <span>
              Savatda «Rizo Nasiya» to‘lov usulini tanlang — limit bir necha soniyada hisoblanadi.
            </span>
          </div>
        </div>
      </div>

      {/* Eligible Products */}
      <h2 className="mt-10 font-display text-xl font-bold text-[#14141A]">
        Nasiyaga ommabop mahsulotlar
      </h2>
      <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {nasiyaProducts.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => onOpenProduct(p)}
            className="flex items-center gap-4 rounded-xl border border-black/[0.07] bg-white p-4 text-left transition-shadow hover:shadow-md cursor-pointer"
          >
            <div className="h-20 w-24 shrink-0 overflow-hidden rounded-lg bg-[#F4F4F7]">
              <ProductArtwork
                imageUrl={p.imageUrl}
                artworkKind={p.artworkKind}
                title={p.title}
                accentTone={p.accentTone}
              />
            </div>
            <div className="min-w-0">
              <p className="line-clamp-2 text-sm font-semibold text-[#14141A]">{p.title}</p>
              <p className="mt-1 font-mono-num text-xs font-bold text-[#7000FF]">
                {formatUzs(Math.ceil(p.price / 12))} / oyiga
              </p>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};

/* 2. Pickup Points Workspace */
export const PickupPointsWorkspace: React.FC<{
  selectedPoint: PickupPoint;
  onSelectPoint: (point: PickupPoint) => void;
}> = ({ selectedPoint, onSelectPoint }) => {
  const cities = ['Barchasi', ...Array.from(new Set(PICKUP_POINTS.map((p) => p.city)))];
  const [cityFilter, setCityFilter] = useState('Barchasi');

  const filtered =
    cityFilter === 'Barchasi'
      ? PICKUP_POINTS
      : PICKUP_POINTS.filter((p) => p.city === cityFilter);

  return (
    <section className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 border-b border-black/[0.06] pb-5 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#14141A] sm:text-3xl">
            Buyurtma topshirish punktlari
          </h1>
          <p className="mt-1 text-sm text-[#6B6B76]">
            Istalgan punktga yetkazib berish bepul. Ko‘pgina punktlarda qulay kiyib ko‘rish xonalari mavjud.
          </p>
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {cities.map((city) => (
            <button
              key={city}
              type="button"
              onClick={() => setCityFilter(city)}
              className={`h-9 rounded-lg px-3.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                cityFilter === city
                  ? 'bg-[#7000FF] text-white'
                  : 'bg-[#F4F4F7] text-[#454550] hover:bg-[#EAEAEF]'
              }`}
            >
              {city}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((pt) => {
          const isSelected = pt.id === selectedPoint.id;
          return (
            <div
              key={pt.id}
              className={`flex flex-col justify-between rounded-xl border p-5 transition-colors ${
                isSelected
                  ? 'border-[#7000FF] bg-[#7000FF]/[0.03]'
                  : 'border-black/[0.08] bg-white'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#7000FF]">
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    <span>
                      {pt.city} · {pt.district}
                    </span>
                  </div>
                  <span className="text-xs font-medium text-emerald-700">{pt.deliveryLabel}</span>
                </div>
                <h3 className="mt-2 font-display text-base font-bold text-[#14141A]">{pt.name}</h3>
                <p className="mt-1 text-sm text-[#52525E]">{pt.address}</p>

                <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-[#6B6B76]">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {pt.hours}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {pt.hasFittingRoom ? 'Kiyib ko‘rish xonasi bor' : 'Tezkor berish punkti'}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectPoint(pt)}
                className={`mt-5 inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#7000FF] text-white'
                    : 'border border-black/[0.1] bg-white text-[#14141A] hover:bg-[#F5F5F8]'
                }`}
              >
                {isSelected && <Check className="h-3.5 w-3.5" />}
                <span>{isSelected ? 'Tanlangan punkt' : 'Shu punktni tanlash'}</span>
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
};

/* 3. Orders, Wishlist & Account Workspace */
const STATUS_STEPS: { id: OrderStatus; label: string }[] = [
  { id: 'accepted', label: 'Qabul qilindi' },
  { id: 'sorting', label: 'Saralanmoqda' },
  { id: 'in_transit', label: 'Yo‘lda' },
  { id: 'ready', label: 'Punktda' },
  { id: 'delivered', label: 'Topshirildi' },
];

export const OrdersAccountWorkspace: React.FC<{
  activeTab: OrdersTab;
  onSelectTab: (tab: OrdersTab) => void;
  orders: OrderRecord[];
  onAdvanceOrderStatus: (orderId: string) => void;
  wishlistProducts: Product[];
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  onOpenProduct: (product: Product) => void;
  userProfile: UserProfile;
  onSaveProfile: (profile: UserProfile) => void;
}> = ({
  activeTab,
  onSelectTab,
  orders,
  onAdvanceOrderStatus,
  wishlistProducts,
  onToggleWishlist,
  onAddToCart,
  onOpenProduct,
  userProfile,
  onSaveProfile,
}) => {
  const [profileForm, setProfileForm] = useState<UserProfile>(userProfile);
  const [savedNotice, setSavedNotice] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile(profileForm);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  const handleCopyPromo = (code: string) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 1500);
  };

  return (
    <section className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 border-b border-black/[0.06] pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#14141A] sm:text-3xl">
            Shaxsiy kabinet va buyurtmalar
          </h1>
          <p className="mt-1 text-sm text-[#6B6B76]">
            {userProfile.name} · {userProfile.phone}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {(
            [
              ['orders', `Buyurtmalar (${orders.length})`, Package],
              ['wishlist', `Sevimlilar (${wishlistProducts.length})`, Heart],
              ['profile', 'Profil va promo kodlar', User],
            ] as const
          ).map(([id, label, Icon]) => (
            <button
              key={id}
              type="button"
              onClick={() => onSelectTab(id)}
              className={`inline-flex h-10 items-center gap-2 rounded-lg px-4 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === id
                  ? 'bg-[#7000FF] text-white'
                  : 'bg-[#F4F4F7] text-[#454550] hover:bg-[#EAEAEF]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Tab 1: Orders */}
      {activeTab === 'orders' && (
        <div className="mt-6 space-y-5">
          {orders.map((order) => {
            const currentIdx = STATUS_STEPS.findIndex((s) => s.id === order.status);
            return (
              <div
                key={order.id}
                className="rounded-2xl border border-black/[0.08] bg-white p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/[0.06] pb-4">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono-num text-base font-bold text-[#14141A]">
                        Buyurtma #{order.id}
                      </span>
                      <span className="text-xs text-[#6B6B76]">· {order.createdAt}</span>
                    </div>
                    <p className="mt-1 text-xs text-[#52525E]">{order.destinationLabel}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono-num text-base font-bold text-[#7000FF]">
                      {formatUzs(order.total)}
                    </span>
                    {order.status !== 'delivered' && (
                      <button
                        type="button"
                        onClick={() => onAdvanceOrderStatus(order.id)}
                        className="h-9 rounded-lg border border-black/[0.1] px-3 text-xs font-semibold text-[#14141A] hover:bg-[#F5F5F8] cursor-pointer"
                      >
                        Holatni yangilash
                      </button>
                    )}
                  </div>
                </div>

                {/* Progress Timeline */}
                <div className="mt-5 grid grid-cols-5 gap-2">
                  {STATUS_STEPS.map((step, idx) => {
                    const done = idx <= currentIdx;
                    return (
                      <div key={step.id} className="space-y-1.5">
                        <div
                          className={`h-1.5 rounded-full transition-colors ${
                            done ? 'bg-[#7000FF]' : 'bg-black/[0.08]'
                          }`}
                        />
                        <p
                          className={`text-[11px] font-medium ${
                            done ? 'text-[#14141A]' : 'text-[#8A8A96]'
                          }`}
                        >
                          {step.label}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Items */}
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {order.items.map((item, idx) => (
                    <div
                      key={`${item.productId}-${idx}`}
                      className="flex items-center gap-3 rounded-xl bg-[#FAFAFC] p-3"
                    >
                      <div className="h-14 w-16 shrink-0 overflow-hidden rounded-md bg-[#F0F0F4]">
                        <ProductArtwork
                          imageUrl={item.imageUrl}
                          artworkKind={item.artworkKind}
                          title={item.title}
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-semibold text-[#14141A]">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#6B6B76]">
                          {item.variantLabel} · {item.quantity} dona
                        </p>
                        <p className="mt-0.5 font-mono-num text-xs font-semibold text-[#14141A]">
                          {formatUzs(item.unitPrice * item.quantity)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Tab 2: Wishlist */}
      {activeTab === 'wishlist' && (
        <div className="mt-6">
          {wishlistProducts.length === 0 ? (
            <div className="rounded-2xl border border-black/[0.08] bg-[#FAFAFC] p-12 text-center">
              <p className="font-display text-lg font-semibold text-[#14141A]">
                Sevimlilar ro‘yxati bo‘sh
              </p>
              <p className="mt-1 text-sm text-[#6B6B76]">
                Yoqqan mahsulot kartochkasidagi yurak belgisini bosing.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {wishlistProducts.map((p) => (
                <div
                  key={p.id}
                  className="flex flex-col justify-between overflow-hidden rounded-xl border border-black/[0.08] bg-white"
                >
                  <button
                    type="button"
                    onClick={() => onOpenProduct(p)}
                    className="aspect-[4/3] w-full bg-[#F4F4F7] cursor-pointer"
                  >
                    <ProductArtwork
                      imageUrl={p.imageUrl}
                      artworkKind={p.artworkKind}
                      title={p.title}
                      accentTone={p.accentTone}
                    />
                  </button>
                  <div className="p-4">
                    <p className="line-clamp-2 font-display text-sm font-semibold text-[#14141A]">
                      {p.title}
                    </p>
                    <p className="mt-2 font-mono-num text-base font-bold text-[#14141A]">
                      {formatUzs(p.price)}
                    </p>
                    <div className="mt-4 flex gap-2">
                      <button
                        type="button"
                        onClick={() => onAddToCart(p)}
                        className="h-9 flex-1 rounded-lg bg-[#7000FF] text-xs font-semibold text-white hover:bg-[#5D00D6] cursor-pointer"
                      >
                        Savatga
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleWishlist(p.id)}
                        className="h-9 rounded-lg border border-black/[0.1] px-3 text-xs font-medium text-[#52525E] hover:bg-[#F5F5F8] cursor-pointer"
                      >
                        Olib tashlash
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Profile & Promo Codes */}
      {activeTab === 'profile' && (
        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleProfileSave}
            className="space-y-4 rounded-2xl border border-black/[0.08] bg-white p-6 lg:col-span-7"
          >
            <h2 className="font-display text-lg font-bold text-[#14141A]">
              Shaxsiy ma’lumotlar
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-[#6B6B76]">Ism-familiya</label>
                <input
                  type="text"
                  required
                  value={profileForm.name}
                  onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                  className="mt-1.5 h-10 w-full rounded-lg border border-black/[0.1] px-3 text-sm focus:border-[#7000FF] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#6B6B76]">Telefon raqam</label>
                <input
                  type="tel"
                  required
                  value={profileForm.phone}
                  onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                  className="mt-1.5 h-10 w-full rounded-lg border border-black/[0.1] px-3 text-sm font-mono-num focus:border-[#7000FF] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#6B6B76]">Shahar</label>
                <input
                  type="text"
                  value={profileForm.city}
                  onChange={(e) => setProfileForm({ ...profileForm, city: e.target.value })}
                  className="mt-1.5 h-10 w-full rounded-lg border border-black/[0.1] px-3 text-sm focus:border-[#7000FF] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#6B6B76]">Manzil</label>
                <input
                  type="text"
                  value={profileForm.address}
                  onChange={(e) => setProfileForm({ ...profileForm, address: e.target.value })}
                  className="mt-1.5 h-10 w-full rounded-lg border border-black/[0.1] px-3 text-sm focus:border-[#7000FF] focus:outline-none"
                />
              </div>
            </div>
            <div className="flex items-center gap-3 pt-2">
              <button
                type="submit"
                className="h-10 rounded-lg bg-[#7000FF] px-5 text-xs font-semibold text-white hover:bg-[#5D00D6] cursor-pointer"
              >
                Saqlash
              </button>
              {savedNotice && (
                <span className="text-xs font-medium text-emerald-700">Saqlandi!</span>
              )}
            </div>
          </form>

          <div className="rounded-2xl border border-black/[0.08] bg-[#FAFAFC] p-6 lg:col-span-5">
            <h2 className="font-display text-lg font-bold text-[#14141A]">
              Faol promo kodlaringiz
            </h2>
            <p className="mt-1 text-xs text-[#6B6B76]">
              Savatda buyurtmani rasmiylashtirishda kiriting:
            </p>
            <div className="mt-4 space-y-2.5">
              {Object.entries(PROMO_CODES).map(([code, rule]) => (
                <div
                  key={code}
                  className="flex items-center justify-between rounded-xl border border-black/[0.06] bg-white px-4 py-3"
                >
                  <div>
                    <p className="font-mono-num text-sm font-bold text-[#7000FF]">{code}</p>
                    <p className="text-xs text-[#6B6B76]">{rule.label}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyPromo(code)}
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-black/[0.08] px-3 text-xs font-medium text-[#14141A] hover:bg-[#F5F5F8] cursor-pointer"
                  >
                    {copiedCode === code ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        <span>Nusxalandi</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Nusxa</span>
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
