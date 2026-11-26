import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { STORE_INFO } from '../data/catalog';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

export const Header: React.FC<HeaderProps> = ({ cartCount, onOpenCart }) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#00287A]/95 backdrop-blur-md border-b border-white/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Title */}
        <a
          href="#topo"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded-sm"
        >
          <span className="font-display italic font-extrabold text-2xl tracking-tight chrome-text uppercase">
            {STORE_INFO.name}
          </span>
        </a>

        {/* Zone 2: 4 Concise Single-Line Nav Links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-blue-100"
        >
          <a
            href="#catalogo"
            className="hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 hover:underline underline-offset-4"
          >
            Catálogo
          </a>
          <a
            href="#troca"
            className="hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 hover:underline underline-offset-4"
          >
            Troca &amp; 18x
          </a>
          <a
            href="#garantia"
            className="hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 hover:underline underline-offset-4"
          >
            Garantia
          </a>
          <a
            href="#contato"
            className="hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 hover:underline underline-offset-4"
          >
            Contato
          </a>
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#002B84] bg-white hover:bg-blue-50 active:scale-[0.98] rounded-md transition-all duration-150 whitespace-nowrap shrink-0 shadow-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span>Sacola</span>
            <span className="tabular-nums font-mono text-xs bg-[#0038A8] text-white px-1.5 py-0.5 rounded">
              {cartCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
