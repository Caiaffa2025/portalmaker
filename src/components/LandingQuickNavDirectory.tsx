import React, { useState, useMemo } from 'react';
import { TabType } from '../types';
import { 
  Cpu, 
  Layers, 
  Wrench, 
  FolderGit2, 
  TrendingUp, 
  AlertTriangle, 
  Calculator, 
  Trophy, 
  ShoppingBag, 
  Heart, 
  Bot, 
  Grid, 
  SlidersHorizontal, 
  Search, 
  ArrowRight, 
  Sparkles, 
  Zap, 
  Compass, 
  BookOpen, 
  ExternalLink,
  ChevronDown,
  ChevronUp,
  LayoutGrid,
  ListFilter,
  CheckCircle2,
  Radio,
  Eye
} from 'lucide-react';

export interface QuickLinkItem {
  id: string;
  title: string;
  category: 'destaques' | 'hardware' | 'eletronica' | 'sensores' | 'projetos' | 'ferramentas';
  categoryLabel: string;
  description: string;
  badge?: string;
  badgeColor?: string;
  icon: React.ReactNode;
  action: {
    type: 'tab' | 'protoboard' | 'mentor' | 'compare' | 'electronics_guide';
    tabTarget?: TabType;
    context?: string;
  };
}

interface LandingQuickNavDirectoryProps {
  onNavigateTab?: (tab: TabType) => void;
  openMentorWithContext: (context: string) => void;
  openProtoboardModal?: () => void;
  onOpenElectronicsGuide?: () => void;
  onOpenComparator?: () => void;
}

