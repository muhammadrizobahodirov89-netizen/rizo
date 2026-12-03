import React, { useState, useRef, useEffect } from 'react';
import { ArrowRight, Heart, MapPin, Search, X } from 'lucide-react';
import { HERO_BANNER_IMAGE, formatUzs } from '../data/catalog';
import { ActiveWorkspaceView, PickupPoint, Product } from '../types/marketplace';
import { ProductArtwork } from './ProductArtwork';

interface HeroSectionProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedPoint: PickupPoint;
  onOpenPickupSelector: () => void;
  wishlistCount: number;
  onOpenWishlist: () => void;
  onBrowseCatalog: () => void;
  onOpenNasiya: () => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
  activeView: ActiveWorkspaceView;
  onSelectView: (view: ActiveWorkspaceView) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  searchQuery,
  onSearchChange,
  selectedPoint,
  onOpenPickupSelector,
  wishlistCount,
  onOpenWishlist,
  onBrowseCatalog,
  onOpenNasiya,
  products,
  onSelectProduct,
  activeView,
  onSelectView,
}) => {
  const [searchFocused, setSearchFocused] = useState(false);
  const searchBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(event.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const quickMatches =
    searchQuery.trim().length > 0
      ? products
          .filter(
            (p) =>
              p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
              p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
              p.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase())
          )
          .slice(0, 5)
      : [];

  return (
    <section className="border-b border-black/[0.06] bg-[#FAFAFC]">
      {/* Marketplace First-Layer Search & Delivery Bar */}
      <div className="mx-auto max-w-[1280px] px-4 pt-4 pb-3 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          {/* City & Pickup Point Selector */}
          <button
            type="button"
            onClick={onOpenPickupSelector}
            className="inline-flex h-11 items-center gap-2 rounded-lg border border-black/[0.09] bg-white px-3.5 text-sm font-medium text-[#14141A] transition-colors hover:border-[#7000FF]/40 cursor-pointer shrink-0"
          >
            <MapPin className="h-4 w-4 text-[#7000FF] shrink-0" aria-hidden="true" />
            <span className="truncate max-w-[220px]">
              {selectedPoint.city} · {selectedPoint.name.replace('Rizo ', '')}
            </span>
            <span className="text-xs text-[#6B6B76] hidden sm:inline">
              ({selectedPoint.deliveryLabel})
            </span>
          </button>

          {/* Live Search Input with Instant Dropdown */}
          <div ref={searchBoxRef} className="relative flex-1 max-w-2xl">
            <label htmlFor="rizo-search" className="sr-only">
              Mahsulot va brendlarni qidirish
            </label>
            <div className="relative flex items-center">
              <Search
                className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#6B6B76]"
                aria-hidden="true"
              />
              <input
                id="rizo-search"
                type="text"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  if (activeView !== 'storefront') {
                    onSelectView('storefront');
                  }
                }}
                placeholder="Smartfon, kofe mashinasi, krossovka yoki kitob qidiring..."
                className="h-11 w-full rounded-lg border border-black/[0.09] bg-white pl-10 pr-10 text-sm text-[#14141A] placeholder:text-[#787885] focus:border-[#7000FF] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Qidiruvni tozalash"
                  className="absolute right-2.5 flex h-7 w-7 items-center justify-center rounded-md text-[#6B6B76] hover:bg-black/5 hover:text-[#14141A] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {searchFocused && quickMatches.length > 0 && (
              <div className="absolute left-0 right-0 top-12 z-30 overflow-hidden rounded-xl border border-black/[0.09] bg-white shadow-lg">
                <div className="border-b border-black/[0.06] px-4 py-2 text-xs font-medium text-[#6B6B76]">
                  Tezkor natijalar
                </div>
                <ul className="divide-y divide-black/[0.05]">
                  {quickMatches.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setSearchFocused(false);
                          onSelectProduct(item);
                        }}
                        className="flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors hover:bg-[#F6F6FA] cursor-pointer"
                      >
                        <div className="h-11 w-14 shrink-0 overflow-hidden rounded-md bg-[#F4F4F7]">
                          <ProductArtwork
                            imageUrl={item.imageUrl}
                            artworkKind={item.artworkKind}
                            title={item.title}
                            accentTone={item.accentTone}
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium text-[#14141A]">
                            {item.title}
                          </p>
                          <p className="text-xs text-[#6B6B76]">
                            {item.categoryLabel} · {item.brand}
                          </p>
                        </div>
                        <span className="font-mono-num text-sm font-semibold text-[#14141A] shrink-0">
                          {formatUzs(item.price)}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Mobile Section Switcher + Wishlist Shortcut */}
          <div className="flex items-center justify-between gap-2 md:justify-end">
            <div className="flex md:hidden items-center gap-1 overflow-x-auto">
              {(
                [
                  ['storefront', 'Katalog'],
                  ['nasiya', 'Nasiya'],
                  ['pickup', 'Punktlar'],
                  ['orders', 'Buyurtmalar'],
                ] as [ActiveWorkspaceView, string][]
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => onSelectView(id)}
                  className={`h-9 rounded-lg px-2.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                    activeView === id
                      ? 'bg-[#7000FF] text-white'
                      : 'bg-white border border-black/[0.08] text-[#454550]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onOpenWishlist}
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-black/[0.09] bg-white px-3.5 text-sm font-medium text-[#14141A] transition-colors hover:border-[#7000FF]/40 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Heart
                className={`h-4 w-4 ${wishlistCount > 0 ? 'fill-[#7000FF] text-[#7000FF]' : 'text-[#52525E]'}`}
                aria-hidden="true"
              />
              <span>Sevimlilar</span>
              {wishlistCount > 0 && (
                <span className="font-mono-num text-xs text-[#6B6B76]">
                  ({wishlistCount})
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Storefront Hero Showcase (Visible on main Storefront tab) */}
      {activeView === 'storefront' && (
        <div className="mx-auto max-w-[1280px] px-4 pt-3 pb-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch overflow-hidden rounded-2xl border border-black/[0.07] bg-white lg:grid-cols-12">
            <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-6">
              <div>
                <p className="text-xs font-medium tracking-wide text-[#7000FF]">
                  O‘zbekiston bo‘ylab 120+ topshirish punkti · 24 soatda bepul yetkazish
                </p>
                <h1 className="mt-3 font-display text-[clamp(2rem,3.5vw,3.15rem)] font-bold leading-[1.1] tracking-tight text-[#14141A]">
                  Flagman texnikadan kundalik buyumlargacha — hammasi bir joyda
                </h1>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-[#52525E]">
                  Rizo.uz bozorida 18 ta saralangan brend tovarlari, kiyib ko‘rish xonalari va
                  boshlang‘ich to‘lovsiz 12 oygacha halol Rizo Nasiya muddatli to‘lovi.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onBrowseCatalog}
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#7000FF] px-6 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#5D00D6] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Katalogni ko‘rish</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onOpenNasiya}
                  className="inline-flex h-11 items-center rounded-lg border border-black/[0.12] bg-white px-5 text-sm font-semibold text-[#14141A] transition-colors duration-150 hover:bg-[#F5F5F8] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Nasiya kalkulyatori
                </button>
              </div>
            </div>

            <div className="relative min-h-[240px] bg-[#EFEFF4] lg:col-span-6">
              <img
                src={HERO_BANNER_IMAGE}
                alt="Rizo.uz flagman texnika va kundalik tovarlar kolleksiyasi"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent lg:bg-gradient-to-l lg:from-transparent lg:via-transparent lg:to-black/5" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-xl bg-white/95 px-4 py-3 backdrop-blur-sm border border-black/[0.06]">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#6B6B76]">Qishki texnika mavsumi</p>
                  <p className="truncate text-sm font-semibold text-[#14141A]">
                    Promo kod <span className="font-mono-num text-[#7000FF]">RIZO10</span> bilan 10% chegirma
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onBrowseCatalog}
                  className="ml-3 text-xs font-semibold text-[#7000FF] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Tanlash
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
