import React, { useMemo, useState } from 'react';
import {
  Search,
  MessageCircle,
  Instagram,
  MapPin,
  ArrowDown,
  ShieldCheck,
  CreditCard,
  RefreshCw,
  Wrench,
  ChevronRight,
} from 'lucide-react';
import {
  ConsoleCategory,
  ConsoleProduct,
  PRODUCTS,
  STORE_INFO,
  buildWhatsAppLink,
  formatBRL,
} from './data/catalog';
import { BrandLogoImage, CircuitPattern } from './components/CircuitPattern';
import { Header } from './components/Header';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { TradeInSection } from './components/TradeInSection';

const CATEGORY_TABS: { id: ConsoleCategory; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'ps5', label: 'PlayStation 5' },
  { id: 'ps4', label: 'PlayStation 4' },
  { id: 'xbox-series', label: 'Xbox Series' },
  { id: 'xbox-one', label: 'Xbox One' },
];

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ConsoleCategory>('todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<ConsoleProduct | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [spotlightIndex, setSpotlightIndex] = useState(0);

  const spotlightProducts = useMemo(() => [PRODUCTS[0], PRODUCTS[1], PRODUCTS[2]], []);
  const activeSpotlight = spotlightProducts[spotlightIndex];

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((item) => {
      const matchesCategory =
        activeCategory === 'todos' || item.category === activeCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        item.name.toLowerCase().includes(query) ||
        item.brand.toLowerCase().includes(query) ||
        item.storage.toLowerCase().includes(query) ||
        item.condition.toLowerCase().includes(query) ||
        item.highlightNote.toLowerCase().includes(query)
      );
    });
  }, [activeCategory, searchQuery]);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (product: ConsoleProduct) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  return (
    <div id="topo" className="min-h-screen flex flex-col bg-[#002B84] text-white">
      <Header cartCount={totalCartCount} onOpenCart={() => setIsCartOpen(true)} />

      <main className="flex-1">
        {/* SECTION 1: HERO (Cobalt Blue #0038A8 + PCB Circuit Traces + Brand Identity) */}
        <section className="relative bg-[#0038A8] poly-surface overflow-hidden border-b border-white/15">
          <CircuitPattern className="absolute inset-0" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14 lg:pt-16 lg:pb-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Left Column: Official Brand Identity & Primary CTA */}
              <div className="lg:col-span-7 flex flex-col justify-center">
                <p className="text-xs sm:text-sm font-medium text-blue-100/90 tracking-wide">
                  PlayStation &amp; Xbox · Revisados em Bancada · 3 Meses de Garantia
                </p>

                <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-0">
                  <span className="font-display italic font-extrabold text-5xl sm:text-6xl lg:text-7xl tracking-tight uppercase chrome-text leading-none">
                    Martins
                  </span>
                  <span className="font-display italic font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight uppercase xp-outline-text leading-none">
                    XP Games
                  </span>
                </div>

                <h1 className="mt-5 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.08] max-w-2xl text-balance">
                  Consoles revisados, impecáveis na caixa e prontos para jogar.
                </h1>

                <p className="mt-4 text-base sm:text-lg text-blue-100/90 max-w-xl leading-relaxed">
                  Trabalhamos com PlayStation 5, PS4, Xbox Series e Xbox One revisados e higienizados. Aceitamos seu videogame usado na troca e parcelamos em até 18x em mais de 1 cartão.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#catalogo"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-[#002B84] bg-white hover:bg-blue-50 active:scale-[0.98] rounded-md transition-all duration-150 shadow-lg shadow-[#00123A]/35 whitespace-nowrap"
                  >
                    <span>Explorar Catálogo</span>
                    <ArrowDown className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <a
                    href={buildWhatsAppLink(
                      `Olá, ${STORE_INFO.name}! Gostaria de consultar os consoles disponíveis em estoque.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-[#002060]/85 hover:bg-[#001542] border border-white/25 rounded-md transition-colors duration-150 whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>WhatsApp {STORE_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              {/* Right Column: Official Logo Emblem + Interactive Studio Console Spotlight */}
              <div className="lg:col-span-5 flex flex-col gap-4">
                <div className="flex-1 grid grid-cols-12 gap-4 bg-[#00226B]/90 border border-white/20 rounded-xl p-4 shadow-2xl shadow-[#000D2B]/50">
                  {/* Official Logo Tile */}
                  <div className="col-span-5 flex flex-col justify-between gap-3">
                    <div className="aspect-square w-full rounded-lg overflow-hidden border border-white/20 bg-[#0038A8]">
                      <BrandLogoImage className="w-full h-full" />
                    </div>
                    <div className="space-y-1">
                      <span className="block text-xs font-semibold text-blue-200">
                        Destaque em estoque
                      </span>
                      <div className="flex flex-col gap-1.5">
                        {spotlightProducts.map((sp, idx) => (
                          <button
                            key={sp.id}
                            type="button"
                            onClick={() => setSpotlightIndex(idx)}
                            className={`text-left px-2.5 py-1.5 rounded text-xs font-semibold transition-colors cursor-pointer truncate ${
                              spotlightIndex === idx
                                ? 'bg-white text-[#002B84]'
                                : 'bg-[#001542]/75 text-blue-100 hover:bg-[#001542]'
                            }`}
                          >
                            {sp.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Active Flagship Photo */}
                  <div className="col-span-7 relative rounded-lg overflow-hidden border border-white/15 bg-[#001542] min-h-[280px]">
                    <img
                      src={activeSpotlight.image}
                      alt={activeSpotlight.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-[#001036] via-[#001036]/85 to-transparent">
                      <p className="text-[11px] font-medium text-blue-200">
                        {activeSpotlight.storage} · {activeSpotlight.condition}
                      </p>
                      <div className="mt-0.5 flex items-baseline justify-between gap-2">
                        <span className="font-mono tabular-nums text-base font-bold text-white">
                          {formatBRL(activeSpotlight.pricePix)}
                        </span>
                        <button
                          type="button"
                          onClick={() => setSelectedProduct(activeSpotlight)}
                          className="inline-flex items-center gap-0.5 text-xs font-semibold text-white hover:text-blue-200 underline underline-offset-2 cursor-pointer whitespace-nowrap"
                        >
                          <span>Ver</span>
                          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column Store Pillars Strip Below Hero Split */}
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 rounded-lg bg-[#00226B]/85 border border-white/15 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-blue-200 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-bold text-white">3 Meses de Garantia</h2>
                  <p className="mt-0.5 text-xs text-blue-100/80 leading-relaxed">
                    Todos os consoles acompanham selo de garantia real pela loja.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-[#00226B]/85 border border-white/15 flex items-start gap-3">
                <CreditCard className="w-5 h-5 text-blue-200 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-bold text-white">Até 18x em 2+ Cartões</h2>
                  <p className="mt-0.5 text-xs text-blue-100/80 leading-relaxed">
                    Flexibilidade para dividir em mais de um cartão de crédito.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-[#00226B]/85 border border-white/15 flex items-start gap-3">
                <RefreshCw className="w-5 h-5 text-blue-200 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-bold text-white">Troca pelo seu Usado</h2>
                  <p className="mt-0.5 text-xs text-blue-100/80 leading-relaxed">
                    Pegamos seu videogame atual como parte do pagamento.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-[#00226B]/85 border border-white/15 flex items-start gap-3">
                <Wrench className="w-5 h-5 text-blue-200 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-bold text-white">Revisão Técnica</h2>
                  <p className="mt-0.5 text-xs text-blue-100/80 leading-relaxed">
                    Limpeza interna, pasta térmica nova e testes completos de bancada.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: FEATURED CATALOG GRID */}
        <section id="catalogo" className="py-16 lg:py-20 bg-[#002B84] relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Header + Toolbar */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/15">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-200">
                  Pronta Entrega · Fotos Reais do Estoque
                </p>
                <h2 className="mt-1.5 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-white">
                  Catálogo de Consoles
                </h2>
              </div>

              {/* Search & Category Controls */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="relative">
                  <Search
                    className="w-4 h-4 text-blue-200/75 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar PS5, Xbox, 1TB..."
                    aria-label="Buscar consoles no catálogo"
                    className="w-full sm:w-60 pl-10 pr-4 py-2.5 bg-[#001542] border border-white/20 rounded-md text-sm text-white placeholder:text-blue-200/50 focus-visible:outline-2 focus-visible:outline-white"
                  />
                </div>

                <div
                  role="tablist"
                  aria-label="Filtrar por plataforma"
                  className="flex flex-wrap items-center gap-1 p-1 bg-[#001542] border border-white/15 rounded-md"
                >
                  {CATEGORY_TABS.map((tab) => {
                    const active = activeCategory === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveCategory(tab.id)}
                        className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-white text-[#002B84]'
                            : 'text-blue-100 hover:text-white'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 3-Column Product Grid */}
            {filteredProducts.length === 0 ? (
              <div className="my-12 p-10 rounded-xl bg-[#031B52] border border-white/15 text-center">
                <p className="text-lg font-bold text-white">
                  Nenhum console encontrado para &ldquo;{searchQuery}&rdquo;
                </p>
                <p className="mt-1.5 text-sm text-blue-200/80">
                  Tente outro termo ou fale conosco no WhatsApp para encomendar um modelo específico.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('todos');
                  }}
                  className="mt-5 px-5 py-2.5 text-sm font-semibold text-[#002B84] bg-white rounded-md hover:bg-blue-50 transition-colors cursor-pointer"
                >
                  Mostrar Todos os Consoles
                </button>
              </div>
            ) : (
              <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onSelect={setSelectedProduct}
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* SECTION 3: TRADE-IN, 18X & STORE VARIETY SHOWCASE */}
        <TradeInSection />
      </main>

      {/* SECTION 4: CONTACT & FOOTER */}
      <footer
        id="contato"
        className="relative bg-[#001542] border-t border-white/15 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
            <div className="md:col-span-5 flex items-start gap-4">
              <div className="w-20 h-20 rounded-lg overflow-hidden border border-white/20 shrink-0 bg-[#0038A8]">
                <BrandLogoImage className="w-full h-full" />
              </div>
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="font-display italic font-extrabold text-2xl uppercase chrome-text">
                    Martins
                  </span>
                  <span className="font-display italic font-extrabold text-xl uppercase xp-outline-text">
                    XP Games
                  </span>
                </div>
                <p className="mt-2 text-sm text-blue-100/80 leading-relaxed max-w-sm">
                  Compra, venda e troca de consoles PlayStation e Xbox revisados com garantia de 3 meses e parcelamento em até 18x.
                </p>
              </div>
            </div>

            <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <a
                href={buildWhatsAppLink(
                  `Olá, ${STORE_INFO.name}! Vim pelo site e gostaria de falar com um atendente.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-lg bg-[#031B52] border border-white/15 hover:border-white/40 transition-colors flex flex-col justify-between gap-3"
              >
                <MessageCircle className="w-5 h-5 text-blue-200" aria-hidden="true" />
                <div>
                  <span className="block text-xs text-blue-200/80">WhatsApp Direto</span>
                  <span className="font-mono tabular-nums text-sm font-bold text-white">
                    {STORE_INFO.phoneDisplay}
                  </span>
                </div>
              </a>

              <a
                href={STORE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-lg bg-[#031B52] border border-white/15 hover:border-white/40 transition-colors flex flex-col justify-between gap-3"
              >
                <Instagram className="w-5 h-5 text-blue-200" aria-hidden="true" />
                <div>
                  <span className="block text-xs text-blue-200/80">Instagram Oficial</span>
                  <span className="text-sm font-bold text-white">
                    {STORE_INFO.instagramHandle}
                  </span>
                </div>
              </a>

              <a
                href={STORE_INFO.googleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-lg bg-[#031B52] border border-white/15 hover:border-white/40 transition-colors flex flex-col justify-between gap-3"
              >
                <MapPin className="w-5 h-5 text-blue-200" aria-hidden="true" />
                <div>
                  <span className="block text-xs text-blue-200/80">Localização &amp; Avaliações</span>
                  <span className="text-sm font-bold text-white">Ver no Google</span>
                </div>
              </a>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-blue-200/70">
            <p>© {new Date().getFullYear()} Martins XP Games. Todos os direitos reservados.</p>
            <p>Consoles revisados · 3 meses de garantia · Mais de 1 cartão em até 18x</p>
          </div>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveFromCart}
        onClear={handleClearCart}
      />
    </div>
  );
}
