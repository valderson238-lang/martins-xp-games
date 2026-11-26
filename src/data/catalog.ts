export type ConsoleCategory = 'todos' | 'ps5' | 'ps4' | 'xbox-series' | 'xbox-one';

export interface ConsoleProduct {
  id: string;
  name: string;
  brand: 'PlayStation' | 'Xbox';
  category: Exclude<ConsoleCategory, 'todos'>;
  storage: string;
  condition: string;
  warranty: string;
  highlightNote: string;
  pricePix: number;
  image: string;
  description: string;
  includedItems: string[];
  specs: {
    label: string;
    value: string;
  }[];
}

export interface TradeInOption {
  id: string;
  name: string;
  estimatedCredit: number;
}

export const STORE_INFO = {
  name: 'Martins XP Games',
  phoneDisplay: '+55 22 99217-8529',
  whatsappNumber: '5522992178529',
  instagramHandle: '@martinsxpgames',
  instagramUrl: 'https://www.instagram.com/martinsxpgames?gwpx=MW9ueDJvMTUwNXAzcA==',
  googleUrl: 'https://share.google/nk0UsglN2NwF9JZds',
  logoImage: '/assets/aistudio/244594696_1517227218645829_4660232366261276723_n_bbac3fab.jpg',
  varietyImage:
    '/assets/aistudio/Aqui_na_Martins_contamos_com_variedades____._Pegamos_seu_v_deo_game_como_parte_de_pagamento__._Aceitamos_mais_de_1_cart_o_de_cr_dito_em_at__18x___JPG__1bce9d0d.jpg',
};

