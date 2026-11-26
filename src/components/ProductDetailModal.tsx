import React, { useEffect, useState } from 'react';
import { X, Check, MessageCircle, ShieldCheck, ShoppingBag, Gamepad2 } from 'lucide-react';
import {
  ConsoleProduct,
  STORE_INFO,
  TRADE_IN_OPTIONS,
  buildWhatsAppLink,
  calculateInstallment,
  formatBRL,
  formatBRLWithCents,
} from '../data/catalog';

interface ProductDetailModalProps {
  product: ConsoleProduct | null;
  onClose: () => void;
  onAddToCart: (product: ConsoleProduct) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
}) => {
  const [installments, setInstallments] = useState<number>(12);
  const [tradeInId, setTradeInId] = useState<string>('none');
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setInstallments(12);
    setTradeInId('none');
    setImgError(false);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const selectedTrade =
    TRADE_IN_OPTIONS.find((t) => t.id === tradeInId) ?? TRADE_IN_OPTIONS[0];
  const netBalance = Math.max(0, product.pricePix - selectedTrade.estimatedCredit);
  const monthlyValue = calculateInstallment(netBalance, installments);

  const whatsappMessage = [
    `Olá, ${STORE_INFO.name}! Tenho interesse no console:`,
    `• ${product.name} (${product.storage} - ${product.condition})`,
    selectedTrade.estimatedCredit > 0
      ? `• Console na troca: ${selectedTrade.name} (abatimento estimado de ${formatBRL(selectedTrade.estimatedCredit)})`
      : null,
    `• Forma pretendida: ${installments === 1 ? 'À vista / PIX' : `${installments}x no cartão (aprox. ${formatBRLWithCents(monthlyValue)}/mês)`}`,
    `Podem confirmar disponibilidade?`,
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#000D2B]/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#021747] border border-white/20 rounded-xl shadow-2xl text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar detalhes do produto"
          className="absolute top-4 right-4 z-10 w-10 h-10 inline-flex items-center justify-center rounded-md bg-[#001542]/85 hover:bg-white hover:text-[#002B84] text-white border border-white/20 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left Column: Real Studio Image */}
          <div className="md:col-span-5 bg-[#001542] flex items-center justify-center">
            {!imgError ? (
              <img
                src={product.image}
                alt={product.name}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full max-h-[520px] object-cover"
              />
            ) : (
              <div className="w-full h-80 flex flex-col items-center justify-center gap-3 p-6 text-blue-100">
                <Gamepad2 className="w-12 h-12" aria-hidden="true" />
                <span className="font-semibold">{product.name}</span>
              </div>
            )}
          </div>

          {/* Right Column: Contiguous Purchase Module */}
          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col gap-5">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-blue-200">
                <span>{product.brand}</span>
                <span aria-hidden="true">·</span>
                <span>{product.storage}</span>
                <span aria-hidden="true">·</span>
                <span>{product.warranty}</span>
              </div>
              <h2
                id="pdp-title"
                className="mt-1.5 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white uppercase"
              >
                {product.name}
              </h2>
              <p className="mt-2 text-sm text-blue-100/85 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Price & Payment Summary */}
            <div className="p-4 rounded-lg bg-[#002B84]/60 border border-white/15 flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <span className="block text-xs text-blue-200">Valor à vista / PIX</span>
                <span className="font-mono tabular-nums text-3xl font-bold text-white">
                  {formatBRL(product.pricePix)}
                </span>
              </div>
              <div className="text-left sm:text-right">
                <span className="block text-xs text-blue-200">
                  Aceitamos 2+ cartões em até 18x
                </span>
                <span className="font-mono tabular-nums text-base font-semibold text-blue-100">
                  18x de {formatBRLWithCents(calculateInstallment(product.pricePix, 18))}
                </span>
              </div>
            </div>

            {/* Specs Grid */}
            <dl className="grid grid-cols-2 gap-3 text-sm border-y border-white/10 py-4">
              {product.specs.map((spec) => (
                <div key={spec.label}>
                  <dt className="text-xs text-blue-200/75">{spec.label}</dt>
                  <dd className="font-semibold text-white">{spec.value}</dd>
                </div>
              ))}
            </dl>

            {/* What's Included */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-blue-200 mb-2.5">
                O que acompanha
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-blue-50">
                {product.includedItems.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check
                      className="w-4 h-4 text-blue-300 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Trade-In & Installments Calculator inside PDP */}
            <div className="p-4 rounded-lg bg-[#001542]/80 border border-white/10 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block text-xs text-blue-200">
                  Dar usado como parte do pagamento
                  <select
                    value={tradeInId}
                    onChange={(e) => setTradeInId(e.target.value)}
                    className="mt-1 w-full bg-[#021747] border border-white/20 rounded-md px-3 py-2 text-sm text-white focus-visible:outline-2 focus-visible:outline-white"
                  >
                    {TRADE_IN_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block text-xs text-blue-200">
                  Parcelas no cartão (até 18x)
                  <select
                    value={installments}
                    onChange={(e) => setInstallments(Number(e.target.value))}
                    className="mt-1 w-full bg-[#021747] border border-white/20 rounded-md px-3 py-2 text-sm text-white tabular-nums focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <option value={1}>À vista no PIX</option>
                    {[2, 3, 6, 10, 12, 15, 18].map((n) => (
                      <option key={n} value={n}>
                        {n}x no cartão
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/10 text-sm">
                <span className="text-blue-200">
                  {selectedTrade.estimatedCredit > 0
                    ? `Saldo após troca (${formatBRL(selectedTrade.estimatedCredit)} est.):`
                    : 'Valor simulado:'}
                </span>
                <span className="font-mono tabular-nums font-bold text-white">
                  {installments === 1
                    ? `${formatBRL(netBalance)} no PIX`
                    : `${installments}x de ${formatBRLWithCents(monthlyValue)}`}
                </span>
              </div>
            </div>

            {/* Primary Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  onAddToCart(product);
                  onClose();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-[#002B84] bg-white hover:bg-blue-50 rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                <span>Adicionar à Sacola</span>
              </button>

              <a
                href={buildWhatsAppLink(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-white bg-[#0038A8] hover:bg-[#0A4AC7] border border-white/25 rounded-md transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Negociar no WhatsApp</span>
              </a>
            </div>

            <div className="flex items-center gap-2 text-xs text-blue-200/80">
              <ShieldCheck className="w-4 h-4 text-blue-300 shrink-0" aria-hidden="true" />
              <span>
                Console testado em bancada · 3 meses de garantia · Retirada ou entrega a combinar
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
