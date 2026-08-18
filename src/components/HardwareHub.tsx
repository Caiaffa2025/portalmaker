import React, { useState } from 'react';
import { BOARDS_DATA } from '../data/hardwareData';
import { BoardSpec, TabType } from '../types';
import { LandingQuickNavDirectory } from './LandingQuickNavDirectory';
import { 
  Cpu, 
  Wifi, 
  Zap, 
  Check, 
  X, 
  Copy, 
  SlidersHorizontal, 
  Layers, 
  DollarSign, 
  Flame,
  ArrowRight,
  FolderGit2,
  Sparkles,
  AlertTriangle,
  Calculator,
  HelpCircle,
  ShoppingBag,
  ShoppingCart,
  Wrench,
  Grid,
  Compass,
  CheckCircle2,
  Heart,
  Plus
} from 'lucide-react';
import { NAV_GROUPS } from './Navbar';

interface HardwareHubProps {
  onSelectProjectForBoard?: (boardName: string) => void;
  openMentorWithContext: (context: string) => void;
  onOpenElectronicsGuide?: () => void;
  openProtoboardModal?: () => void;
  onNavigateTab?: (tab: TabType) => void;
  searchQuery: string;
  favoriteBoardIds?: string[];
  onToggleFavoriteBoard?: (boardId: string) => void;
  onAddBoardToShopping?: (board: BoardSpec) => void;
}

