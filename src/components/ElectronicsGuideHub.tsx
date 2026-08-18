import React, { useState } from 'react';
import { 
  BOARDS_ANATOMY_LIST, 
  ELECTRONICS_ENCYCLOPEDIA, 
  BOARD_TROUBLESHOOTING_GUIDE,
  BoardAnatomy,
  BoardComponentLocation,
  ElectronicsEncyclopediaCategory
} from '../data/electronicsAnatomyData';
import { 
  Cpu, 
  Zap, 
  Clock, 
  Wifi, 
  Layers, 
  Search, 
  SlidersHorizontal, 
  HelpCircle, 
  Flame, 
  ShieldAlert, 
  Wrench, 
  CheckCircle2, 
  AlertTriangle, 
  BookOpen, 
  Activity, 
  Sparkles, 
  Calculator, 
  ArrowRight,
  Maximize2,
  Info,
  Thermometer,
  Radio,
  Share2,
  Copy,
  ChevronRight,
  Compass,
  Grid
} from 'lucide-react';

interface ElectronicsGuideHubProps {
  openMentorWithContext: (context: string) => void;
  openProtoboardModal?: (presetId?: string) => void;
  searchQuery?: string;
}

export const ElectronicsGuideHub: React.FC<ElectronicsGuideHubProps> = ({
  openMentorWithContext,
  openProtoboardModal,
  searchQuery = '',
}) => {
  const [activeSection, setActiveSection] = useState<'anatomy' | 'encyclopedia' | 'calculator' | 'repair'>('anatomy');
  const [selectedBoardId, setSelectedBoardId] = useState<string>('arduino-uno-r3');
  const [selectedComponentId, setSelectedComponentId] = useState<string>('atmega328p');
  
  // Encyclopedia state
  const [selectedCategory, setSelectedCategory] = useState<string>('power-management');
  const [selectedArticleId, setSelectedArticleId] = useState<string>('linear-ldo');
  const [localSearch, setLocalSearch] = useState<string>('');

  // Interactive Lab / Calculators state
  // 1. LDO Thermal Calculator
  const [ldoVin, setLdoVin] = useState<number>(12);
  const [ldoVout, setLdoVout] = useState<number>(5);
  const [ldoCurrentMa, setLdoCurrentMa] = useState<number>(350);
  const [ldoRtheta, setLdoRtheta] = useState<number>(90); // SOT-223 typical 90 C/W
  const [ambientTemp, setAmbientTemp] = useState<number>(25);

  // 2. LED Resistor Calculator
  const [ledVcc, setLedVcc] = useState<number>(5.0);
  const [ledVf, setLedVf] = useState<number>(2.0); // Red LED ~ 2.0V, Blue/White ~ 3.2V
  const [ledCurrentMa, setLedCurrentMa] = useState<number>(15);

  // 3. Crystal Load Capacitance
  const [crystalTargetCl, setCrystalTargetCl] = useState<number>(18);
  const [pcbStrayCap, setPcbStrayCap] = useState<number>(4);

  // Active board object
  const currentBoard = BOARDS_ANATOMY_LIST.find(b => b.id === selectedBoardId) || BOARDS_ANATOMY_LIST[0];
  const currentComponent = currentBoard.components.find(c => c.id === selectedComponentId) || currentBoard.components[0];

  // Active encyclopedia category and article
  const currentCategory = ELECTRONICS_ENCYCLOPEDIA.find(cat => cat.id === selectedCategory) || ELECTRONICS_ENCYCLOPEDIA[0];
  const currentArticle = currentCategory.articles.find(art => art.id === selectedArticleId) || currentCategory.articles[0];

  // Calculations
  const ldoPowerDissipatedW = Math.max(0, ((ldoVin - ldoVout) * (ldoCurrentMa / 1000)));
  const ldoTempRise = ldoPowerDissipatedW * ldoRtheta;
  const ldoFinalTemp = ambientTemp + ldoTempRise;
  const isLdoOverheating = ldoFinalTemp > 85;
  const isLdoCritical = ldoFinalTemp > 125;

  const ledResistorOhms = Math.max(0, (ledVcc - ledVf) / (ledCurrentMa / 1000));
  const ledPowerResistorMw = (ledCurrentMa / 1000) * (ledCurrentMa / 1000) * ledResistorOhms * 1000;

  const calculatedC1C2 = Math.max(0, 2 * (crystalTargetCl - pcbStrayCap));

  // Category Icon helper
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Zap': return <Zap className="w-4 h-4 text-amber-400" />;
      case 'Cpu': return <Cpu className="w-4 h-4 text-cyan-400" />;
      case 'Clock': return <Clock className="w-4 h-4 text-emerald-400" />;
      case 'Cable': return <Layers className="w-4 h-4 text-purple-400" />;
      case 'Wifi': return <Wifi className="w-4 h-4 text-sky-400" />;
      case 'Layers': return <Layers className="w-4 h-4 text-green-400" />;
      default: return <BookOpen className="w-4 h-4 text-[#f27d26]" />;
    }
  };

  const getComponentBadgeColor = (category: BoardComponentLocation['category']) => {
    switch (category) {
      case 'mcu': return 'bg-cyan-950/60 text-cyan-400 border-cyan-500/40';
      case 'power': return 'bg-amber-950/60 text-amber-400 border-amber-500/40';
      case 'clock': return 'bg-emerald-950/60 text-emerald-400 border-emerald-500/40';
      case 'usb': return 'bg-purple-950/60 text-purple-400 border-purple-500/40';
      case 'rf': return 'bg-sky-950/60 text-sky-400 border-sky-500/40';
      case 'memory': return 'bg-blue-950/60 text-blue-400 border-blue-500/40';
      case 'protection': return 'bg-rose-950/60 text-rose-400 border-rose-500/40';
      default: return 'bg-zinc-800 text-zinc-300 border-zinc-600';
    }
  };

  return (
    <div className="space-y-6 sm:space-y-8 animate-fadeIn text-[#e0e0e0]">
      
      {/* Top Hero Banner */}
      <div className="rounded-xl bg-[#121215] border border-[#27272a] p-5 sm:p-7 transition-all flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="max-w-4xl space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#18181b] border border-[#27272a] text-[#f27d26] text-[11px] font-semibold uppercase tracking-wider">
              <Layers className="w-3.5 h-3.5" />
              <span>Engenharia Eletrônica & Silício</span>
            </span>
            <span className="px-2.5 py-1 rounded-md bg-[#18181b] border border-[#27272a] text-[#71717a] text-[11px] font-mono">
              Arduino • ESP32 • RP2040 • STM32
            </span>
          </div>

          <h1 className="text-xl sm:text-3xl font-semibold text-white tracking-tight">
            Anatomia de Placas & <span className="font-bold text-[#f27d26]">Guia de Componentes</span>
          </h1>

          <p className="text-xs sm:text-sm text-[#a1a1aa] leading-relaxed max-w-3xl">
            Compreenda os componentes que formam seus circuitos: reguladores LDO, cristais piezoelétricos, conversores USB-Serial, fusíveis PTC, antenas e circuitos de alimentação.
          </p>

          {/* Quick Stats Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 text-xs">
            <div className="p-2.5 rounded-lg bg-[#09090b] border border-[#27272a]">
              <span className="text-[9px] uppercase text-[#71717a] font-medium tracking-wider block">4 Placas Mapeadas</span>
              <span className="text-xs font-semibold text-white font-mono">Arduino, ESP32, Pico, STM32</span>
            </div>
            <div className="p-2.5 rounded-lg bg-[#09090b] border border-[#27272a]">
              <span className="text-[9px] uppercase text-[#71717a] font-medium tracking-wider block">Enciclopédia de Silício</span>
              <span className="text-xs font-semibold text-amber-400 font-mono">14+ Artigos Técnicos</span>
            </div>
            <div className="p-2.5 rounded-lg bg-[#09090b] border border-[#27272a]">
              <span className="text-[9px] uppercase text-[#71717a] font-medium tracking-wider block">Fórmulas de Bancada</span>
              <span className="text-xs font-semibold text-emerald-400 font-mono">Cálculo LDO & Cristais</span>
            </div>
            <div className="p-2.5 rounded-lg bg-[#09090b] border border-[#27272a]">
              <span className="text-[9px] uppercase text-[#71717a] font-medium tracking-wider block">Bancada de Reparo</span>
              <span className="text-xs font-semibold text-rose-400 font-mono">Diagnóstico de Falhas</span>
            </div>
          </div>
        </div>

        {openProtoboardModal && (
          <div className="shrink-0 w-full lg:w-auto p-4 rounded-xl bg-[#18181b] border border-[#f27d26]/40 flex flex-col items-start gap-2 shadow-lg">
            <div className="flex items-center gap-2">
              <Grid className="w-5 h-5 text-[#f27d26]" />
              <span className="text-xs font-bold uppercase tracking-wider text-white">Bancada Protoboard 830P</span>
            </div>
            <p className="text-[11px] text-[#a1a1aa] max-w-xs leading-snug">
              Abra a bancada interativa de montagem em tela expandida com simulação de fiação colorida e pinagem.
            </p>
            <button
              id="open-protoboard-guide-btn"
              onClick={() => openProtoboardModal()}
              className="w-full mt-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#f27d26] hover:bg-[#ff8c3a] text-black font-extrabold text-xs uppercase tracking-wider transition-all shadow-md"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Abrir em Tela Maior</span>
            </button>
          </div>
        )}
      </div>

      {/* Main Hub Navigation Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none border-b border-[#27272a] pb-2">
        {[
          { id: 'anatomy', label: 'Raio-X & Anatomia', icon: <Compass className="w-3.5 h-3.5" /> },
          { id: 'encyclopedia', label: 'Enciclopédia de Componentes', icon: <BookOpen className="w-3.5 h-3.5" /> },
          { id: 'calculator', label: 'Fórmulas & Calculadoras', icon: <Calculator className="w-3.5 h-3.5" /> },
          { id: 'repair', label: 'Diagnóstico & Reparo', icon: <Wrench className="w-3.5 h-3.5" /> },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveSection(tab.id as any)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium uppercase tracking-wider transition-all whitespace-nowrap shrink-0 ${
              activeSection === tab.id
                ? 'bg-[#18181b] text-[#f27d26] border border-[#f27d26]/60 font-semibold'
                : 'bg-[#121215] text-[#a1a1aa] hover:text-white hover:bg-[#18181b] border border-[#27272a]'
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* SECTION 1: INTERACTIVE BOARD ANATOMY X-RAY */}
      {activeSection === 'anatomy' && (
        <div className="space-y-6 animate-fadeIn">
          
          {/* Board Selector Pills */}
          <div className="flex items-center justify-between flex-wrap gap-3 p-4 rounded-xl bg-[#111111] border border-[#222222]">
            <div className="flex items-center gap-2 overflow-x-auto scrollbar-none max-w-full">
              <span className="text-xs text-[#888888] font-bold uppercase tracking-wider mr-1 hidden sm:inline">
                Selecione a Placa:
              </span>
              {BOARDS_ANATOMY_LIST.map((b) => (
                <button
                  key={b.id}
                  onClick={() => {
                    setSelectedBoardId(b.id);
                    setSelectedComponentId(b.components[0].id);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap flex items-center gap-2 ${
                    selectedBoardId === b.id
                      ? 'bg-[#f27d26] text-black font-extrabold shadow-md'
                      : 'bg-[#181818] text-[#999999] hover:text-white hover:bg-[#202020] border border-[#2a2a2a]'
                  }`}
                >
                  <span 
                    className="w-2.5 h-2.5 rounded-full" 
                    style={{ backgroundColor: b.diagramColor }} 
                  />
                  <span>{b.title}</span>
                </button>
              ))}
            </div>

            <button
              onClick={() => openMentorWithContext(`Gostaria de tirar dúvidas sobre o circuito eletrônico da placa ${currentBoard.title} e seus componentes SMD.`)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1a1410] border border-[#f27d26]/40 text-[#f27d26] hover:bg-[#f27d26] hover:text-black transition-all text-xs font-bold uppercase tracking-wider shrink-0"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Perguntar ao Mentor IA</span>
            </button>
          </div>

          {/* Board Overview & Specs Header */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2 p-5 rounded-2xl bg-[#111111] border border-[#222222] space-y-3">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div>
                  <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    <span 
                      className="w-3 h-3 rounded-full inline-block"
                      style={{ backgroundColor: currentBoard.diagramColor }}
                    />
                    {currentBoard.title}
                  </h2>
                  <p className="text-xs text-[#888888] mt-0.5">{currentBoard.subtitle}</p>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-[#181818] border border-[#333333] text-[11px] font-mono text-emerald-400 font-bold">
                  {currentBoard.operatingVoltage}
                </span>
              </div>

              <p className="text-xs text-[#b0b0b0] leading-relaxed">
                {currentBoard.summary}
              </p>

              {/* Power Distribution Subsystem Box */}
              <div className="mt-3 p-3.5 rounded-xl bg-[#0c0c0c] border border-[#222222] grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-[10px] text-[#666666] uppercase font-bold block">Fonte & Proteção</span>
                  <span className="text-[#cccccc] text-[11px] font-mono">{currentBoard.powerDistribution.source}</span>
                  <p className="text-[10px] text-[#888888] mt-0.5">{currentBoard.powerDistribution.protection}</p>
                </div>
                <div>
                  <span className="text-[10px] text-[#666666] uppercase font-bold block">Regulação & Filtragem</span>
                  <span className="text-amber-400 text-[11px] font-mono">{currentBoard.powerDistribution.regulation}</span>
                  <p className="text-[10px] text-[#888888] mt-0.5">{currentBoard.powerDistribution.filtering}</p>
                </div>
              </div>
            </div>

            {/* Quick Specs Card */}
            <div className="p-5 rounded-2xl bg-[#111111] border border-[#222222] space-y-2.5 text-xs">
              <span className="text-[10px] uppercase font-extrabold tracking-widest text-[#f27d26] block">
                Ficha Técnica do PCB
              </span>

              <div className="space-y-1.5 font-mono">
                <div className="flex justify-between border-b border-[#1c1c1c] pb-1">
                  <span className="text-[#777777]">Microcontrolador:</span>
                  <span className="text-white font-bold text-right text-[11px]">{currentBoard.mcuModel}</span>
                </div>
                <div className="flex justify-between border-b border-[#1c1c1c] pb-1">
                  <span className="text-[#777777]">Arquitetura:</span>
                  <span className="text-[#cccccc] text-right text-[11px]">{currentBoard.coreArch}</span>
                </div>
                <div className="flex justify-between border-b border-[#1c1c1c] pb-1">
                  <span className="text-[#777777]">Topologia PCB:</span>
                  <span className="text-[#cccccc] text-right text-[10px]">{currentBoard.pcbType}</span>
                </div>
                <div className="flex justify-between border-b border-[#1c1c1c] pb-1">
                  <span className="text-[#777777]">Entrada Recomendada:</span>
                  <span className="text-amber-400 text-right text-[10px]">{currentBoard.recommendedInput}</span>
                </div>
                <div className="flex justify-between pt-0.5">
                  <span className="text-[#777777]">Consumo em Repouso:</span>
                  <span className="text-emerald-400 text-right text-[10px]">{currentBoard.quiescentCurrent}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Visual Anatomy X-Ray Area */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left: Component Hotspot List */}
            <div className="lg:col-span-5 space-y-2 max-h-[620px] overflow-y-auto pr-1 scrollbar-thin">
              <div className="flex items-center justify-between pb-2 border-b border-[#222222]">
                <span className="text-xs font-bold uppercase tracking-wider text-[#888888]">
                  Componentes da Placa ({currentBoard.components.length})
                </span>
                <span className="text-[10px] text-[#666666] font-mono">Clique para inspecionar</span>
              </div>

              {currentBoard.components.map((comp) => {
                const isSelected = comp.id === selectedComponentId;
                return (
                  <div
                    key={comp.id}
                    onClick={() => setSelectedComponentId(comp.id)}
                    className={`p-3 rounded-xl border transition-all cursor-pointer select-none text-xs space-y-1.5 ${
                      isSelected
                        ? 'bg-[#1c140d] border-[#f27d26] shadow-lg shadow-[#f27d26]/10'
                        : 'bg-[#111111] hover:bg-[#161616] border-[#222222] text-[#aaaaaa]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-extrabold uppercase tracking-wider border ${getComponentBadgeColor(comp.category)}`}>
                        {comp.category}
                      </span>
                      <span className="text-[10px] font-mono text-[#777777]">{comp.partNumber}</span>
                    </div>

                    <h4 className={`font-bold ${isSelected ? 'text-white' : 'text-[#d0d0d0]'}`}>
                      {comp.name}
                    </h4>

                    <p className="text-[11px] text-[#888888] line-clamp-2 leading-relaxed">
                      {comp.role}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Right: Detailed Component Deep Dive Card */}
            <div className="lg:col-span-7 p-6 rounded-2xl bg-gradient-to-b from-[#141414] to-[#0c0c0c] border border-[#262626] shadow-xl space-y-5">
              
              {/* Header of selected component */}
              <div className="flex items-start justify-between gap-4 border-b border-[#222222] pb-4">
                <div>
                  <div className="flex items-center gap-2 flex-wrap mb-1.5">
                    <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-widest border ${getComponentBadgeColor(currentComponent.category)}`}>
                      {currentComponent.category}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-md bg-[#1e1e1e] text-emerald-400 font-mono text-[10px] font-bold border border-[#333333]">
                      {currentComponent.voltage}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-extrabold text-white">
                    {currentComponent.name}
                  </h3>
                  <span className="text-xs font-mono text-[#f27d26] font-bold">
                    Código do Componente: {currentComponent.partNumber}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-[#1c1c1c] border border-[#2a2a2a] text-[#f27d26] shrink-0">
                  <Activity className="w-6 h-6" />
                </div>
              </div>

              {/* Role & Specs */}
              <div className="space-y-3 text-xs">
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#777777] block mb-1">
                    Função no Circuito Integrado:
                  </span>
                  <p className="text-[#e0e0e0] leading-relaxed bg-[#111111] p-3 rounded-xl border border-[#222222]">
                    {currentComponent.role}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-[#111111] border border-[#222222]">
                    <span className="text-[10px] uppercase font-bold text-[#777777] block mb-1">
                      Especificações Chave:
                    </span>
                    <p className="text-cyan-400 font-mono text-[11px] leading-relaxed">
                      {currentComponent.specs}
                    </p>
                  </div>

                  <div className="p-3 rounded-xl bg-[#111111] border border-[#222222]">
                    <span className="text-[10px] uppercase font-bold text-[#777777] block mb-1">
                      Por que é Vital na Placa:
                    </span>
                    <p className="text-[#cccccc] text-[11px] leading-relaxed">
                      {currentComponent.whyItMatters}
                    </p>
                  </div>
                </div>

                <div>
                  <span className="text-[10px] uppercase font-bold text-[#777777] block mb-1">
                    Topologia Esquemática & Conexões:
                  </span>
                  <p className="text-[#a0a0a0] leading-relaxed bg-[#0e0e0e] p-3 rounded-xl border border-[#1f1f1f] font-mono text-[11px]">
                    {currentComponent.schematicDetail}
                  </p>
                </div>

                {/* Common Failure & Fix Tip Box */}
                <div className="p-4 rounded-xl bg-gradient-to-r from-rose-950/30 to-amber-950/20 border border-rose-500/30 space-y-2">
                  <div className="flex items-center gap-2 text-rose-400 font-bold text-xs uppercase tracking-wider">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>Falha Típica & Como Não Queimar:</span>
                  </div>
                  <p className="text-[#e0b0b0] text-[11px] leading-relaxed">
                    {currentComponent.commonFailure}
                  </p>
                  <div className="pt-2 border-t border-rose-500/20 text-emerald-400 text-[11px] flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span><strong>Dica Maker de Reparo/Proteção:</strong> {currentComponent.fixTip}</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => openMentorWithContext(`Como funciona em detalhes o componente ${currentComponent.name} (${currentComponent.partNumber}) e como calcular seus parâmetros no circuito?`)}
                  className="flex items-center gap-2 bg-[#f27d26] hover:bg-[#ff8c3a] text-black font-extrabold px-4 py-2.5 rounded-xl text-xs uppercase tracking-wider transition-all shadow-md"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Explorar Funcionamento com IA</span>
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* SECTION 2: ENCYCLOPEDIA OF ON-BOARD ELECTRONICS */}
      {activeSection === 'encyclopedia' && (
        <div className="space-y-6 animate-fadeIn">
          
          {/* Category Selector Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {ELECTRONICS_ENCYCLOPEDIA.map((cat) => {
              const isSelected = cat.id === selectedCategory;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    setSelectedArticleId(cat.articles[0].id);
                  }}
                  className={`p-3 rounded-xl border text-left transition-all space-y-1 ${
                    isSelected
                      ? 'bg-[#1c140d] border-[#f27d26] text-white shadow-lg shadow-[#f27d26]/10'
                      : 'bg-[#111111] hover:bg-[#161616] border-[#222222] text-[#888888]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    {getCategoryIcon(cat.iconName)}
                    {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-[#f27d26]" />}
                  </div>
                  <h4 className="text-xs font-bold line-clamp-1">{cat.title}</h4>
                </button>
              );
            })}
          </div>

          {/* Sub-articles layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Articles in Category List */}
            <div className="lg:col-span-4 space-y-2">
              <div className="p-3.5 rounded-xl bg-[#111111] border border-[#222222] mb-3">
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                  {currentCategory.title}
                </h3>
                <p className="text-[11px] text-[#888888] mt-1 leading-relaxed">
                  {currentCategory.shortDesc}
                </p>
              </div>

              {currentCategory.articles.map((art) => {
                const isSelected = art.id === selectedArticleId;
                return (
                  <button
                    key={art.id}
                    onClick={() => setSelectedArticleId(art.id)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all space-y-1 block ${
                      isSelected
                        ? 'bg-[#1f150e] border-[#f27d26] text-white shadow-md'
                        : 'bg-[#111111] hover:bg-[#161616] border-[#222222] text-[#999999]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-xs font-bold">{art.title}</h4>
                      <ChevronRight className={`w-3.5 h-3.5 shrink-0 ${isSelected ? 'text-[#f27d26]' : 'text-[#555555]'}`} />
                    </div>
                    <p className="text-[10px] text-[#777777] line-clamp-1">{art.subtitle}</p>
                  </button>
                );
              })}
            </div>

            {/* Article Content Viewer */}
            <div className="lg:col-span-8 p-6 rounded-2xl bg-[#111111] border border-[#222222] space-y-6 shadow-xl text-xs">
              
              {/* Article Header */}
              <div className="border-b border-[#222222] pb-4 space-y-1.5">
                <span className="text-[10px] uppercase font-mono font-bold text-[#f27d26] tracking-wider">
                  Artigo Técnico Especializado
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                  {currentArticle.title}
                </h2>
                <p className="text-xs text-[#888888] font-medium">
                  {currentArticle.subtitle}
                </p>
              </div>

              {/* Theory Content */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#f27d26] flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Teoria & Princípio Físico de Funcionamento:</span>
                </h3>
                <div className="text-[#cccccc] text-xs leading-relaxed space-y-3 bg-[#0c0c0c] p-4 rounded-xl border border-[#1f1f1f] whitespace-pre-line font-sans">
                  {currentArticle.theory}
                </div>
              </div>

              {/* ASCII Diagram if available */}
              {currentArticle.circuitDiagramAscii && (
                <div className="space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5" />
                    <span>Diagrama Esquemático de Conexão:</span>
                  </h3>
                  <pre className="p-4 rounded-xl bg-[#080808] border border-[#222222] text-cyan-300 font-mono text-[11px] overflow-x-auto leading-tight">
                    {currentArticle.circuitDiagramAscii}
                  </pre>
                </div>
              )}

              {/* Key Parameters Table */}
              <div className="space-y-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5" />
                  <span>Parâmetros Críticos de Engenharia:</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {Object.entries(currentArticle.keyParameters).map(([key, val]) => (
                    <div key={key} className="p-3 rounded-xl bg-[#141414] border border-[#262626] space-y-1">
                      <span className="text-[10px] font-bold text-white font-mono block">{key}:</span>
                      <span className="text-[11px] text-[#888888] font-mono leading-tight block">{val}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Real World Examples & Pro Tips */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#141414] border border-[#262626] space-y-2">
                  <h4 className="text-[11px] font-bold uppercase text-white flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Exemplos em Placas Reais:</span>
                  </h4>
                  <ul className="space-y-1 text-[11px] text-[#888888]">
                    {currentArticle.realWorldExamples.map((ex, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-[#f27d26]">•</span>
                        <span>{ex}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-gradient-to-br from-emerald-950/30 to-teal-950/20 border border-emerald-500/30 space-y-2">
                  <h4 className="text-[11px] font-bold uppercase text-emerald-400 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Dicas de Bancada (Pro Tips):</span>
                  </h4>
                  <ul className="space-y-1.5 text-[11px] text-[#b0d8c0]">
                    {currentArticle.proTips.map((tip, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-emerald-400">✓</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Asking AI Mentor */}
              <div className="pt-2 flex justify-between items-center border-t border-[#222222]">
                <span className="text-[10px] text-[#666666]">Dúvidas teóricas ou dimensionamento?</span>
                <button
                  onClick={() => openMentorWithContext(`Gostaria de aprofundar os cálculos e funcionamento do componente "${currentArticle.title}". Pode me explicar com fórmulas e exemplos de circuito?`)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#181818] border border-[#333333] hover:border-[#f27d26] text-white hover:text-[#f27d26] transition-all text-xs font-bold uppercase tracking-wider"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#f27d26]" />
                  <span>Aprofundar com Mentor IA</span>
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* SECTION 3: INTERACTIVE BENCH FORMULA LAB */}
      {activeSection === 'calculator' && (
        <div className="space-y-6 animate-fadeIn text-xs">
          
          <div className="p-4 rounded-xl bg-[#111111] border border-[#222222]">
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <Calculator className="w-5 h-5 text-[#f27d26]" />
              Laboratório Interativo de Fórmulas para Placas & Componentes
            </h2>
            <p className="text-xs text-[#888888] mt-1">
              Simule parâmetros reais de aquecimento térmico de reguladores LDO, cálculo de capacitores de cristais de quartzo e dimensionamento de resistores de LED.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* CALCULATOR 1: LDO THERMAL DISSIPATION */}
            <div className="p-5 rounded-2xl bg-[#111111] border border-[#222222] space-y-4 shadow-xl">
              <div className="flex items-center justify-between border-b border-[#222222] pb-3">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/30">
                    <Thermometer className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-sm">Dissipação Térmica de LDO</h3>
                    <span className="text-[10px] text-[#777777] font-mono">P = (Vin - Vout) × I</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3 font-mono">
                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-[#888888]">Tensão de Entrada (Vin):</span>
                    <span className="text-amber-400 font-bold">{ldoVin.toFixed(1)} V</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="18"
                    step="0.5"
                    value={ldoVin}
                    onChange={(e) => setLdoVin(parseFloat(e.target.value))}
                    className="w-full accent-[#f27d26]"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-[#888888]">Tensão de Saída (Vout):</span>
                    <span className="text-cyan-400 font-bold">{ldoVout.toFixed(1)} V</span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setLdoVout(3.3)}
                      className={`flex-1 py-1 rounded text-xs ${ldoVout === 3.3 ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40' : 'bg-[#1c1c1c] text-[#777777]'}`}
                    >
                      3.3V (ESP32)
                    </button>
                    <button
                      onClick={() => setLdoVout(5.0)}
                      className={`flex-1 py-1 rounded text-xs ${ldoVout === 5.0 ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40' : 'bg-[#1c1c1c] text-[#777777]'}`}
                    >
                      5.0V (Uno)
                    </button>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-[#888888]">Corrente de Carga:</span>
                    <span className="text-white font-bold">{ldoCurrentMa} mA</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="800"
                    step="10"
                    value={ldoCurrentMa}
                    onChange={(e) => setLdoCurrentMa(parseInt(e.target.value))}
                    className="w-full accent-[#f27d26]"
                  />
                </div>
              </div>

              {/* Calculation Output Box */}
              <div className={`p-4 rounded-xl border space-y-2 ${
                isLdoCritical 
                  ? 'bg-rose-950/40 border-rose-500/50 text-rose-300' 
                  : isLdoOverheating 
                  ? 'bg-amber-950/40 border-amber-500/50 text-amber-300' 
                  : 'bg-[#161616] border-[#2c2c2c] text-[#cccccc]'
              }`}>
                <div className="flex justify-between">
                  <span className="text-[10px] uppercase font-bold">Potência em Calor:</span>
                  <span className="font-mono font-bold text-white">{ldoPowerDissipatedW.toFixed(2)} W</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[10px] uppercase font-bold">Temperatura Estimada:</span>
                  <span className="font-mono font-bold text-sm">~{ldoFinalTemp.toFixed(0)} °C</span>
                </div>

                <div className="pt-2 border-t border-white/10 text-[10px] font-sans">
                  {isLdoCritical ? (
                    <span className="text-rose-400 font-bold flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3" /> PERIGO: Queima iminente por superaquecimento (acima de 125°C)!
                    </span>
                  ) : isLdoOverheating ? (
                    <span className="text-amber-400 font-bold flex items-center gap-1">
                      <Flame className="w-3 h-3" /> ATENÇÃO: Muito quente ao toque (acima de 85°C). Rebaixe Vin.
                    </span>
                  ) : (
                    <span className="text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Temperatura segura de operação.
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* CALCULATOR 2: LED BALLAST RESISTOR */}
            <div className="p-5 rounded-2xl bg-[#111111] border border-[#222222] space-y-4 shadow-xl">
              <div className="flex items-center justify-between border-b border-[#222222] pb-3">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                    <Zap className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-sm">Resistor de LED da Placa</h3>
                    <span className="text-[10px] text-[#777777] font-mono">R = (Vcc - Vf) ÷ If</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3 font-mono">
                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-[#888888]">Tensão de Alimentação (Vcc):</span>
                    <span className="text-cyan-400 font-bold">{ledVcc.toFixed(1)} V</span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setLedVcc(3.3)}
                      className={`flex-1 py-1 rounded text-xs ${ledVcc === 3.3 ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40' : 'bg-[#1c1c1c] text-[#777777]'}`}
                    >
                      3.3V (ESP32/Pico)
                    </button>
                    <button
                      onClick={() => setLedVcc(5.0)}
                      className={`flex-1 py-1 rounded text-xs ${ledVcc === 5.0 ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40' : 'bg-[#1c1c1c] text-[#777777]'}`}
                    >
                      5.0V (Arduino Uno)
                    </button>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-[#888888]">Queda Direta do LED (Vf):</span>
                    <span className="text-amber-400 font-bold">{ledVf.toFixed(1)} V</span>
                  </div>
                  <div className="grid grid-cols-3 gap-1 text-[10px]">
                    <button
                      onClick={() => setLedVf(1.8)}
                      className={`py-1 rounded ${ledVf === 1.8 ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40' : 'bg-[#1c1c1c] text-[#777777]'}`}
                    >
                      Vermelho (1.8V)
                    </button>
                    <button
                      onClick={() => setLedVf(2.2)}
                      className={`py-1 rounded ${ledVf === 2.2 ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'bg-[#1c1c1c] text-[#777777]'}`}
                    >
                      Verde (2.2V)
                    </button>
                    <button
                      onClick={() => setLedVf(3.2)}
                      className={`py-1 rounded ${ledVf === 3.2 ? 'bg-blue-500/20 text-blue-400 border border-blue-500/40' : 'bg-[#1c1c1c] text-[#777777]'}`}
                    >
                      Azul/Branco (3.2V)
                    </button>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-[#888888]">Corrente Desejada (If):</span>
                    <span className="text-white font-bold">{ledCurrentMa} mA</span>
                  </div>
                  <input
                    type="range"
                    min="2"
                    max="25"
                    step="1"
                    value={ledCurrentMa}
                    onChange={(e) => setLedCurrentMa(parseInt(e.target.value))}
                    className="w-full accent-emerald-400"
                  />
                </div>
              </div>

              {/* Output */}
              <div className="p-4 rounded-xl bg-[#161616] border border-[#2c2c2c] space-y-2">
                <div className="flex justify-between">
                  <span className="text-[10px] uppercase font-bold text-[#888888]">Resistor Calculado:</span>
                  <span className="font-mono font-bold text-emerald-400 text-sm">{ledResistorOhms.toFixed(0)} Ω</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[10px] uppercase font-bold text-[#888888]">Valor Comercial Próximo:</span>
                  <span className="font-mono font-bold text-white">
                    {ledResistorOhms <= 220 ? '220 Ω' : ledResistorOhms <= 330 ? '330 Ω' : ledResistorOhms <= 470 ? '470 Ω' : '1 kΩ'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[10px] uppercase font-bold text-[#888888]">Potência no Resistor:</span>
                  <span className="font-mono text-cyan-400">{ledPowerResistorMw.toFixed(1)} mW (1/8W ou SMD 0805 OK)</span>
                </div>
              </div>
            </div>

            {/* CALCULATOR 3: CRYSTAL LOAD CAPACITANCE */}
            <div className="p-5 rounded-2xl bg-[#111111] border border-[#222222] space-y-4 shadow-xl">
              <div className="flex items-center justify-between border-b border-[#222222] pb-3">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-sm">Capacitores de Carga do Cristal</h3>
                    <span className="text-[10px] text-[#777777] font-mono">C1 = C2 = 2 × (CL - Cstray)</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3 font-mono">
                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-[#888888]">CL Exigida no Datasheet:</span>
                    <span className="text-cyan-400 font-bold">{crystalTargetCl} pF</span>
                  </div>
                  <input
                    type="range"
                    min="8"
                    max="22"
                    step="1"
                    value={crystalTargetCl}
                    onChange={(e) => setCrystalTargetCl(parseInt(e.target.value))}
                    className="w-full accent-cyan-400"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-[#888888]">Capacitância Parasita do PCB:</span>
                    <span className="text-amber-400 font-bold">{pcbStrayCap} pF</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="8"
                    step="1"
                    value={pcbStrayCap}
                    onChange={(e) => setPcbStrayCap(parseInt(e.target.value))}
                    className="w-full accent-amber-400"
                  />
                  <span className="text-[9px] text-[#666666] block mt-0.5">Típico em PCBs FR-4: 3pF a 5pF</span>
                </div>
              </div>

              {/* Output */}
              <div className="p-4 rounded-xl bg-[#161616] border border-[#2c2c2c] space-y-2">
                <div className="flex justify-between">
                  <span className="text-[10px] uppercase font-bold text-[#888888]">Valor de C1 e C2:</span>
                  <span className="font-mono font-bold text-cyan-400 text-sm">{calculatedC1C2} pF</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[10px] uppercase font-bold text-[#888888]">Valores Comerciais Cerâmicos:</span>
                  <span className="font-mono font-bold text-white">
                    {calculatedC1C2 <= 15 ? '15 pF / 18 pF' : calculatedC1C2 <= 22 ? '22 pF' : '27 pF / 33 pF'}
                  </span>
                </div>
                <p className="text-[10px] text-[#888888] pt-1 border-t border-[#222222]">
                  Use sempre capacitores cerâmicos com dielétrico <strong>C0G/NP0</strong> para garantir estabilidade térmica no oscilador.
                </p>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* SECTION 4: BOARD REPAIR & TROUBLESHOOTING BENCH */}
      {activeSection === 'repair' && (
        <div className="space-y-6 animate-fadeIn text-xs">
          
          <div className="p-4 rounded-xl bg-gradient-to-r from-[#1c120c] to-[#121212] border border-[#f27d26]/30">
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-rose-400" />
              Guia de Diagnóstico & Recuperação de Placas Queimadas
            </h2>
            <p className="text-xs text-[#888888] mt-1">
              Passo a passo com multímetro e ferro de solda para recuperar placas com curto-circuito, reguladores fumaçados e falhas de comunicação USB.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {BOARD_TROUBLESHOOTING_GUIDE.map((guide) => (
              <div key={guide.id} className="p-5 rounded-2xl bg-[#111111] border border-[#222222] space-y-3 shadow-xl">
                <div className="flex items-start justify-between gap-2 border-b border-[#222222] pb-3">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-lg bg-rose-500/10 text-rose-400 border border-rose-500/30">
                      <AlertTriangle className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-bold text-white">{guide.title}</h3>
                  </div>
                </div>

                <div className="space-y-2">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-rose-400 block">Sintoma Visual / Serial:</span>
                    <p className="text-[#cccccc] text-[11px] bg-[#0c0c0c] p-2.5 rounded-lg border border-[#1f1f1f] font-mono mt-0.5">
                      {guide.symptoms}
                    </p>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase font-bold text-[#888888] block">Causa Raiz de Hardware:</span>
                    <p className="text-[#a0a0a0] text-[11px] mt-0.5">
                      {guide.cause}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-[#222222]">
                    <span className="text-[10px] uppercase font-bold text-emerald-400 block mb-1.5">
                      Procedimento de Bancada & Reparo:
                    </span>
                    <ul className="space-y-1.5 text-[11px] text-[#b0b0b0]">
                      {guide.repairSteps.map((step, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="w-4 h-4 rounded-full bg-[#1c1c1c] text-[#f27d26] text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5 border border-[#333333]">
                            {idx + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

    </div>
  );
};
