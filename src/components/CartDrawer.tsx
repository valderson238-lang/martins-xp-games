import React, { useEffect, useState } from 'react';
import { X, Trash2, Plus, Minus, MessageCircle, CheckCircle2 } from 'lucide-react';
import {
  ConsoleProduct,
  STORE_INFO,
  buildWhatsAppLink,
  calculateInstallment,
  formatBRL,
  formatBRLWithCents,
} from '../data/catalog';

export interface CartItem {
  product: ConsoleProduct;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemove: (productId: string) => void;
  onClear: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [paymentMode, setPaymentMode] = useState<'pix' | '12x' | '18x'>('pix');
  const [tradeInNote, setTradeInNote] = useState('');
  const [orderSent, setOrderSent] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setOrderSent(false);
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.pricePix * item.quantity,
    0
  );

  const installmentCount = paymentMode === '12x' ? 12 : paymentMode === '18x' ? 18 : 1;
  const installmentValue = calculateInstallment(subtotal, installmentCount);

  const whatsappSummary = [
    `Olá, ${STORE_INFO.name}! Gostaria de fechar o seguinte pedido:`,
    ...items.map(
      (i) =>
        `• ${i.quantity}x ${i.product.name} (${i.product.storage}) — ${formatBRL(i.product.pricePix * i.quantity)}`
    ),
    ``,
    `Total à vista/PIX: ${formatBRL(subtotal)}`,
    paymentMode !== 'pix'
      ? `Opção de cartão: ${installmentCount}x de ${formatBRLWithCents(installmentValue)} (pode dividir em mais de 1 cartão)`
      : `Opção de pagamento: À vista / PIX`,
    tradeInNote.trim() ? `Console na troca: ${tradeInNote.trim()}` : null,
    customerName.trim() ? `Nome: ${customerName.trim()}` : null,
  ]
    .filter((line) => line !== null)
    .join('\n');

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#000D2B]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Sacola de compras"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md h-full bg-[#021747] border-l border-white/15 flex flex-col text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-white/15 flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold uppercase tracking-tight">
              Sua Sacola
            </h2>
            <p className="text-xs text-blue-200/80">
              {items.reduce((s, i) => s + i.quantity, 0)} item(ns) selecionado(s)
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar sacola"
            className="w-10 h-10 inline-flex items-center justify-center rounded-md hover:bg-white/10 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
              <p className="text-base font-semibold text-white">
                Sua sacola está vazia
              </p>
              <p className="mt-1.5 text-sm text-blue-200/75 max-w-xs">
                Escolha um PlayStation ou Xbox revisado no catálogo para montar seu orçamento ou fechar pedido.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-5 px-5 py-2.5 text-sm font-semibold text-[#002B84] bg-white rounded-md hover:bg-blue-50 transition-colors cursor-pointer"
              >
                Explorar Catálogo
              </button>
            </div>
          ) : (
            <>
              {items.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="flex gap-4 p-3.5 rounded-lg bg-[#002B84]/45 border border-white/10"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-20 h-24 object-cover rounded shrink-0 bg-[#001542]"
                  />
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-bold text-white leading-tight truncate">
                          {product.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemove(product.id)}
                          aria-label={`Remover ${product.name}`}
                          className="text-blue-200/70 hover:text-white p-1 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                      <p className="text-xs text-blue-200/80 mt-0.5">
                        {product.storage} · {product.warranty}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center border border-white/20 rounded bg-[#001542]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, -1)}
                          aria-label="Diminuir quantidade"
                          className="w-8 h-8 inline-flex items-center justify-center hover:bg-white/10 cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span className="w-8 text-center font-mono tabular-nums text-xs font-semibold">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, 1)}
                          aria-label="Aumentar quantidade"
                          className="w-8 h-8 inline-flex items-center justify-center hover:bg-white/10 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <span className="font-mono tabular-nums text-sm font-bold text-white">
                        {formatBRL(product.pricePix * quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Payment & Trade-In Options */}
              <div className="pt-4 border-t border-white/10 space-y-3">
                <div>
                  <span className="block text-xs font-medium text-blue-200 mb-1.5">
                    Condição de pagamento preferida
                  </span>
                  <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#001542] rounded-md border border-white/10">
                    {[
                      { id: 'pix' as const, label: 'À vista / PIX' },
                      { id: '12x' as const, label: 'Até 12x' },
                      { id: '18x' as const, label: 'Até 18x' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setPaymentMode(opt.id)}
                        className={`py-2 px-2 text-xs font-semibold rounded transition-colors whitespace-nowrap cursor-pointer ${
                          paymentMode === opt.id
                            ? 'bg-white text-[#002B84]'
                            : 'text-blue-100 hover:text-white'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <label className="block text-xs text-blue-200">
                  Seu nome (opcional)
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Ex: João Pedro"
                    className="mt-1 w-full bg-[#001542] border border-white/20 rounded-md px-3 py-2 text-sm text-white placeholder:text-blue-200/40 focus-visible:outline-2 focus-visible:outline-white"
                  />
                </label>

                <label className="block text-xs text-blue-200">
                  Vai dar algum videogame na troca? (opcional)
                  <input
                    type="text"
                    value={tradeInNote}
                    onChange={(e) => setTradeInNote(e.target.value)}
                    placeholder="Ex: PS4 Slim 1TB com 1 controle"
                    className="mt-1 w-full bg-[#001542] border border-white/20 rounded-md px-3 py-2 text-sm text-white placeholder:text-blue-200/40 focus-visible:outline-2 focus-visible:outline-white"
                  />
                </label>
              </div>
            </>
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-white/15 bg-[#001542] space-y-4">
            <div className="space-y-1">
              <div className="flex items-baseline justify-between text-sm text-blue-200">
                <span>Subtotal à vista / PIX</span>
                <span className="font-mono tabular-nums text-lg font-bold text-white">
                  {formatBRL(subtotal)}
                </span>
              </div>
              {paymentMode !== 'pix' && (
                <div className="flex items-baseline justify-between text-xs text-blue-200/85">
                  <span>Estimativa em {installmentCount}x no cartão</span>
                  <span className="font-mono tabular-nums font-semibold text-blue-100">
                    {installmentCount}x de {formatBRLWithCents(installmentValue)}
                  </span>
                </div>
              )}
            </div>

            {orderSent && (
              <div className="p-3 rounded-md bg-emerald-500/20 border border-emerald-400/40 flex items-center gap-2 text-xs text-emerald-100">
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Resumo aberto no WhatsApp! Nossa equipe responderá em instantes.</span>
              </div>
            )}

            <div className="flex flex-col gap-2">
              <a
                href={buildWhatsAppLink(whatsappSummary)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOrderSent(true)}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-sm font-bold text-[#002B84] bg-white hover:bg-blue-50 rounded-md transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Finalizar Pedido no WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={onClear}
                className="w-full py-2 text-xs font-medium text-blue-200/80 hover:text-white transition-colors cursor-pointer"
              >
                Limpar sacola
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
