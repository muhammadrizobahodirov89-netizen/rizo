import React, { useState } from 'react';
import { Check, Heart, ShieldCheck, Star, Truck, X } from 'lucide-react';
import { formatUzs } from '../data/catalog';
import { PickupPoint, Product, ProductReview } from '../types/marketplace';
import { ProductArtwork } from './ProductArtwork';

interface ProductModalProps {
  product: Product;
  selectedPoint: PickupPoint;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onClose: () => void;
  onAddToCart: (product: Product, variantId: string) => void;
  onBuyNow: (product: Product, variantId: string) => void;
  onAddReview: (productId: string, review: Omit<ProductReview, 'id' | 'date' | 'verifiedPurchase'>) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  selectedPoint,
  isWishlisted,
  onToggleWishlist,
  onClose,
  onAddToCart,
  onBuyNow,
  onAddReview,
}) => {
  const [selectedVariantId, setSelectedVariantId] = useState(product.variants[0]?.id ?? 'v1');
  const [installmentMonths, setInstallmentMonths] = useState<3 | 6 | 12>(12);
  const [activeTab, setActiveTab] = useState<'specs' | 'reviews'>('specs');
  const [addedFeedback, setAddedFeedback] = useState(false);

  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];
  const finalPrice = product.price + (selectedVariant?.priceDelta ?? 0);
  const monthlyPayment = Math.ceil(finalPrice / installmentMonths);

  const handleAdd = () => {
    onAddToCart(product, selectedVariant.id);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1400);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewAuthor.trim() || !reviewComment.trim()) return;
    onAddReview(product.id, {
      author: reviewAuthor.trim(),
      city: selectedPoint.city,
      rating: reviewRating,
      comment: reviewComment.trim(),
    });
    setReviewAuthor('');
    setReviewComment('');
    setReviewRating(5);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-black/[0.06] bg-white/95 px-6 py-4 backdrop-blur-sm">
          <div className="flex items-center gap-2 text-xs text-[#6B6B76] min-w-0">
            <span className="font-medium uppercase tracking-wider">{product.categoryLabel}</span>
            <span aria-hidden="true">/</span>
            <span className="truncate font-medium text-[#14141A]">{product.brand}</span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleWishlist(product.id)}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-black/[0.08] px-3 text-xs font-medium text-[#14141A] hover:bg-[#F5F5F8] cursor-pointer"
            >
              <Heart
                className={`h-4 w-4 ${isWishlisted ? 'fill-[#7000FF] text-[#7000FF]' : 'text-[#52525E]'}`}
              />
              <span>{isWishlisted ? 'Saqlangan' : 'Saqlash'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Yopish"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-black/[0.08] text-[#14141A] hover:bg-[#F5F5F8] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Main 2-Column Contiguous Purchase Module */}
        <div className="grid grid-cols-1 gap-8 p-6 lg:grid-cols-12 lg:p-8">
          {/* Left: Studio Gallery */}
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] overflow-hidden rounded-xl border border-black/[0.06] bg-[#F4F4F7]">
              <ProductArtwork
                imageUrl={product.imageUrl}
                artworkKind={product.artworkKind}
                title={product.title}
                accentTone={product.accentTone}
              />
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 text-xs text-[#52525E]">
              <div className="flex items-start gap-2.5 rounded-xl bg-[#F7F7FA] p-3.5">
                <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[#7000FF]" />
                <div>
                  <p className="font-semibold text-[#14141A]">{selectedPoint.deliveryLabel}</p>
                  <p className="mt-0.5 text-[#6B6B76]">{selectedPoint.name}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 rounded-xl bg-[#F7F7FA] p-3.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#7000FF]" />
                <div>
                  <p className="font-semibold text-[#14141A]">{product.seller}</p>
                  <p className="mt-0.5 tabular-nums text-[#6B6B76]">
                    {product.sellerRating}% ijobiy baho
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Purchase Controls */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2 text-xs text-[#6B6B76]">
              <span className="inline-flex items-center gap-1 font-semibold text-[#14141A] tabular-nums">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                {product.rating.toFixed(1)}
              </span>
              <span>({product.reviewCount} sharh)</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{product.ordersCount}+ buyurtma</span>
            </div>

            <h2
              id="pdp-title"
              className="mt-2 font-display text-2xl font-bold leading-snug text-[#14141A]"
            >
              {product.title}
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-[#52525E]">{product.description}</p>

            {/* Variant Selector */}
            <div className="mt-5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#14141A]">Variantni tanlang:</span>
                <span className="tabular-nums text-[#6B6B76]">
                  Omborda: {selectedVariant?.stock ?? 0} dona
                </span>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.variants.map((variant) => {
                  const active = variant.id === selectedVariant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`inline-flex h-10 items-center gap-2 rounded-lg border px-3.5 text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? 'border-[#7000FF] bg-[#7000FF]/[0.06] text-[#7000FF]'
                          : 'border-black/[0.1] bg-white text-[#14141A] hover:bg-[#F5F5F8]'
                      }`}
                    >
                      {variant.colorHex && (
                        <span
                          className="h-3 w-3 rounded-full border border-black/15"
                          style={{ backgroundColor: variant.colorHex }}
                        />
                      )}
                      <span>{variant.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Price & Rizo Nasiya Module */}
            <div className="mt-6 rounded-xl border border-black/[0.08] bg-[#FAFAFC] p-4">
              <div className="flex items-baseline gap-3">
                <span className="font-mono-num text-2xl font-bold text-[#14141A]">
                  {formatUzs(finalPrice)}
                </span>
                {product.oldPrice && (
                  <span className="font-mono-num text-sm text-[#8A8A96] line-through">
                    {formatUzs(product.oldPrice + (selectedVariant?.priceDelta ?? 0))}
                  </span>
                )}
              </div>

              {product.installmentEligible && (
                <div className="mt-4 border-t border-black/[0.06] pt-3.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#14141A]">
                      Rizo Nasiya · Muddatli to‘lov (0% boshlang‘ich)
                    </span>
                    <span className="font-mono-num font-bold text-[#7000FF]">
                      {formatUzs(monthlyPayment)} / oy
                    </span>
                  </div>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {([3, 6, 12] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setInstallmentMonths(m)}
                        className={`h-9 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                          installmentMonths === m
                            ? 'bg-[#7000FF] text-white'
                            : 'bg-white border border-black/[0.08] text-[#454550] hover:bg-[#F2F2F7]'
                        }`}
                      >
                        {m} oyga
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Primary Purchase CTAs */}
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleAdd}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#7000FF] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#5D00D6] cursor-pointer"
              >
                {addedFeedback ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Savatga qo‘shildi</span>
                  </>
                ) : (
                  <span>Savatga qo‘shish</span>
                )}
              </button>
              <button
                type="button"
                onClick={() => onBuyNow(product, selectedVariant.id)}
                className="inline-flex h-12 items-center justify-center rounded-xl border border-black/[0.12] bg-white px-5 text-sm font-semibold text-[#14141A] transition-colors hover:bg-[#F5F5F8] cursor-pointer"
              >
                1 klikda xarid qilish
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Specifications & Customer Reviews */}
        <div className="border-t border-black/[0.07] px-6 py-6 lg:px-8">
          <div className="flex items-center gap-6 border-b border-black/[0.06]">
            <button
              type="button"
              onClick={() => setActiveTab('specs')}
              className={`border-b-2 pb-3 text-sm font-semibold transition-colors cursor-pointer ${
                activeTab === 'specs'
                  ? 'border-[#7000FF] text-[#7000FF]'
                  : 'border-transparent text-[#6B6B76] hover:text-[#14141A]'
              }`}
            >
              Texnik xususiyatlar
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('reviews')}
              className={`border-b-2 pb-3 text-sm font-semibold transition-colors cursor-pointer ${
                activeTab === 'reviews'
                  ? 'border-[#7000FF] text-[#7000FF]'
                  : 'border-transparent text-[#6B6B76] hover:text-[#14141A]'
              }`}
            >
              Xaridorlar sharhlari ({product.reviews.length})
            </button>
          </div>

          {activeTab === 'specs' ? (
            <dl className="mt-5 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
              {product.specs.map((spec) => (
                <div
                  key={spec.key}
                  className="flex items-baseline justify-between gap-4 border-b border-black/[0.05] pb-2.5 text-sm"
                >
                  <dt className="text-[#6B6B76]">{spec.key}</dt>
                  <dd className="text-right font-medium text-[#14141A] tabular-nums">{spec.value}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <div className="mt-5 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-7">
                {product.reviews.length === 0 ? (
                  <p className="text-sm text-[#6B6B76]">
                    Hozircha sharhlar yo‘q. Birinchi bo‘lib fikringizni qoldiring.
                  </p>
                ) : (
                  product.reviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="rounded-xl border border-black/[0.06] bg-[#FAFAFC] p-4"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[#14141A]">
                          {rev.author} · {rev.city}
                        </span>
                        <span className="text-[#6B6B76]">{rev.date}</span>
                      </div>
                      <div className="mt-1.5 flex items-center gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-3.5 w-3.5 ${
                              i < rev.rating ? 'fill-amber-400 text-amber-400' : 'text-black/15'
                            }`}
                          />
                        ))}
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[#383842]">{rev.comment}</p>
                    </div>
                  ))
                )}
              </div>

              <form
                onSubmit={handleReviewSubmit}
                className="rounded-xl border border-black/[0.08] bg-white p-4 lg:col-span-5"
              >
                <h3 className="font-display text-sm font-semibold text-[#14141A]">
                  Sharh qoldirish
                </h3>
                <div className="mt-3 space-y-3">
                  <input
                    type="text"
                    required
                    value={reviewAuthor}
                    onChange={(e) => setReviewAuthor(e.target.value)}
                    placeholder="Ismingiz"
                    className="h-10 w-full rounded-lg border border-black/[0.1] px-3 text-sm focus:border-[#7000FF] focus:outline-none"
                  />
                  <div className="flex items-center justify-between text-xs text-[#6B6B76]">
                    <span>Baho:</span>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setReviewRating(star)}
                          className="p-0.5 cursor-pointer"
                          aria-label={`${star} yulduz`}
                        >
                          <Star
                            className={`h-4 w-4 ${
                              star <= reviewRating
                                ? 'fill-amber-400 text-amber-400'
                                : 'text-black/20'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  <textarea
                    required
                    rows={3}
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="Mahsulot sifati haqida taassurotingiz..."
                    className="w-full rounded-lg border border-black/[0.1] p-3 text-sm focus:border-[#7000FF] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="h-10 w-full rounded-lg bg-[#14141A] text-xs font-semibold text-white hover:bg-[#7000FF] cursor-pointer"
                  >
                    Sharhni yuborish
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