export const DIRECTORY_LINKS: QuickLinkItem[] = [
  // Destaques / Acesso Rápido
  {
    id: 'link-protoboard-direct',
    title: 'Bancada Virtual Protoboard 830P',
    category: 'destaques',
    categoryLabel: 'Destaques',
    description: 'Simulador visual interativo com trilhas de energia e conexões de jumpers.',
    badge: 'Simulador',
    badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    icon: <Grid className="w-4 h-4 text-emerald-400" />,
    action: { type: 'protoboard' },
  },
  {
    id: 'link-mentor-ia-direct',
    title: 'Mentor Maker IA & Debugger',
    category: 'destaques',
    categoryLabel: 'Destaques',
    description: 'Assistente inteligente para depuração C++, diagramas elétricos e esquemas.',
    badge: 'Inteligência Artificial',
    badgeColor: 'bg-[#f27d26]/10 text-[#f27d26] border-[#f27d26]/20',
    icon: <Bot className="w-4 h-4 text-[#f27d26]" />,
    action: { type: 'mentor', context: 'Ajuda geral de prototipagem e engenharia maker' },
  },
  {
    id: 'link-favorites-bom-direct',
    title: 'Favoritos & Lista de Compras BOM',
    category: 'destaques',
    categoryLabel: 'Destaques',
    description: 'Gerenciador de componentes salvos com cálculo de orçamento e lista de compras.',
    badge: 'Orçamento R$',
    badgeColor: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
    icon: <Heart className="w-4 h-4 text-rose-400" />,
    action: { type: 'tab', tabTarget: 'favorites' },
  },
  {
    id: 'link-compare-boards-direct',
    title: 'Comparador de Hardware Lado a Lado',
    category: 'destaques',
    categoryLabel: 'Destaques',
    description: 'Compare clock, flash, SRAM, consumo e GPIOs de Arduino, ESP32 e STM32.',
    badge: 'Comparador',
    badgeColor: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
    icon: <SlidersHorizontal className="w-4 h-4 text-cyan-400" />,
    action: { type: 'compare' },
  },

  // Hardware & Placas
  {
    id: 'link-esp32-spec',
    title: 'ESP32 DevKit V1 (Wi-Fi + BLE)',
    category: 'hardware',
    categoryLabel: 'Hardware & Placas',
    description: 'Microcontrolador dual-core 240MHz com Wi-Fi e Bluetooth nativos.',
    badge: 'Dual Core',
    badgeColor: 'bg-[#f27d26]/10 text-[#f27d26] border-[#f27d26]/20',
    icon: <Radio className="w-4 h-4 text-[#f27d26]" />,
    action: { type: 'tab', tabTarget: 'hardware' },
  },
  {
    id: 'link-arduino-uno-spec',
    title: 'Arduino Uno R3 (ATmega328P)',
    category: 'hardware',
    categoryLabel: 'Hardware & Placas',
    description: 'A placa educacional padrão da eletrônica maker com lógica 5V e 14 GPIOs.',
    badge: 'Padrão 5V',
    badgeColor: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
    icon: <Cpu className="w-4 h-4 text-cyan-400" />,
    action: { type: 'tab', tabTarget: 'hardware' },
  },
  {
    id: 'link-pico-w-spec',
    title: 'Raspberry Pi Pico W (RP2040)',
    category: 'hardware',
    categoryLabel: 'Hardware & Placas',
    description: 'Processador dual-core Cortex-M0+ com periféricos PIO e Wi-Fi embarcado.',
    badge: 'PIO & MicroPython',
    badgeColor: 'bg-pink-500/10 text-pink-400 border-pink-500/20',
    icon: <Zap className="w-4 h-4 text-pink-400" />,
    action: { type: 'tab', tabTarget: 'hardware' },
  },
  {
    id: 'link-stm32-spec',
    title: 'STM32 Blue Pill (ARM Cortex-M3)',
    category: 'hardware',
    categoryLabel: 'Hardware & Placas',
    description: 'Alta densidade de timers, ADCs velozes de 12-bit e baixo custo industrial.',
    badge: 'ARM 32-bit',
    badgeColor: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
    icon: <Cpu className="w-4 h-4 text-indigo-400" />,
    action: { type: 'tab', tabTarget: 'hardware' },
  },

  // Eletrônica & Bancada
  {
    id: 'link-electronics-guide-deep',
    title: 'Anatomia dos Componentes & PCB',
    category: 'eletronica',
    categoryLabel: 'Eletrônica & Silício',
    description: 'Guia visual profundo: resistores, capacitores, diodos, transistores e ICs.',
    badge: 'Guia Visual',
    badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    icon: <Layers className="w-4 h-4 text-emerald-400" />,
    action: { type: 'tab', tabTarget: 'electronics' },
  },
  {
    id: 'link-resistor-calc-direct',
    title: 'Calculadora de Código de Cores',
    category: 'eletronica',
    categoryLabel: 'Eletrônica & Silício',
    description: 'Decodifique resistores de 4 e 5 faixas e calcule o resistor ideal para LEDs.',
    badge: 'Calculadora',
    badgeColor: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    icon: <Calculator className="w-4 h-4 text-amber-400" />,
    action: { type: 'tab', tabTarget: 'calculators' },
  },
  {
    id: 'link-voltage-divider-calc',
    title: 'Divisor de Tensão & Lei de Ohm',
    category: 'eletronica',
    categoryLabel: 'Eletrônica & Silício',
    description: 'Adapte sinais de 5V para 3.3V com cálculo de impedância e dissipação.',
    badge: 'Ferramenta',
    badgeColor: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    icon: <Zap className="w-4 h-4 text-blue-400" />,
    action: { type: 'tab', tabTarget: 'calculators' },
  },
  {
    id: 'link-battery-calc-direct',
    title: 'Autonomia de Bateria & Deep Sleep',
    category: 'eletronica',
    categoryLabel: 'Eletrônica & Silício',
    description: 'Simule o tempo de vida em baterias 18650 ou LiPo com ciclos ativos e sleep.',
    badge: 'IoT Power',
    badgeColor: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    icon: <Radio className="w-4 h-4 text-purple-400" />,
    action: { type: 'tab', tabTarget: 'calculators' },
  },

  // Sensores & Atuadores
  {
    id: 'link-sensors-dht22',
    title: 'Sensores Ambientais (DHT22, BMP280)',
    category: 'sensores',
    categoryLabel: 'Sensores & Atuadores',
    description: 'Pinagem, diagramas de ligação e bibliotecas para temperatura e pressão.',
    badge: 'I2C & OneWire',
    badgeColor: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
    icon: <Wrench className="w-4 h-4 text-sky-400" />,
    action: { type: 'tab', tabTarget: 'components' },
  },
  {
    id: 'link-actuators-servo-relay',
    title: 'Atuadores, Motores & Relés',
    category: 'sensores',
    categoryLabel: 'Sensores & Atuadores',
    description: 'Controle de cargas AC com relés 5V/12V, drivers de motor L298N e servomotores.',
    badge: 'Potência & PWM',
    badgeColor: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
    icon: <Wrench className="w-4 h-4 text-orange-400" />,
    action: { type: 'tab', tabTarget: 'components' },
  },
  {
    id: 'link-displays-oled',
    title: 'Displays & Visualizadores (OLED, LCD)',
    category: 'sensores',
    categoryLabel: 'Sensores & Atuadores',
    description: 'Comunicação I2C e SPI para telas SSD1306 128x64 e displays LCD 16x2.',
    badge: 'I2C / SPI',
    badgeColor: 'bg-teal-500/10 text-teal-400 border-teal-500/20',
    icon: <Layers className="w-4 h-4 text-teal-400" />,
    action: { type: 'tab', tabTarget: 'components' },
  },

  // Projetos & IoT
  {
    id: 'link-project-esp32-cam',
    title: 'ESP32-CAM Sistema de Segurança',
    category: 'projetos',
    categoryLabel: 'Projetos Práticos',
    description: 'Disparo por presença PIR, notificação no Telegram com foto e gravação SD.',
    badge: 'Câmera & IA',
    badgeColor: 'bg-red-500/10 text-red-400 border-red-500/20',
    icon: <FolderGit2 className="w-4 h-4 text-red-400" />,
    action: { type: 'tab', tabTarget: 'projects' },
  },
  {
    id: 'link-project-weather-station',
    title: 'Estação Meteorológica IoT OLED',
    category: 'projetos',
    categoryLabel: 'Projetos Práticos',
    description: 'Coleta de temperatura, umidade e altitude com interface gráfica I2C.',
    badge: 'Completo',
    badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    icon: <FolderGit2 className="w-4 h-4 text-emerald-400" />,
    action: { type: 'tab', tabTarget: 'projects' },
  },
  {
    id: 'link-project-robot-car',
    title: 'Robô Seguidor de Linha & Bluetooth',
    category: 'projetos',
    categoryLabel: 'Projetos Práticos',
    description: 'Chassi 2WD com ponte H L298N, sensores infravermelhos e controle por app.',
    badge: 'Robótica',
    badgeColor: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    icon: <FolderGit2 className="w-4 h-4 text-amber-400" />,
    action: { type: 'tab', tabTarget: 'projects' },
  },

  // Ferramentas & Diagnóstico
  {
    id: 'link-troubleshooting-c-errors',
    title: 'Troubleshooting & Erros de Código C++',
    category: 'ferramentas',
    categoryLabel: 'Diagnóstico & Testes',
    description: 'Guia de resolução para Brownout Detector, Guru Meditation e erros de compilação.',
    badge: 'Guia de Erros',
    badgeColor: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
    icon: <AlertTriangle className="w-4 h-4 text-rose-400" />,
    action: { type: 'tab', tabTarget: 'troubleshooting' },
  },
  {
    id: 'link-quizzes-challenges',
    title: 'Quizzes Maker & Conquistas de XP',
    category: 'ferramentas',
    categoryLabel: 'Diagnóstico & Testes',
    description: 'Teste seus conhecimentos em eletrônica, esquemáticos e programação com ranking.',
    badge: 'Gamificação XP',
    badgeColor: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    icon: <Trophy className="w-4 h-4 text-amber-400" />,
    action: { type: 'tab', tabTarget: 'quizzes' },
  },
  {
    id: 'link-shopping-kits-guide',
    title: 'Guia de Kits & Bancada Essencial',
    category: 'ferramentas',
    categoryLabel: 'Diagnóstico & Testes',
    description: 'Recomendações curadas de ferros de solda, multímetros, jumpers e kits iniciais.',
    badge: 'Guia de Compras',
    badgeColor: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    icon: <ShoppingBag className="w-4 h-4 text-blue-400" />,
    action: { type: 'tab', tabTarget: 'kits' },
  },
  {
    id: 'link-trends-iot',
    title: 'Tendências Tecnológicas & Protocolos IoT',
    category: 'ferramentas',
    categoryLabel: 'Diagnóstico & Testes',
    description: 'Comparativo de Matter, Thread, LoRaWAN, ESP-NOW e TinyML em microcontroladores.',
    badge: 'Inovação',
    badgeColor: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
    icon: <TrendingUp className="w-4 h-4 text-cyan-400" />,
    action: { type: 'tab', tabTarget: 'trends' },
  }
];