export const PRODUCTS: ConsoleProduct[] = [
  {
    id: 'ps5-slim-digital-caixa',
    name: 'PlayStation 5 Slim Digital',
    brand: 'PlayStation',
    category: 'ps5',
    storage: '1TB SSD',
    condition: 'Impecável na Caixa',
    warranty: '3 meses de garantia',
    highlightNote: 'Modelo mais procurado com SSD de 1TB',
    pricePix: 3290,
    image:
      '/assets/aistudio/__PlayStation_5_PS5_Slim_-_Vers_o_Digital_1TB__Na_Caixa___Console_impec_vel__modelo_mais_procurado_com_armazenamento_de_1TB__rodando_tudo_em_alt_ssima__exported_0_b33d57e5.jpg',
    description:
      'Console PlayStation 5 Slim edição digital com armazenamento ultrarrápido de 1TB. Acompanha caixa original, DualSense impecável e revisão completa realizada pela nossa bancada.',
    includedItems: [
      'Console PS5 Slim Digital 1TB',
      '1 Controle DualSense Original',
      'Caixa Original do Console',
      'Cabo HDMI de Alta Velocidade',
      'Cabo de Força Original',
      '3 Meses de Garantia Martins XP',
    ],
    specs: [
      { label: 'Armazenamento', value: '1TB SSD NVMe' },
      { label: 'Mídia', value: 'Edição Digital' },
      { label: 'Resolução', value: 'Até 4K / 120Hz' },
      { label: 'Estado', value: 'Seminovo na Caixa' },
    ],
  },
  {
    id: 'xbox-series-x-1tb',
    name: 'Xbox Series X',
    brand: 'Xbox',
    category: 'xbox-series',
    storage: '1TB SSD',
    condition: 'Revisado + Brinde',
    warranty: '3 meses de garantia',
    highlightNote: "Acompanha Assassin's Creed Odyssey de brinde",
    pricePix: 3390,
    image:
      '/assets/aistudio/__Xbox_Series_X_._1TB__._Revisado__._3_meses_de_garantia_._1_controle_Original__._Cabo_de_for_a__._Cabo_Hdmi__._Assassins_Creed_Odyssey_de_brinde__._Tudo_e__exported_0_99e41a60.jpg',
    description:
      'O console mais poderoso da linha Xbox, totalmente revisado e testado. Vai completo com controle original, cabos e o jogo Assassin’s Creed Odyssey em mídia física de brinde.',
    includedItems: [
      'Console Xbox Series X 1TB',
      '1 Controle Xbox Original',
      "Jogo Assassin's Creed Odyssey (Brinde)",
      'Cabo HDMI Ultra High Speed',
      'Cabo de Força Original',
      '3 Meses de Garantia Martins XP',
    ],
    specs: [
      { label: 'Armazenamento', value: '1TB SSD Custom' },
      { label: 'Leitor', value: '4K UHD Blu-ray' },
      { label: 'Performance', value: '4K Nativo / 120 FPS' },
      { label: 'Revisão', value: 'Higienizado e Testado' },
    ],
  },
  {
    id: 'ps5-fat-leitor-cfi10',
    name: 'PlayStation 5 com Leitor (CFI-10)',
    brand: 'PlayStation',
    category: 'ps5',
    storage: '825GB SSD',
    condition: 'Impecável na Caixa',
    warranty: '3 meses de garantia',
    highlightNote: 'Versão com leitor de discos e cabos originais',
    pricePix: 3350,
    image:
      '/assets/aistudio/__PS5__._Vers_o_com_Leitor__._Modelo_CFI_10__._Em_estado_impec_vel__._3_meses_de_garantia__._1_Dualsense_Original__._Cabo_Hdmi_Original_._Cabo_de_for_a_O__exported_0_ee5c7ad5.jpg',
    description:
      'PlayStation 5 modelo CFI-10 com leitor de mídia física para jogos de PS4 e PS5. Acompanha caixa, DualSense original e cabos originais Sony.',
    includedItems: [
      'Console PS5 com Leitor (CFI-10)',
      '1 Controle DualSense Original',
      'Caixa Original',
      'Cabo HDMI Original Sony',
      'Cabo de Força Original',
      '3 Meses de Garantia Martins XP',
    ],
    specs: [
      { label: 'Modelo', value: 'CFI-10 com Leitor' },
      { label: 'Armazenamento', value: '825GB SSD' },
      { label: 'Compatibilidade', value: 'Discos PS5 e PS4' },
      { label: 'Estado', value: 'Impecável na Caixa' },
    ],
  },
  {
    id: 'ps5-slim-fw-1410',
    name: 'PlayStation 5 Slim (Firmware 14.10)',
    brand: 'PlayStation',
    category: 'ps5',
    storage: '1TB SSD',
    condition: 'Seminovo 1TB',
    warranty: '3 meses de garantia',
    highlightNote: 'Firmware 14.10 preservado',
    pricePix: 3250,
    image:
      '/assets/aistudio/__PlayStation_5_Slim__._Firmware_14.10__chance_de_desbloqueio___._All_Digital_SSD_1TB_._Em_excelente_estado__._3_meses_de_garantia__._1_Dualsense_Original_.__exported_0_7699f3f6.jpg',
    description:
      'PS5 Slim All Digital com SSD de 1TB em excelente estado de conservação e firmware 14.10 preservado. Revisado com selo de garantia Martins XP Games.',
    includedItems: [
      'Console PS5 Slim Digital 1TB',
      '1 Controle DualSense Original',
      'Cabo HDMI e Cabo de Força',
      'Firmware 14.10 Preservado',
      '3 Meses de Garantia Martins XP',
    ],
    specs: [
      { label: 'Firmware', value: '14.10 Preservado' },
      { label: 'Armazenamento', value: '1TB SSD' },
      { label: 'Edição', value: 'All Digital' },
      { label: 'Estado', value: 'Excelente Conservação' },
    ],
  },
  {
    id: 'xbox-one-x-1tb-caixa',
    name: 'Xbox One X 4K Native',
    brand: 'Xbox',
    category: 'xbox-one',
    storage: '1TB',
    condition: 'Na Caixa Original',
    warranty: '3 meses de garantia',
    highlightNote: 'Alta performance 4K nativo com caixa original',
    pricePix: 1790,
    image:
      '/assets/aistudio/__Xbox_One_X_1TB__4K_Native__-_Na_Caixa_Original_e_com_Garantia___Console_em_excelente_estado_de_conserva__o__revisado_e_com_alta_performance_de_proces__exported_0_83aefd05.jpg',
    description:
      'Console Xbox One X 1TB 4K Native em excelente estado, na caixa original. Higienizado, revisado e pronto para rodar títulos em altíssima resolução.',
    includedItems: [
      'Console Xbox One X 1TB',
      '1 Controle Original Xbox',
      'Caixa Original',
      'Cabo HDMI e Cabo de Força',
      '3 Meses de Garantia Martins XP',
    ],
    specs: [
      { label: 'Armazenamento', value: '1TB HD' },
      { label: 'Resolução', value: '4K Nativo HDR' },
      { label: 'Leitor', value: '4K UHD Blu-ray' },
      { label: 'Estado', value: 'Revisado na Caixa' },
    ],
  },
  {
    id: 'ps4-slim-500gb-spiderman',
    name: 'PlayStation 4 Slim + Spider-Man',
    brand: 'PlayStation',
    category: 'ps4',
    storage: '500GB',
    condition: 'Revisado + Jogo Original',
    warranty: '3 meses de garantia',
    highlightNote: "Acompanha Marvel's Spider-Man mídia física",
    pricePix: 1650,
    image:
      '/assets/aistudio/__PlayStation_4_PS4_Slim_500GB_-_Revisado_e_com_Garantia____O_QUE_ACOMPANHA____Console_PS4_Slim_500GB___1_Controle_Original___Jogo_Spider-Man_Or__exported_0_90b7931d.jpg',
    description:
      'PS4 Slim 500GB revisado com selo de garantia Martins XP Games. Vai pronto para jogar com 1 controle DualShock 4 original e o jogo Marvel’s Spider-Man original.',
    includedItems: [
      'Console PS4 Slim 500GB',
      '1 Controle DualShock 4 Original',
      "Jogo Marvel's Spider-Man Original",
      'Cabo HDMI, Cabo USB e Força',
      '3 Meses de Garantia Martins XP',
    ],
    specs: [
      { label: 'Armazenamento', value: '500GB' },
      { label: 'Jogo Incluso', value: "Marvel's Spider-Man" },
      { label: 'Controle', value: '1x DualShock 4 Original' },
      { label: 'Garantia', value: '3 Meses pela Loja' },
    ],
  },
  {
    id: 'xbox-one-s-1tb-digital',
    name: 'Xbox One S All Digital',
    brand: 'Xbox',
    category: 'xbox-one',
    storage: '1TB',
    condition: 'Super Branco · Revisado',
    warranty: '3 meses de garantia',
    highlightNote: 'Pasta térmica nova e revisão preventiva completa',
    pricePix: 1290,
    image:
      '/assets/aistudio/__Xbox_One_S_1TB__._All_Digital__._Em_excelente_estado__._Super_branco__._Revisado_._Pasta_t_rmica_Zera__._3_meses_de_garantia_._1_controle_original_j__co__exported_0_7c981940.jpg',
    description:
      'Xbox One S 1TB All Digital super branco, em excelente estado estético e técnico. Revisado com troca de pasta térmica zera para máximo silêncio e durabilidade.',
    includedItems: [
      'Console Xbox One S 1TB All Digital',
      '1 Controle Xbox Original',
      'Pasta Térmica Nova Aplicada',
      'Cabo HDMI e Cabo de Força',
      '3 Meses de Garantia Martins XP',
    ],
    specs: [
      { label: 'Armazenamento', value: '1TB' },
      { label: 'Manutenção', value: 'Pasta Térmica Nova' },
      { label: 'Cor', value: 'Branco Impecável' },
      { label: 'Garantia', value: '3 Meses pela Loja' },
    ],
  },
];

export const TRADE_IN_OPTIONS: TradeInOption[] = [
  { id: 'none', name: 'Não vou dar console na troca', estimatedCredit: 0 },
  { id: 'ps4-slim', name: 'PlayStation 4 Slim (completo)', estimatedCredit: 1100 },
  { id: 'ps4-pro', name: 'PlayStation 4 Pro (completo)', estimatedCredit: 1450 },
  { id: 'xbox-one-s', name: 'Xbox One S (completo)', estimatedCredit: 850 },
  { id: 'xbox-series-s', name: 'Xbox Series S (completo)', estimatedCredit: 1450 },
  { id: 'nintendo-switch', name: 'Nintendo Switch V2 / OLED', estimatedCredit: 1350 },
];

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
}

export function formatBRLWithCents(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

/**
 * Estimates total financed amount for up to 18x credit card installments.
 */
export function calculateInstallment(netAmount: number, installments: number): number {
  if (netAmount <= 0) return 0;
  if (installments <= 1) return netAmount;
  // Standard retail installment coefficient curve up to 18x
  const feeRate = 0.039 + (installments - 2) * 0.0095;
  const totalWithFee = netAmount * (1 + feeRate);
  return totalWithFee / installments;
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
