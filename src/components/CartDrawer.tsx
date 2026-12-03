import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import { PROMO_CODES, formatUzs } from '../data/catalog';
import {
  CartItem,
  DeliveryMethod,
  OrderRecord,
  PaymentMethod,
  PickupPoint,
  Product,
  UserProfile,
} from '../types/marketplace';
import { ProductArtwork } from './ProductArtwork';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  products: Product[];
  selectedPoint: PickupPoint;
  userProfile: UserProfile;
  onUpdateQuantity: (productId: string, variantId: string, delta: number) => void;
  onRemoveItem: (productId: string, variantId: string) => void;
  onClearCart: () => void;
  onPlaceOrder: (order: OrderRecord) => void;
  onOpenOrders: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  products,
  selectedPoint,
  userProfile,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onPlaceOrder,
  onOpenOrders,
}) => {
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState('');

  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('pickup');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [nasiyaMonths, setNasiyaMonths] = useState<3 | 6 | 12>(12);
  const [customerName, setCustomerName] = useState(userProfile.name);
  const [customerPhone, setCustomerPhone] = useState(userProfile.phone);
  const [courierAddress, setCourierAddress] = useState(userProfile.address);
  const [lastOrder, setLastOrder] = useState<OrderRecord | null>(null);

  if (!isOpen) return null;

  const resolvedItems = cartItems
    .map((ci) => {
      const product = products.find((p) => p.id === ci.productId);
      if (!product) return null;
      const variant = product.variants.find((v) => v.id === ci.variantId) ?? product.variants[0];
      const unitPrice = product.price + (variant?.priceDelta ?? 0);
      return {
        ...ci,
        product,
        variant,
        unitPrice,
        lineTotal: unitPrice * ci.quantity,
      };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const subtotal = resolvedItems.reduce((sum, item) => sum + item.lineTotal, 0);

  let discount = 0;
  if (appliedPromo && PROMO_CODES[appliedPromo]) {
    const rule = PROMO_CODES[appliedPromo];
    discount =
      rule.type === 'percent' ? Math.round((subtotal * rule.value) / 100) : Math.min(subtotal, rule.value);
  }

  const courierFreeThreshold = 500000;
  const deliveryFee =
    deliveryMethod === 'pickup' ? 0 : subtotal >= courierFreeThreshold ? 0 : 25000;
  const total = Math.max(0, subtotal - discount + deliveryFee);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (PROMO_CODES[code]) {
      setAppliedPromo(code);
      setPromoError('');
    } else {
      setPromoError("Bunday promo kod topilmadi (Sinab ko'ring: RIZO10)");
    }
  };

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) return;

    const newOrder: OrderRecord = {
      id: `RZ-${Math.floor(10000 + Math.random() * 89999)}`,
      createdAt: new Date().toLocaleString('uz-UZ', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      }),
      status: 'accepted',
      items: resolvedItems.map((item) => ({
        productId: item.product.id,
        title: item.product.title,
        variantLabel: item.variant.label,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        imageUrl: item.product.imageUrl,
        artworkKind: item.product.artworkKind,
      })),
      subtotal,
      discount,
      deliveryFee,
      total,
      paymentMethod,
      installmentMonths: paymentMethod === 'nasiya' ? nasiyaMonths : undefined,
      deliveryMethod,
      destinationLabel:
        deliveryMethod === 'pickup'
          ? `${selectedPoint.city} · ${selectedPoint.name}`
          : `${selectedPoint.city}, ${courierAddress || 'Kuryer manzili'}`,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
    };

    onPlaceOrder(newOrder);
    onClearCart();
    setLastOrder(newOrder);
    setStep('confirmed');
  };

  const resetAndClose = () => {
    setStep('cart');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Savat va rasmiylashtirish"
      onClick={resetAndClose}
    >
      <div
        className="flex h-full w-full max-w-lg flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-black/[0.08] px-6 py-4">
          <div className="flex items-center gap-3">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('cart')}
                aria-label="Savatga qaytish"
                className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-black/5 cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}
            <h2 className="font-display text-lg font-bold text-[#14141A]">
              {step === 'cart' && `Savatingiz (${resolvedItems.length})`}
              {step === 'checkout' && 'Buyurtmani rasmiylashtirish'}
              {step === 'confirmed' && 'Buyurtma tasdiqlandi'}
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Savatni yopish"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-black/[0.08] text-[#14141A] hover:bg-[#F5F5F8] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'confirmed' && lastOrder ? (
            <div className="py-6 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-[#14141A]">
                Buyurtma #{lastOrder.id} qabul qilindi
              </h3>
              <p className="mt-2 text-sm text-[#52525E]">
                Tovarlar tayyorlanmoqda. SMS xabarnoma{' '}
                <span className="font-medium text-[#14141A]">{lastOrder.customerPhone}</span>{' '}
                raqamiga yuboriladi.
              </p>

              <div className="mt-6 space-y-2.5 rounded-xl border border-black/[0.08] bg-[#FAFAFC] p-4 text-left text-sm">
                <div className="flex justify-between">
                  <span className="text-[#6B6B76]">Manzil / Punkt</span>
                  <span className="font-medium text-[#14141A] text-right">
                    {lastOrder.destinationLabel}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B6B76]">To‘lov turi</span>
                  <span className="font-medium text-[#14141A]">
                    {lastOrder.paymentMethod === 'nasiya'
                      ? `Rizo Nasiya (${lastOrder.installmentMonths} oy)`
                      : lastOrder.paymentMethod === 'cod'
                      ? 'Qabul qilishda naqd/karta'
                      : lastOrder.paymentMethod.toUpperCase()}
                  </span>
                </div>
                <div className="flex justify-between border-t border-black/[0.06] pt-2.5">
                  <span className="font-semibold text-[#14141A]">Jami summa</span>
                  <span className="font-mono-num font-bold text-[#7000FF]">
                    {formatUzs(lastOrder.total)}
                  </span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    resetAndClose();
                    onOpenOrders();
                  }}
                  className="h-11 rounded-xl bg-[#7000FF] text-sm font-semibold text-white hover:bg-[#5D00D6] cursor-pointer"
                >
                  Buyurtmani kuzatish
                </button>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="h-11 rounded-xl border border-black/[0.1] bg-white text-sm font-semibold text-[#14141A] hover:bg-[#F5F5F8] cursor-pointer"
                >
                  Xaridni davom etish
                </button>
              </div>
            </div>
          ) : resolvedItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-16 text-center">
              <p className="font-display text-lg font-semibold text-[#14141A]">
                Savatingiz hozircha bo‘sh
              </p>
              <p className="mt-1.5 max-w-xs text-sm text-[#6B6B76]">
                Katalogdan yoqqan mahsulotlarni tanlang va 1 kunda bepul yetkazib berishga ega bo‘ling.
              </p>
              <button
                type="button"
                onClick={resetAndClose}
                className="mt-5 h-10 rounded-lg bg-[#7000FF] px-5 text-sm font-semibold text-white hover:bg-[#5D00D6] cursor-pointer"
              >
                Katalogga o‘tish
              </button>
            </div>
          ) : step === 'cart' ? (
            <div className="space-y-5">
              {/* Delivery Free Progress */}
              <div className="rounded-xl bg-[#F7F7FA] p-3.5 text-xs text-[#383842]">
                {subtotal >= courierFreeThreshold ? (
                  <p className="font-medium text-emerald-700">
                    Tabriklaymiz! Topshirish punktiga ham, kuryer orqali ham yetkazib berish bepul.
                  </p>
                ) : (
                  <p>
                    Topshirish punktiga yetkazish doim bepul. Bepul kuryer uchun yana{' '}
                    <span className="font-mono-num font-semibold text-[#7000FF]">
                      {formatUzs(courierFreeThreshold - subtotal)}
                    </span>{' '}
                    lik xarid qiling.
                  </p>
                )}
              </div>

              {/* Cart Items */}
              <ul className="divide-y divide-black/[0.06]">
                {resolvedItems.map((item) => (
                  <li key={`${item.productId}-${item.variantId}`} className="flex gap-3.5 py-4">
                    <div className="h-20 w-24 shrink-0 overflow-hidden rounded-lg bg-[#F4F4F7]">
                      <ProductArtwork
                        imageUrl={item.product.imageUrl}
                        artworkKind={item.product.artworkKind}
                        title={item.product.title}
                        accentTone={item.product.accentTone}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="line-clamp-2 text-sm font-semibold text-[#14141A]">
                          {item.product.title}
                        </p>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.productId, item.variantId)}
                          aria-label="O'chirish"
                          className="text-[#8A8A96] hover:text-red-600 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="mt-0.5 text-xs text-[#6B6B76]">{item.variant.label}</p>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex h-8 items-center rounded-lg border border-black/[0.1]">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.productId, item.variantId, -1)}
                            className="flex h-full w-8 items-center justify-center text-[#14141A] hover:bg-black/5 cursor-pointer"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="font-mono-num min-w-[24px] text-center text-xs font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.productId, item.variantId, 1)}
                            className="flex h-full w-8 items-center justify-center text-[#14141A] hover:bg-black/5 cursor-pointer"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <span className="font-mono-num text-sm font-bold text-[#14141A]">
                          {formatUzs(item.lineTotal)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Promo Code Input */}
              <form onSubmit={handleApplyPromo} className="border-t border-black/[0.06] pt-4">
                <label htmlFor="promo-input" className="block text-xs font-semibold text-[#14141A]">
                  Promo kod (Sinov: RIZO10 yoki YANGI50)
                </label>
                <div className="mt-2 flex gap-2">
                  <input
                    id="promo-input"
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="RIZO10"
                    className="h-10 flex-1 rounded-lg border border-black/[0.1] px-3 text-sm uppercase focus:border-[#7000FF] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="h-10 rounded-lg bg-[#14141A] px-4 text-xs font-semibold text-white hover:bg-[#7000FF] cursor-pointer"
                  >
                    Qo‘llash
                  </button>
                </div>
                {promoError && <p className="mt-1.5 text-xs text-red-600">{promoError}</p>}
                {appliedPromo && (
                  <div className="mt-2 flex items-center justify-between rounded-lg bg-emerald-50 px-3 py-2 text-xs text-emerald-800">
                    <span>
                      <strong>{appliedPromo}</strong> qo‘llandi ({PROMO_CODES[appliedPromo].label})
                    </span>
                    <button
                      type="button"
                      onClick={() => setAppliedPromo(null)}
                      className="font-semibold underline cursor-pointer"
                    >
                      Bekor qilish
                    </button>
                  </div>
                )}
              </form>
            </div>
          ) : (
            /* Checkout Form */
            <form id="checkout-form" onSubmit={handleConfirmOrder} className="space-y-6">
              {/* Delivery Method */}
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6B6B76]">
                  1. Yetkazib berish usuli
                </h3>
                <div className="mt-2.5 grid grid-cols-1 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('pickup')}
                    className={`rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                      deliveryMethod === 'pickup'
                        ? 'border-[#7000FF] bg-[#7000FF]/[0.04]'
                        : 'border-black/[0.1] hover:bg-[#FAFAFC]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-[#14141A]">
                        Topshirish punktiga ({selectedPoint.name})
                      </span>
                      <span className="text-xs font-semibold text-emerald-700">Bepul</span>
                    </div>
                    <p className="mt-1 text-xs text-[#6B6B76]">
                      {selectedPoint.address} · {selectedPoint.deliveryLabel}
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('courier')}
                    className={`rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                      deliveryMethod === 'courier'
                        ? 'border-[#7000FF] bg-[#7000FF]/[0.04]'
                        : 'border-black/[0.1] hover:bg-[#FAFAFC]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-[#14141A]">
                        Kuryer orqali eshikkacha
                      </span>
                      <span className="font-mono-num text-xs font-semibold text-[#14141A]">
                        {subtotal >= courierFreeThreshold ? 'Bepul' : formatUzs(25000)}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#6B6B76]">
                      Ertaga kun davomida siz ko‘rsatgan manzilga
                    </p>
                  </button>
                </div>
              </div>

              {/* Customer Info */}
              <div className="space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6B6B76]">
                  2. Qabul qiluvchi ma’lumotlari
                </h3>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Ism va familiya"
                  className="h-11 w-full rounded-lg border border-black/[0.12] px-3.5 text-sm focus:border-[#7000FF] focus:outline-none"
                />
                <input
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="+998 90 123 45 67"
                  className="h-11 w-full rounded-lg border border-black/[0.12] px-3.5 text-sm font-mono-num focus:border-[#7000FF] focus:outline-none"
                />
                {deliveryMethod === 'courier' && (
                  <input
                    type="text"
                    required
                    value={courierAddress}
                    onChange={(e) => setCourierAddress(e.target.value)}
                    placeholder="Shahar, tuman, ko'cha va xonadon raqami"
                    className="h-11 w-full rounded-lg border border-black/[0.12] px-3.5 text-sm focus:border-[#7000FF] focus:outline-none"
                  />
                )}
              </div>

              {/* Payment Method */}
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6B6B76]">
                  3. To‘lov usuli
                </h3>
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  {(
                    [
                      ['card', 'Uzcard / Humo'],
                      ['payme', 'Payme'],
                      ['click', 'Click'],
                      ['cod', 'Naqd / Qabulda'],
                      ['nasiya', 'Rizo Nasiya'],
                    ] as [PaymentMethod, string][]
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setPaymentMethod(id)}
                      className={`h-10 rounded-lg border px-3 text-xs font-semibold transition-colors cursor-pointer ${
                        paymentMethod === id
                          ? 'border-[#7000FF] bg-[#7000FF] text-white'
                          : 'border-black/[0.1] bg-white text-[#14141A] hover:bg-[#F5F5F8]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                {paymentMethod === 'nasiya' && (
                  <div className="mt-3 rounded-xl border border-[#7000FF]/25 bg-[#7000FF]/[0.04] p-3.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#14141A]">Muddatni tanlang:</span>
                      <span className="font-mono-num font-bold text-[#7000FF]">
                        {formatUzs(Math.ceil(total / nasiyaMonths))} / oy
                      </span>
                    </div>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      {([3, 6, 12] as const).map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setNasiyaMonths(m)}
                          className={`h-8 rounded-md text-xs font-semibold cursor-pointer ${
                            nasiyaMonths === m
                              ? 'bg-[#7000FF] text-white'
                              : 'bg-white text-[#14141A] border border-black/[0.08]'
                          }`}
                        >
                          {m} oy
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </form>
          )}
        </div>

        {/* Drawer Footer Summary */}
        {resolvedItems.length > 0 && step !== 'confirmed' && (
          <div className="border-t border-black/[0.08] bg-[#FAFAFC] px-6 py-4">
            <div className="space-y-1.5 text-xs text-[#6B6B76]">
              <div className="flex justify-between">
                <span>Mahsulotlar ({resolvedItems.reduce((a, b) => a + b.quantity, 0)} dona)</span>
                <span className="font-mono-num text-[#14141A]">{formatUzs(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Promo chegirma ({appliedPromo})</span>
                  <span className="font-mono-num">−{formatUzs(discount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Yetkazib berish</span>
                <span className="font-mono-num text-[#14141A]">
                  {deliveryFee === 0 ? 'Bepul' : formatUzs(deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between border-t border-black/[0.06] pt-2 text-sm font-bold text-[#14141A]">
                <span>Jami to‘lov</span>
                <span className="font-mono-num text-base text-[#7000FF]">{formatUzs(total)}</span>
              </div>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="mt-4 h-12 w-full rounded-xl bg-[#7000FF] text-sm font-semibold text-white transition-colors hover:bg-[#5D00D6] cursor-pointer"
              >
                Rasmiylashtirishga o‘tish
              </button>
            ) : (
              <button
                type="submit"
                form="checkout-form"
                className="mt-4 h-12 w-full rounded-xl bg-[#7000FF] text-sm font-semibold text-white transition-colors hover:bg-[#5D00D6] cursor-pointer"
              >
                Buyurtmani tasdiqlash · {formatUzs(total)}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