const CATEGORIES = [
  { id: 'all', label: 'Todos os Links', count: DIRECTORY_LINKS.length, icon: <LayoutGrid className="w-3.5 h-3.5" /> },
  { id: 'destaques', label: '⭐ Destaques', count: DIRECTORY_LINKS.filter(l => l.category === 'destaques').length, icon: <Sparkles className="w-3.5 h-3.5" /> },
  { id: 'hardware', label: '⚡ Placas & MCU', count: DIRECTORY_LINKS.filter(l => l.category === 'hardware').length, icon: <Cpu className="w-3.5 h-3.5" /> },
  { id: 'eletronica', label: '🔬 Eletrônica & PCB', count: DIRECTORY_LINKS.filter(l => l.category === 'eletronica').length, icon: <Layers className="w-3.5 h-3.5" /> },
  { id: 'sensores', label: '📡 Sensores & Bancada', count: DIRECTORY_LINKS.filter(l => l.category === 'sensores').length, icon: <Wrench className="w-3.5 h-3.5" /> },
  { id: 'projetos', label: '🚀 Projetos & IoT', count: DIRECTORY_LINKS.filter(l => l.category === 'projetos').length, icon: <FolderGit2 className="w-3.5 h-3.5" /> },
  { id: 'ferramentas', label: '🛠️ Ferramentas & Testes', count: DIRECTORY_LINKS.filter(l => l.category === 'ferramentas').length, icon: <Calculator className="w-3.5 h-3.5" /> },
];