export const HardwareHub: React.FC<HardwareHubProps> = ({
  openMentorWithContext,
  onOpenElectronicsGuide,
  openProtoboardModal,
  onNavigateTab,
  searchQuery,
  favoriteBoardIds = [],
  onToggleFavoriteBoard,
  onAddBoardToShopping,
}) => {
  const [selectedFamily, setSelectedFamily] = useState<'all' | 'arduino' | 'esp' | 'pico' | 'stm32' | 'raspberry'>('all');
  const [activeBoard, setActiveBoard] = useState<BoardSpec>(BOARDS_DATA[0]);
  const [comparisonIds, setComparisonIds] = useState<string[]>(['arduino-uno-r3', 'esp32-wroom']);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const filteredBoards = BOARDS_DATA.filter((b) => {
    const matchesFamily = selectedFamily === 'all' || b.family === selectedFamily;
    const matchesSearch = searchQuery === '' || 
      b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.mcu.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFamily && matchesSearch;
  });

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const toggleCompareId = (id: string) => {
    if (comparisonIds.includes(id)) {
      if (comparisonIds.length > 1) {
        setComparisonIds(comparisonIds.filter((i) => i !== id));
      }
    } else {
      if (comparisonIds.length < 3) {
        setComparisonIds([...comparisonIds, id]);
      } else {
        setComparisonIds([comparisonIds[1], comparisonIds[2], id]);
      }
    }
  };

  const comparedBoards = BOARDS_DATA.filter((b) => comparisonIds.includes(b.id));

  return (
    <div className="space-y-8 animate-fadeIn w-full max-w-full overflow-hidden min-w-0">
      {/* Hero Intro */}
      <div className="rounded-xl bg-[#121215] border border-[#27272a] p-5 sm:p-7 transition-all">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#18181b] border border-[#27272a] text-[#f27d26] text-[11px] font-semibold uppercase tracking-wider mb-3">
            <Cpu className="w-3.5 h-3.5" />
            <span>Hardware & Microcontroladores</span>
          </div>
          <h1 className="text-xl sm:text-3xl font-semibold text-white tracking-tight">
            Placas & Microcontroladores: <span className="font-bold text-[#f27d26]">Guia de Prototipagem</span>
          </h1>
          <p className="mt-2 text-[#a1a1aa] text-xs sm:text-sm leading-relaxed">
            Domine a arquitetura, clock, consumo de energia e pinagem das principais placas. Compare diretamente especificações de <strong>Arduino</strong>, <strong>ESP32</strong>, <strong>RP2040</strong>, <strong>STM32</strong> e <strong>Raspberry Pi</strong>.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            {onOpenElectronicsGuide && (
              <button
                onClick={onOpenElectronicsGuide}
                className="flex items-center gap-2 bg-[#18181b] hover:bg-[#202024] text-[#f27d26] border border-[#f27d26]/40 px-3.5 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all"
                id="open-electronics-guide-btn"
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Anatomia dos Componentes & PCB</span>
              </button>
            )}
            <button
              onClick={() => setIsCompareOpen(!isCompareOpen)}
              className="flex items-center gap-2 bg-[#18181b] hover:bg-[#202024] text-[#f4f4f5] border border-[#27272a] hover:border-[#f27d26]/60 px-3.5 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all"
              id="toggle-comparator-btn"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#f27d26]" />
              <span>Comparador ({comparisonIds.length} placas)</span>
            </button>
            <button
              onClick={() => openMentorWithContext(activeBoard.name)}
              className="flex items-center gap-2 bg-[#f27d26] hover:bg-[#ff8c3a] text-black font-bold px-3.5 py-2 rounded-lg text-xs uppercase tracking-wider transition-all"
              id="ask-mentor-about-board"
            >
              <Flame className="w-3.5 h-3.5" />
              <span>Dúvida sobre {activeBoard.name}</span>
            </button>
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* DIRECTORY MEGA-MENU & LANDING PAGE INTERACTIVE QUICK NAV */}
      {/* ======================================================== */}
      <LandingQuickNavDirectory
        onNavigateTab={onNavigateTab}
        openMentorWithContext={openMentorWithContext}
        openProtoboardModal={openProtoboardModal}
        onOpenElectronicsGuide={onOpenElectronicsGuide}
        onOpenComparator={() => setIsCompareOpen(true)}
      />

      {/* Comparison Drawer / Section if open */}
      {isCompareOpen && (
        <div className="rounded-xl bg-[#121215] border border-[#27272a] p-4 sm:p-6 transition-all w-full max-w-full overflow-hidden">
          <div className="flex items-center justify-between pb-4 border-b border-[#27272a] gap-2">
            <div className="min-w-0">
              <h3 className="text-sm sm:text-base font-semibold text-white flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#f27d26] shrink-0" />
                <span className="uppercase tracking-wider text-xs text-[#f27d26] font-bold truncate">Matriz Comparativa de Hardware</span>
              </h3>
              <p className="text-xs text-[#71717a] mt-0.5">Selecione até 3 placas clicando no botão "+ Comparar" de cada card</p>
            </div>
            <button 
              onClick={() => setIsCompareOpen(false)}
              className="text-[#a1a1aa] hover:text-white p-1.5 rounded-lg bg-[#18181b] border border-[#27272a] text-xs shrink-0"
            >
              ✕
            </button>
          </div>

          <div className="mt-4 overflow-x-auto max-w-full scrollbar-thin">
            <table className="w-full text-left text-xs text-[#d4d4d8] border-collapse min-w-[550px]">
              <thead>
                <tr className="border-b border-[#27272a]">
                  <th className="p-3 text-[#71717a] font-semibold text-xs uppercase tracking-wider w-40">Especificação</th>
                  {comparedBoards.map((b) => (
                    <th key={b.id} className="p-3 font-semibold text-[#f27d26] min-w-[200px]">
                      <div className="flex items-center justify-between">
                        <span>{b.name}</span>
                        <span className="text-[10px] bg-[#18181b] border border-[#27272a] text-[#a1a1aa] px-2 py-0.5 rounded uppercase">
                          {b.difficulty}
                        </span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#27272a]">
                <tr>
                  <td className="p-3 font-medium text-[#71717a]">Microcontrolador / MCU</td>
                  {comparedBoards.map((b) => (
                    <td key={b.id} className="p-3 font-medium text-white">{b.mcu}</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-medium text-[#71717a]">Arquitetura</td>
                  {comparedBoards.map((b) => (
                    <td key={b.id} className="p-3">{b.architecture}</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-medium text-[#71717a]">Clock / Frequência</td>
                  {comparedBoards.map((b) => (
                    <td key={b.id} className="p-3 font-mono font-medium text-emerald-400">{b.clockSpeed}</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-medium text-[#71717a]">Memória SRAM</td>
                  {comparedBoards.map((b) => (
                    <td key={b.id} className="p-3 font-mono">{b.sram}</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-medium text-[#71717a]">Memória Flash</td>
                  {comparedBoards.map((b) => (
                    <td key={b.id} className="p-3 font-mono">{b.flashMemory}</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-medium text-[#71717a]">Tensão Lógica</td>
                  {comparedBoards.map((b) => (
                    <td key={b.id} className="p-3">
                      <span className={`px-2 py-0.5 rounded text-xs font-mono font-medium ${
                        b.operatingVoltage.includes('5V') ? 'bg-[#18181b] text-[#f27d26] border border-[#f27d26]/30' : 'bg-[#18181b] text-cyan-400 border border-cyan-500/30'
                      }`}>
                        {b.operatingVoltage}
                      </span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-medium text-[#71717a]">Conectividade</td>
                  {comparedBoards.map((b) => (
                    <td key={b.id} className="p-3">
                      {b.wireless.includes('Wi-Fi') ? (
                        <span className="text-emerald-400 flex items-center gap-1 font-medium">
                          <Wifi className="w-3.5 h-3.5" /> {b.wireless}
                        </span>
                      ) : (
                        <span className="text-[#71717a]">{b.wireless}</span>
                      )}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-medium text-[#71717a]">Pinos I/O</td>
                  {comparedBoards.map((b) => (
                    <td key={b.id} className="p-3">
                      {b.digitalPins} Digitais ({b.pwmPins} PWM) / {b.analogPins} Analógicos
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-medium text-[#71717a]">Preço Médio</td>
                  {comparedBoards.map((b) => (
                    <td key={b.id} className="p-3 font-semibold text-[#f27d26]">{b.priceRange}</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-medium text-[#71717a]">Melhor Aplicação</td>
                  {comparedBoards.map((b) => (
                    <td key={b.id} className="p-3 text-xs text-[#a1a1aa] leading-relaxed">{b.whenToChoose}</td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Filter Tabs */}
      <div className="flex items-center justify-between flex-wrap gap-2.5 pb-2 border-b border-[#27272a]">
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
          {[
            { id: 'all', label: 'Todas' },
            { id: 'arduino', label: 'Arduino' },
            { id: 'esp', label: 'ESP32 & ESP8266' },
            { id: 'pico', label: 'RP2040 Pico' },
            { id: 'stm32', label: 'STM32' },
            { id: 'raspberry', label: 'Raspberry Pi' },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setSelectedFamily(f.id as any)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
                selectedFamily === f.id
                  ? 'bg-[#18181b] text-[#f27d26] border border-[#f27d26]/60 font-semibold'
                  : 'bg-[#121215] text-[#a1a1aa] hover:text-[#f4f4f5] hover:bg-[#18181b] border border-[#27272a]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="text-xs text-[#71717a] font-mono">
          <strong className="text-[#f27d26]">{filteredBoards.length}</strong> placas encontradas
        </div>
      </div>

      {/* Board Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
        {filteredBoards.map((board) => {
          const isSelected = activeBoard.id === board.id;
          const isCompared = comparisonIds.includes(board.id);
          const isFav = favoriteBoardIds.includes(board.id);

          return (
            <div
              key={board.id}
              onClick={() => setActiveBoard(board)}
              className={`rounded-xl bg-[#121215] border transition-all cursor-pointer p-4 sm:p-5 flex flex-col justify-between ${
                isSelected
                  ? 'border-[#f27d26] bg-[#18181b]'
                  : 'border-[#27272a] hover:border-[#3f3f46] hover:bg-[#18181b]/70'
              }`}
            >
              <div>
                {/* Header tag */}
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded uppercase tracking-wider bg-[#18181b] text-[#a1a1aa] border border-[#27272a]">
                    {board.badge || board.family}
                  </span>
                  
                  <div className="flex items-center gap-1.5">
                    {onToggleFavoriteBoard && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleFavoriteBoard(board.id);
                        }}
                        className={`p-1.5 rounded-lg border transition-all ${
                          isFav
                            ? 'bg-rose-950/50 border-rose-800/60 text-rose-500'
                            : 'bg-[#18181b] border-[#27272a] text-[#71717a] hover:text-white'
                        }`}
                        title={isFav ? 'Remover dos favoritos' : 'Favoritar placa'}
                      >
                        <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-rose-500 text-rose-500' : ''}`} />
                      </button>
                    )}

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleCompareId(board.id);
                      }}
                      className={`text-[10px] px-2 py-0.5 rounded font-medium uppercase tracking-wider transition-all ${
                        isCompared
                          ? 'bg-[#f27d26] text-black font-bold'
                          : 'bg-[#18181b] text-[#71717a] hover:text-white border border-[#27272a]'
                      }`}
                    >
                      {isCompared ? '✓ Comparando' : '+ Comparar'}
                    </button>
                  </div>
                </div>

                <h3 className="text-sm sm:text-base font-semibold text-white">
                  {board.name}
                </h3>
                <p className="text-xs text-[#a1a1aa] mt-1 line-clamp-2">
                  {board.tagline}
                </p>

                {/* Key Spec Badges */}
                <div className="mt-3.5 grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-[#09090b] p-2 rounded-lg border border-[#27272a]">
                    <span className="text-[9px] text-[#71717a] uppercase font-medium tracking-wider block">Clock</span>
                    <span className="font-mono font-medium text-[#f4f4f5]">{board.clockSpeed}</span>
                  </div>
                  <div className="bg-[#09090b] p-2 rounded-lg border border-[#27272a]">
                    <span className="text-[9px] text-[#71717a] uppercase font-medium tracking-wider block">SRAM / Flash</span>
                    <span className="font-mono font-medium text-[#f4f4f5]">{board.sram}</span>
                  </div>
                  <div className="bg-[#09090b] p-2 rounded-lg border border-[#27272a]">
                    <span className="text-[9px] text-[#71717a] uppercase font-medium tracking-wider block">Tensão Pinos</span>
                    <span className={`font-mono font-medium ${board.operatingVoltage.includes('5V') ? 'text-[#f27d26]' : 'text-cyan-400'}`}>
                      {board.operatingVoltage}
                    </span>
                  </div>
                  <div className="bg-[#09090b] p-2 rounded-lg border border-[#27272a]">
                    <span className="text-[9px] text-[#71717a] uppercase font-medium tracking-wider block">Preço Médio</span>
                    <span className="font-mono font-medium text-emerald-400">{board.priceRange}</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[#27272a] flex items-center justify-between text-xs gap-2">
                <span className="text-[#71717a] text-[11px] truncate">Nível: <strong className="text-[#d4d4d8]">{board.difficulty}</strong></span>
                
                <div className="flex items-center gap-2">
                  {onAddBoardToShopping && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddBoardToShopping(board);
                      }}
                      className="text-[11px] font-bold text-[#f27d26] hover:text-[#ff8c3a] bg-[#18181b] hover:bg-[#202024] border border-[#27272a] hover:border-[#f27d26]/50 px-2 py-1 rounded-md transition-all flex items-center gap-1"
                      title="Adicionar à Lista de Compras"
                    >
                      <ShoppingCart className="w-3 h-3" />
                      <span className="hidden sm:inline">+ Carrinho</span>
                    </button>
                  )}

                  <span className="text-[#f27d26] font-semibold text-[11px] flex items-center gap-1 uppercase tracking-wide shrink-0">
                    Detalhes <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Board Deep Dive & Pinout Section */}
      <div className="rounded-xl bg-[#121215] border border-[#27272a] overflow-hidden">
        <div className="bg-[#18181b] p-5 border-b border-[#27272a] flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">{activeBoard.name}</h2>
              <span className="px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider bg-[#121215] text-[#f27d26] border border-[#f27d26]/40">
                {activeBoard.categoryTitle}
              </span>
            </div>
            <p className="text-[#a1a1aa] text-xs mt-1">{activeBoard.tagline}</p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {onToggleFavoriteBoard && (
              <button
                onClick={() => onToggleFavoriteBoard(activeBoard.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                  favoriteBoardIds.includes(activeBoard.id)
                    ? 'bg-rose-950/40 text-rose-400 border-rose-800/50'
                    : 'bg-[#121215] hover:bg-[#202024] text-[#a1a1aa] hover:text-white border-[#27272a]'
                }`}
              >
                <Heart className={`w-3.5 h-3.5 ${favoriteBoardIds.includes(activeBoard.id) ? 'fill-rose-500 text-rose-500' : ''}`} />
                <span>{favoriteBoardIds.includes(activeBoard.id) ? 'Favoritada' : 'Favoritar'}</span>
              </button>
            )}

            {onAddBoardToShopping && (
              <button
                onClick={() => onAddBoardToShopping(activeBoard)}
                className="flex items-center gap-1.5 bg-[#f27d26] hover:bg-[#ff8c3a] text-black font-extrabold px-3 py-1.5 rounded-lg text-xs uppercase tracking-wider transition-all shadow-md"
              >
                <ShoppingCart className="w-3.5 h-3.5" />
                <span>+ Lista de Compras</span>
              </button>
            )}

            <button
              onClick={() => openMentorWithContext(`Quero desenvolver um projeto com ${activeBoard.name}. Quais os primeiros passos e cuidados?`)}
              className="flex items-center gap-1.5 bg-[#121215] hover:bg-[#202024] text-[#f4f4f5] px-3 py-1.5 rounded-lg text-xs font-medium border border-[#27272a] hover:border-[#f27d26]/60 transition-all"
            >
              <Zap className="w-3.5 h-3.5 text-[#f27d26]" />
              <span>Dica com Mentor IA</span>
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Column 1: Strengths, Weaknesses & When to choose */}
          <div className="lg:col-span-7 space-y-5 min-w-0 max-w-full">
            <div>
              <h4 className="text-[11px] uppercase tracking-wider font-semibold text-[#f27d26] mb-2 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" />
                Quando Escolher Esta Placa?
              </h4>
              <div className="p-3.5 rounded-lg bg-[#09090b] border border-[#27272a] text-[#d4d4d8] text-xs sm:text-sm leading-relaxed">
                {activeBoard.whenToChoose}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Strengths */}
              <div className="p-3.5 rounded-lg bg-[#09090b] border border-emerald-900/30">
                <h5 className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5" /> Pontos Fortes
                </h5>
                <ul className="space-y-1.5 text-xs text-[#a1a1aa]">
                  {activeBoard.strengths.map((s, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-emerald-400 font-bold">•</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Weaknesses */}
              <div className="p-3.5 rounded-lg bg-[#09090b] border border-rose-900/30">
                <h5 className="text-[10px] font-bold text-rose-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                  <X className="w-3.5 h-3.5" /> Cuidados & Limitações
                </h5>
                <ul className="space-y-1.5 text-xs text-[#a1a1aa]">
                  {activeBoard.weaknesses.map((w, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-rose-400 font-bold">•</span>
                      <span>{w}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Pinout Quick Guide */}
            <div>
              <h4 className="text-[11px] uppercase tracking-wider font-semibold text-[#f27d26] mb-2.5 flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5" />
                Mapa de Pinos Essenciais
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                <div className="p-2.5 bg-[#09090b] rounded-lg border border-[#27272a]">
                  <span className="text-[#71717a] font-medium uppercase text-[9px] tracking-wider block mb-0.5">Barramento I2C:</span>
                  <span className="text-cyan-400 font-mono break-all">{activeBoard.pinoutSummary.i2cPins}</span>
                </div>
                <div className="p-2.5 bg-[#09090b] rounded-lg border border-[#27272a]">
                  <span className="text-[#71717a] font-medium uppercase text-[9px] tracking-wider block mb-0.5">Barramento SPI:</span>
                  <span className="text-cyan-400 font-mono break-all">{activeBoard.pinoutSummary.spiPins}</span>
                </div>
                <div className="p-2.5 bg-[#09090b] rounded-lg border border-[#27272a]">
                  <span className="text-[#71717a] font-medium uppercase text-[9px] tracking-wider block mb-0.5">Portas UART / Serial:</span>
                  <span className="text-cyan-400 font-mono break-all">{activeBoard.pinoutSummary.uartPins}</span>
                </div>
                <div className="p-2.5 bg-[#09090b] rounded-lg border border-[#27272a]">
                  <span className="text-[#71717a] font-medium uppercase text-[9px] tracking-wider block mb-0.5">Nota Crítica:</span>
                  <span className="text-[#f27d26]">{activeBoard.pinoutSummary.specialNotes}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Code Starter Block */}
          <div className="lg:col-span-5 flex flex-col min-w-0 max-w-full">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] uppercase tracking-wider font-semibold text-[#f27d26]">
                Firmware Base (C++)
              </span>
              <button
                onClick={() => handleCopyCode(activeBoard.sampleCode)}
                className="flex items-center gap-1 text-[11px] bg-[#09090b] hover:bg-[#18181b] text-[#f27d26] px-2.5 py-1 rounded-md border border-[#27272a] hover:border-[#f27d26]/50 transition-all font-medium"
              >
                <Copy className="w-3 h-3" />
                <span>{copiedCode ? 'Copiado!' : 'Copiar'}</span>
              </button>
            </div>

            <div className="flex-1 rounded-lg bg-[#09090b] p-3.5 border border-[#27272a] font-mono text-xs text-emerald-400/90 overflow-x-auto max-w-full scrollbar-thin">
              <pre className="overflow-x-auto max-w-full">
                <code>{activeBoard.sampleCode}</code>
              </pre>
            </div>
            <p className="text-[10px] text-[#71717a] mt-1.5 font-mono">
              Código pronto para carregar via Arduino IDE ou PlatformIO.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};
