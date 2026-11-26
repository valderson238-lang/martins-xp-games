import React, { useState } from 'react';
import { ArrowRight, CreditCard, RefreshCw, ShieldCheck, MessageCircle } from 'lucide-react';
import {
  PRODUCTS,
  STORE_INFO,
  TRADE_IN_OPTIONS,
  buildWhatsAppLink,
  calculateInstallment,
  formatBRL,
  formatBRLWithCents,
} from '../data/catalog';

export const TradeInSection: React.FC = () => {
  const [targetId, setTargetId] = useState<string>(PRODUCTS[0].id);
  const [tradeInId, setTradeInId] = useState<string>('ps4-slim');
  const [cardsCount, setCardsCount] = useState<'1' | '2+'>('2+');
  const [installments, setInstallments] = useState<number>(18);

  const selectedProduct = PRODUCTS.find((p) => p.id === targetId) ?? PRODUCTS[0];
  const selectedTrade =
    TRADE_IN_OPTIONS.find((t) => t.id === tradeInId) ?? TRADE_IN_OPTIONS[0];

  const netAmount = Math.max(0, selectedProduct.pricePix - selectedTrade.estimatedCredit);
  const installmentValue = calculateInstallment(netAmount, installments);

  const whatsappMsg = [
    `Olá, ${STORE_INFO.name}! Fiz uma simulação no site:`,
    `• Console desejado: ${selectedProduct.name} (${selectedProduct.storage})`,
    selectedTrade.estimatedCredit > 0
      ? `• Meu usado na troca: ${selectedTrade.name} (abatimento estimado: ${formatBRL(selectedTrade.estimatedCredit)})`
      : `• Sem console na troca`,
    `• Pagamento: ${
      installments === 1
        ? `À vista no PIX (${formatBRL(netAmount)})`
        : `${installments}x de ${formatBRLWithCents(installmentValue)} usando ${cardsCount === '2+' ? 'mais de 1 cartão' : '1 cartão'}`
    }`,
    `Gostaria de avaliar e confirmar os valores.`,
  ].join('\n');

  return (
    <section
      id="troca"
      className="relative py-20 bg-[#00226B] border-y border-white/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Authentic Store Stock Photo */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative flex-1 min-h-[380px] rounded-xl overflow-hidden border border-white/15 bg-[#001542] shadow-xl">
              <img
                src={STORE_INFO.varietyImage}
                alt="Variedade de consoles em estoque na Martins XP Games: PS5, PS4 e Xbox Series S"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-[#00123A] via-[#00123A]/85 to-transparent"
              >
                <p className="text-xs font-medium text-blue-200">
                  Estoque rotativo e variedades · Entrega e retirada
                </p>
                <h3 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold uppercase text-white">
                  Pegamos seu videogame como parte de pagamento
                </h3>
                <p className="mt-1.5 text-sm text-blue-100/90 max-w-lg">
                  Avaliação justa e rápida pelo WhatsApp. Você também pode dividir o restante em até 18x usando mais de 1 cartão de crédito.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Trade-In & 18x Multi-Card Simulator */}
          <div className="lg:col-span-6 flex flex-col justify-between bg-[#031B52] border border-white/15 rounded-xl p-6 sm:p-8 shadow-xl">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-200">
                Simulador Transparente
              </span>
              <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white">
                Simule sua troca ou parcelamento em até 18x
              </h2>
              <p className="mt-2 text-sm text-blue-100/80">
                Combine seu console usado com pagamento à vista no PIX ou parcelado em 1 ou mais cartões.
              </p>

              <div className="mt-6 space-y-4">
                <label className="block text-xs font-medium text-blue-200">
                  1. Qual console você quer levar?
                  <select
                    value={targetId}
                    onChange={(e) => setTargetId(e.target.value)}
                    className="mt-1.5 w-full bg-[#001542] border border-white/20 rounded-md px-3.5 py-2.5 text-sm text-white focus-visible:outline-2 focus-visible:outline-white"
                  >
                    {PRODUCTS.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} ({p.storage}) — {formatBRL(p.pricePix)}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block text-xs font-medium text-blue-200">
                  2. Vai dar algum videogame usado na troca?
                  <select
                    value={tradeInId}
                    onChange={(e) => setTradeInId(e.target.value)}
                    className="mt-1.5 w-full bg-[#001542] border border-white/20 rounded-md px-3.5 py-2.5 text-sm text-white focus-visible:outline-2 focus-visible:outline-white"
                  >
                    {TRADE_IN_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.name}
                        {opt.estimatedCredit > 0
                          ? ` (abatimento est. ${formatBRL(opt.estimatedCredit)})`
                          : ''}
                      </option>
                    ))}
                  </select>
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <span className="block text-xs font-medium text-blue-200 mb-1.5">
                      3. Quantos cartões?
                    </span>
                    <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#001542] rounded-md border border-white/15">
                      <button
                        type="button"
                        onClick={() => setCardsCount('1')}
                        className={`py-2 px-3 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                          cardsCount === '1'
                            ? 'bg-white text-[#002B84]'
                            : 'text-blue-100 hover:text-white'
                        }`}
                      >
                        1 Cartão
                      </button>
                      <button
                        type="button"
                        onClick={() => setCardsCount('2+')}
                        className={`py-2 px-3 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                          cardsCount === '2+'
                            ? 'bg-white text-[#002B84]'
                            : 'text-blue-100 hover:text-white'
                        }`}
                      >
                        2 ou mais
                      </button>
                    </div>
                  </div>

                  <label className="block text-xs font-medium text-blue-200">
                    4. Parcelamento
                    <select
                      value={installments}
                      onChange={(e) => setInstallments(Number(e.target.value))}
                      className="mt-1.5 w-full bg-[#001542] border border-white/20 rounded-md px-3.5 py-2.5 text-sm text-white tabular-nums focus-visible:outline-2 focus-visible:outline-white"
                    >
                      <option value={1}>À vista no PIX</option>
                      {[3, 6, 10, 12, 15, 18].map((n) => (
                        <option key={n} value={n}>
                          {n}x no cartão
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              </div>
            </div>

            {/* Live Tabular Result */}
            <div className="mt-6 pt-6 border-t border-white/15">
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <div>
                  <span className="block text-xs text-blue-200">
                    Diferença estimada ({selectedTrade.estimatedCredit > 0 ? 'após troca' : 'valor integral'})
                  </span>
                  <span className="font-mono tabular-nums text-3xl font-bold text-white">
                    {formatBRL(netAmount)}
                  </span>
                </div>
                <div className="text-left sm:text-right">
                  <span className="block text-xs text-blue-200">
                    {installments === 1
                      ? 'Pagamento imediato via PIX'
                      : `Em ${installments}x (${cardsCount === '2+' ? 'multi-cartão' : 'cartão único'})`}
                  </span>
                  <span className="font-mono tabular-nums text-xl font-bold text-blue-200">
                    {installments === 1
                      ? formatBRL(netAmount)
                      : `${installments}x de ${formatBRLWithCents(installmentValue)}`}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex flex-col sm:flex-row gap-3">
                <a
                  href={buildWhatsAppLink(whatsappMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-5 text-sm font-bold text-[#002B84] bg-white hover:bg-blue-50 rounded-md transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Enviar Simulação no WhatsApp</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              <div
                id="garantia"
                className="mt-5 pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-blue-100/85"
              >
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-blue-300 shrink-0" aria-hidden="true" />
                  <span>3 meses de garantia</span>
                </div>
                <div className="flex items-center gap-2">
                  <RefreshCw className="w-4 h-4 text-blue-300 shrink-0" aria-hidden="true" />
                  <span>Troca avaliada na hora</span>
                </div>
                <div className="flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-blue-300 shrink-0" aria-hidden="true" />
                  <span>Mais de 1 cartão até 18x</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