export const LandingQuickNavDirectory: React.FC<LandingQuickNavDirectoryProps> = ({
  onNavigateTab,
  openMentorWithContext,
  openProtoboardModal,
  onOpenElectronicsGuide,
  onOpenComparator
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isExpanded, setIsExpanded] = useState<boolean>(true);

  const filteredLinks = useMemo(() => {
    return DIRECTORY_LINKS.filter((item) => {
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      const matchesSearch = searchQuery === '' || 
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.badge && item.badge.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleLinkClick = (item: QuickLinkItem) => {
    switch (item.action.type) {
      case 'protoboard':
        if (openProtoboardModal) openProtoboardModal();
        break;
      case 'mentor':
        openMentorWithContext(item.action.context || item.title);
        break;
      case 'compare':
        if (onOpenComparator) {
          onOpenComparator();
        } else if (onNavigateTab) {
          onNavigateTab('hardware');
        }
        break;
      case 'electronics_guide':
        if (onOpenElectronicsGuide) {
          onOpenElectronicsGuide();
        } else if (onNavigateTab) {
          onNavigateTab('electronics');
        }
        break;
      case 'tab':
      default:
        if (item.action.tabTarget && onNavigateTab) {
          onNavigateTab(item.action.tabTarget);
        }
        break;
    }
  };

  return (
    <section 
      id="landing-quick-nav-directory" 
      className="rounded-2xl bg-[#121215] border border-[#27272a] p-4 sm:p-6 shadow-xl shadow-black/40 transition-all w-full max-w-full overflow-hidden"
    >
      {/* Directory Header with Title & Expand Toggle */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#27272a]">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-[#f27d26]/10 text-[#f27d26] border border-[#f27d26]/20">
              <Compass className="w-5 h-5" />
            </div>
            <h2 className="text-base sm:text-lg font-bold text-white tracking-tight flex items-center gap-2">
              <span>Diretório de Acesso Rápido</span>
              <span className="text-[#f27d26] font-extrabold">• Menu Interativo</span>
            </h2>
          </div>
          <p className="text-xs text-[#a1a1aa] leading-relaxed">
            Clique nas categorias ou use o campo de busca para navegar instantaneamente entre módulos, ferramentas, esquemáticos e calculadoras.
          </p>
        </div>

        {/* Search & Collapse Control */}
        <div className="flex items-center gap-2.5 w-full md:w-auto">
          {/* Quick Search */}
          <div className="relative flex-1 md:w-64">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#71717a]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filtrar links & ferramentas..."
              className="w-full pl-8.5 pr-3 py-1.5 bg-[#18181b] border border-[#27272a] focus:border-[#f27d26] rounded-lg text-xs text-white placeholder-[#71717a] outline-none transition-colors"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#71717a] hover:text-white text-xs"
              >
                ✕
              </button>
            )}
          </div>

          {/* Toggle Expand/Collapse */}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#18181b] hover:bg-[#202024] border border-[#27272a] text-xs font-semibold text-[#f4f4f5] transition-colors shrink-0"
            title={isExpanded ? 'Recolher Menu' : 'Expandir Menu'}
          >
            {isExpanded ? (
              <>
                <ChevronUp className="w-3.5 h-3.5 text-[#f27d26]" />
                <span className="hidden sm:inline">Recolher</span>
              </>
            ) : (
              <>
                <ChevronDown className="w-3.5 h-3.5 text-[#f27d26]" />
                <span className="hidden sm:inline">Ver Todos ({filteredLinks.length})</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Category Pills Bar (Always Visible & Clickable) */}
      <div className="pt-3.5 pb-2 overflow-x-auto scrollbar-none flex items-center gap-1.5 sm:gap-2">
        {CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all shrink-0 ${
                isActive
                  ? 'bg-[#f27d26] text-black shadow-sm font-bold scale-[1.02]'
                  : 'bg-[#18181b] text-[#a1a1aa] hover:text-white hover:bg-[#202024] border border-[#27272a]'
              }`}
            >
              {cat.icon}
              <span>{cat.label}</span>
              <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                isActive ? 'bg-black/20 text-black font-extrabold' : 'bg-[#27272a] text-[#71717a]'
              }`}>
                {cat.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Collapsible Grid of Interactive Link Cards */}
      {isExpanded && (
        <div className="mt-3.5 pt-3 border-t border-[#27272a]/60">
          {filteredLinks.length === 0 ? (
            <div className="py-8 text-center bg-[#18181b]/50 rounded-xl border border-dashed border-[#27272a] space-y-2">
              <Search className="w-6 h-6 text-[#71717a] mx-auto" />
              <p className="text-xs text-[#a1a1aa]">Nenhum link ou ferramenta encontrada para "{searchQuery}".</p>
              <button
                onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
                className="text-xs text-[#f27d26] hover:underline font-semibold"
              >
                Limpar filtros e exibir todos
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
              {filteredLinks.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleLinkClick(item)}
                  className="group/link text-left p-3 rounded-xl bg-[#18181b] hover:bg-[#202024] border border-[#27272a] hover:border-[#f27d26] transition-all flex flex-col justify-between space-y-2.5 shadow-sm hover:shadow-md hover:shadow-[#f27d26]/5 active:scale-[0.99] relative overflow-hidden"
                >
                  {/* Subtle hover accent bar */}
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#f27d26] opacity-0 group-hover/link:opacity-100 transition-opacity" />

                  <div>
                    {/* Top Row: Icon + Badge */}
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <div className="p-1.5 rounded-lg bg-[#121215] border border-[#27272a] text-[#f27d26] group-hover/link:text-white group-hover/link:bg-[#f27d26] transition-colors shrink-0">
                        {item.icon}
                      </div>

                      {item.badge && (
                        <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md border ${
                          item.badgeColor || 'bg-[#27272a] text-[#f27d26] border-[#3f3f46]'
                        }`}>
                          {item.badge}
                        </span>
                      )}
                    </div>

                    {/* Title */}
                    <h3 className="text-xs font-bold text-white group-hover/link:text-[#f27d26] transition-colors leading-tight">
                      {item.title}
                    </h3>

                    {/* Description */}
                    <p className="text-[11px] text-[#a1a1aa] mt-1 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Bottom Row: Category Label + Arrow Action */}
                  <div className="flex items-center justify-between pt-2 border-t border-[#27272a]/60 text-[10px] text-[#71717a]">
                    <span className="font-mono uppercase tracking-wider">{item.categoryLabel}</span>
                    <span className="flex items-center gap-1 text-[#f27d26] font-semibold group-hover/link:translate-x-0.5 transition-transform">
                      Acessar <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Quick Shortcuts Footer bar */}
          <div className="mt-4 pt-3 border-t border-[#27272a] flex flex-wrap items-center justify-between gap-2.5 text-xs text-[#a1a1aa]">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[11px] font-mono">
                {filteredLinks.length} Links Rápidos & Módulos Disponíveis
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {openProtoboardModal && (
                <button
                  onClick={openProtoboardModal}
                  className="flex items-center gap-1 px-2.5 py-1 rounded bg-[#18181b] hover:bg-[#202024] border border-[#27272a] hover:border-[#f27d26] text-[#f27d26] text-[11px] font-semibold transition-colors"
                >
                  <Grid className="w-3 h-3" />
                  <span>Abrir Protoboard 830P</span>
                </button>
              )}
              {onNavigateTab && (
                <button
                  onClick={() => onNavigateTab('favorites')}
                  className="flex items-center gap-1 px-2.5 py-1 rounded bg-[#18181b] hover:bg-[#202024] border border-[#27272a] hover:border-rose-500/60 text-rose-400 text-[11px] font-semibold transition-colors"
                >
                  <Heart className="w-3 h-3 fill-rose-500 text-rose-500" />
                  <span>Ver Lista de Compras</span>
                </button>
              )}
              <button
                onClick={() => openMentorWithContext('Quais os módulos recomendados para iniciar?')}
                className="flex items-center gap-1 px-2.5 py-1 rounded bg-[#f27d26] hover:bg-[#ff8c3a] text-black text-[11px] font-bold transition-colors"
              >
                <Bot className="w-3 h-3" />
                <span>Ajuda com Mentor IA</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
