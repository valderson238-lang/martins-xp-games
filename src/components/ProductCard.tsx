import React, { useState } from 'react';
import { Gamepad2, Plus, Check } from 'lucide-react';
import {
  ConsoleProduct,
  calculateInstallment,
  formatBRL,
  formatBRLWithCents,
} from '../data/catalog';

interface ProductCardProps {
  product: ConsoleProduct;
  onSelect: (product: ConsoleProduct) => void;
  onAddToCart: (product: ConsoleProduct) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelect,
  onAddToCart,
}) => {
  const [imgError, setImgError] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const installment18x = calculateInstallment(product.pricePix, 18);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article
      className="group flex flex-col bg-[#031B52] border border-white/15 rounded-lg overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:border-blue-300/45 shadow-lg shadow-[#000D2B]/40"
    >
      {/* Image Stage (65-75% visual presence, uniform 4:5 studio framing) */}
      <button
        type="button"
        onClick={() => onSelect(product)}
        className="relative w-full aspect-[4/5] bg-[#001542] overflow-hidden text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
        aria-label={`Ver detalhes de ${product.name}`}
      >
        {!imgError ? (
          <img
            src={product.image}
            alt={`${product.name} — ${product.condition}`}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-6 bg-gradient-to-br from-[#0038A8] to-[#001542] text-blue-100">
            <Gamepad2 className="w-12 h-12 text-white/80" aria-hidden="true" />
            <span className="text-sm font-semibold text-center">{product.name}</span>
          </div>
        )}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#031B52] via-[#031B52]/40 to-transparent"
          aria-hidden="true"
        />
      </button>

      {/* Card Body: Identical Field Order */}
      <div className="flex flex-col flex-1 p-5 pt-3">
        {/* Unboxed clean metadata with typographic separator */}
        <div className="flex items-center gap-2 text-xs font-medium text-blue-200/85 tracking-wide">
          <span>{product.brand}</span>
          <span aria-hidden="true">·</span>
          <span>{product.storage}</span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{product.condition}</span>
        </div>

        {/* Title */}
        <button
          type="button"
          onClick={() => onSelect(product)}
          className="mt-1.5 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-white rounded-sm"
        >
          <h3 className="text-lg font-bold text-white leading-snug group-hover:text-blue-200 transition-colors">
            {product.name}
          </h3>
        </button>

        <p className="mt-1.5 text-sm text-blue-100/80 line-clamp-2 leading-relaxed">
          {product.highlightNote}
        </p>

        {/* Price Baseline & Actions */}
        <div className="mt-auto pt-4 border-t border-white/10 flex flex-col gap-3">
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <span className="block text-xs text-blue-200/75">À vista / PIX</span>
              <span className="font-mono tabular-nums text-xl font-semibold text-white">
                {formatBRL(product.pricePix)}
              </span>
            </div>
            <div className="text-right">
              <span className="block text-xs text-blue-200/75">Em até 18x</span>
              <span className="font-mono tabular-nums text-sm font-medium text-blue-100">
                18x {formatBRLWithCents(installment18x)}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onSelect(product)}
              className="py-2.5 px-3 text-xs sm:text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/15 rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            >
              Ver detalhes
            </button>
            <button
              type="button"
              onClick={handleQuickAdd}
              className={`py-2.5 px-3 text-xs sm:text-sm font-semibold rounded-md transition-all duration-150 whitespace-nowrap inline-flex items-center justify-center gap-1.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-white ${
                justAdded
                  ? 'bg-emerald-500 text-white'
                  : 'bg-white text-[#002B84] hover:bg-blue-50'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Na sacola</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>Adicionar</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
