import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { ActiveWorkspaceView } from '../types/marketplace';

interface HeaderProps {
  activeView: ActiveWorkspaceView;
  onSelectView: (view: ActiveWorkspaceView) => void;
  cartCount: number;
  onOpenCart: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeView,
  onSelectView,
  cartCount,
  onOpenCart,
}) => {
  const navItems: { id: ActiveWorkspaceView; label: string }[] = [
    { id: 'storefront', label: 'Katalog' },
    { id: 'nasiya', label: 'Nasiya' },
    { id: 'pickup', label: 'Punktlar' },
    { id: 'orders', label: 'Buyurtmalar' },
  ];

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-black/[0.08] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onSelectView('storefront');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-display text-xl font-extrabold tracking-tight text-[#14141A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7000FF]"
        >
          Rizo<span className="text-[#7000FF]">.uz</span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Asosiy navigatsiya" className="hidden md:flex items-center gap-7">
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectView(item.id)}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7000FF] ${
                  isActive
                    ? 'text-[#7000FF]'
                    : 'text-[#52525E] hover:text-[#14141A]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#7000FF] transition-transform duration-150 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#7000FF] px-4 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#5D00D6] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7000FF]"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span>Savat</span>
            {cartCount > 0 && (
              <span className="font-mono-num text-xs font-semibold text-white/90">
                ({cartCount})
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
