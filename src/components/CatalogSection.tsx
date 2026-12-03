import React from 'react';
import { Heart, Minus, Plus, Star } from 'lucide-react';
import { CATEGORIES, formatUzs } from '../data/catalog';
import { CartItem, CategoryId, Product } from '../types/marketplace';
import { ProductArtwork } from './ProductArtwork';

export type SortOption = 'popular' | 'price_asc' | 'price_desc' | 'rating';
export type PriceBracket = 'all' | 'under_500k' | '500k_3m' | 'over_3m';

interface CatalogSectionProps {
  products: Product[];
  selectedCategory: CategoryId;
  onSelectCategory: (cat: CategoryId) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  priceBracket: PriceBracket;
  onPriceBracketChange: (bracket: PriceBracket) => void;
  onlyDiscounts: boolean;
  onToggleDiscounts: () => void;
  onlyInstallment: boolean;
  onToggleInstallment: () => void;
  searchQuery: string;
  onResetFilters: () => void;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  cartItems: CartItem[];
  onAddToCart: (product: Product, variantId?: string) => void;
  onUpdateCartQuantity: (productId: string, variantId: string, delta: number) => void;
  onOpenProduct: (product: Product) => void;
}

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  products,
  selectedCategory,
  onSelectCategory,
  sortBy,
  onSortChange,
  priceBracket,
  onPriceBracketChange,
  onlyDiscounts,
  onToggleDiscounts,
  onlyInstallment,
  onToggleInstallment,
  searchQuery,
  onResetFilters,
  wishlistIds,
  onToggleWishlist,
  cartItems,
  onAddToCart,
  onUpdateCartQuantity,
  onOpenProduct,
}) => {
  const getCartQtyForDefaultVariant = (product: Product) => {
    const defaultVariantId = product.variants[0]?.id ?? 'v1';
    const match = cartItems.find(
      (item) => item.productId === product.id && item.variantId === defaultVariantId
    );
    return match ? match.quantity : 0;
  };

  return (
    <section id="catalog-section" className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="flex flex-col gap-4 border-b border-black/[0.06] pb-5 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#14141A] sm:text-3xl">
            Mahsulotlar katalogi
          </h2>
          <p className="mt-1 text-sm text-[#6B6B76]">
            {searchQuery
              ? `"${searchQuery}" so‘rovi bo‘yicha ${products.length} ta mahsulot topildi`
              : `${products.length} ta saralangan mahsulot · 1 kunda bepul yetkazish`}
          </p>
        </div>

        {/* Sort & Filter Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleDiscounts}
            className={`h-9 rounded-lg px-3.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              onlyDiscounts
                ? 'bg-[#7000FF] text-white'
                : 'border border-black/[0.1] bg-white text-[#454550] hover:bg-[#F5F5F8]'
            }`}
          >
            Chegirmali
          </button>
          <button
            type="button"
            onClick={onToggleInstallment}
            className={`h-9 rounded-lg px-3.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              onlyInstallment
                ? 'bg-[#7000FF] text-white'
                : 'border border-black/[0.1] bg-white text-[#454550] hover:bg-[#F5F5F8]'
            }`}
          >
            Nasiya 12 oy
          </button>

          <select
            aria-label="Narx oralig'i"
            value={priceBracket}
            onChange={(e) => onPriceBracketChange(e.target.value as PriceBracket)}
            className="h-9 rounded-lg border border-black/[0.1] bg-white px-3 text-xs font-medium text-[#14141A] focus:border-[#7000FF] focus:outline-none cursor-pointer"
          >
            <option value="all">Narx: Barchasi</option>
            <option value="under_500k">500 000 so‘mgacha</option>
            <option value="500k_3m">500 000 – 3 000 000 so‘m</option>
            <option value="over_3m">3 000 000 so‘mdan yuqori</option>
          </select>

          <select
            aria-label="Saralash"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className="h-9 rounded-lg border border-black/[0.1] bg-white px-3 text-xs font-medium text-[#14141A] focus:border-[#7000FF] focus:outline-none cursor-pointer"
          >
            <option value="popular">Ommabop</option>
            <option value="price_asc">Avval arzonroq</option>
            <option value="price_desc">Avval qimmatroq</option>
            <option value="rating">Yuqori reyting</option>
          </select>
        </div>
      </div>

      {/* Category Segmented Strip */}
      <div
        role="tablist"
        aria-label="Mahsulot toifalari"
        className="mt-5 flex items-center gap-2 overflow-x-auto pb-2"
      >
        {CATEGORIES.map((cat) => {
          const active = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelectCategory(cat.id)}
              className={`h-10 rounded-lg px-4 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-[#14141A] text-white'
                  : 'bg-[#F4F4F7] text-[#4A4A55] hover:bg-[#EAEAEF] hover:text-[#14141A]'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Product Grid */}
      {products.length === 0 ? (
        <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-black/[0.08] bg-[#FAFAFC] px-6 py-16 text-center">
          <p className="font-display text-lg font-semibold text-[#14141A]">
            Mos keladigan mahsulot topilmadi
          </p>
          <p className="mt-1.5 max-w-md text-sm text-[#6B6B76]">
            Qidiruv so‘zini o‘zgartirib ko‘ring yoki barcha toifalar va narx cheklovlarini tozalang.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-5 h-10 rounded-lg bg-[#7000FF] px-5 text-sm font-semibold text-white hover:bg-[#5D00D6] cursor-pointer"
          >
            Filtrlarni tozalash
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => {
            const isWishlisted = wishlistIds.includes(product.id);
            const defaultVariantId = product.variants[0]?.id ?? 'v1';
            const qtyInCart = getCartQtyForDefaultVariant(product);
            const monthlyRate = Math.ceil(product.price / 12);

            return (
              <article
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-black/[0.07] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                {/* Studio Imagery Container */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4F4F7]">
                  <button
                    type="button"
                    onClick={() => onOpenProduct(product)}
                    className="block h-full w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#7000FF]"
                    aria-label={`${product.title} haqida batafsil`}
                  >
                    <ProductArtwork
                      imageUrl={product.imageUrl}
                      artworkKind={product.artworkKind}
                      title={product.title}
                      accentTone={product.accentTone}
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleWishlist(product.id)}
                    aria-label={isWishlisted ? 'Sevimlilardan olish' : 'Sevimlilarga qo‘shish'}
                    className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#14141A] shadow-sm backdrop-blur-sm transition-transform hover:scale-105 cursor-pointer"
                  >
                    <Heart
                      className={`h-4 w-4 ${
                        isWishlisted ? 'fill-[#7000FF] text-[#7000FF]' : 'text-[#52525E]'
                      }`}
                    />
                  </button>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    {/* Unboxed Clean Metadata (Zero-Pill Rule) */}
                    <div className="flex items-center gap-1.5 text-xs text-[#6B6B76]">
                      <span className="uppercase tracking-wider font-medium">
                        {product.categoryLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 text-[#14141A] font-medium tabular-nums">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
                        {product.rating.toFixed(1)}
                      </span>
                      <span className="tabular-nums">({product.reviewCount})</span>
                      {product.tag && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-medium text-[#7000FF]">{product.tag}</span>
                        </>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenProduct(product)}
                      className="mt-2 block text-left cursor-pointer"
                    >
                      <h3 className="line-clamp-2 min-h-[2.75rem] font-display text-base font-semibold leading-snug text-[#14141A] transition-colors group-hover:text-[#7000FF]">
                        {product.title}
                      </h3>
                    </button>
                  </div>

                  {/* Price & Action Footer */}
                  <div className="mt-4 flex items-end justify-between gap-3 border-t border-black/[0.05] pt-4">
                    <div className="min-w-0">
                      {product.oldPrice && (
                        <p className="font-mono-num text-xs text-[#8A8A96] line-through">
                          {formatUzs(product.oldPrice)}
                        </p>
                      )}
                      <p className="font-mono-num text-base font-bold text-[#14141A]">
                        {formatUzs(product.price)}
                      </p>
                      {product.installmentEligible && (
                        <p className="mt-0.5 font-mono-num text-xs font-medium text-[#7000FF]">
                          {formatUzs(monthlyRate)} / oyiga
                        </p>
                      )}
                    </div>

                    {qtyInCart === 0 ? (
                      <button
                        type="button"
                        onClick={() => onAddToCart(product, defaultVariantId)}
                        className="h-10 rounded-lg bg-[#14141A] px-4 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#7000FF] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Savatga
                      </button>
                    ) : (
                      <div className="inline-flex h-10 items-center rounded-lg border border-[#7000FF]/30 bg-[#7000FF]/[0.06] shrink-0">
                        <button
                          type="button"
                          aria-label="Soni kamaytirish"
                          onClick={() => onUpdateCartQuantity(product.id, defaultVariantId, -1)}
                          className="flex h-full w-9 items-center justify-center text-[#7000FF] hover:bg-[#7000FF]/10 cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="font-mono-num min-w-[24px] text-center text-xs font-bold text-[#14141A]">
                          {qtyInCart}
                        </span>
                        <button
                          type="button"
                          aria-label="Soni oshirish"
                          onClick={() => onUpdateCartQuantity(product.id, defaultVariantId, 1)}
                          className="flex h-full w-9 items-center justify-center text-[#7000FF] hover:bg-[#7000FF]/10 cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
