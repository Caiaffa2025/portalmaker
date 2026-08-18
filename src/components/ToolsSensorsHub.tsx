import React, { useState } from 'react';
import { COMPONENTS_DATA } from '../data/componentsData';
import { ComponentItem } from '../types';
import { 
  Wrench, 
  Eye, 
  Activity, 
  Layers, 
  AlertTriangle, 
  Copy, 
  Check, 
  Printer, 
  Zap, 
  ShieldAlert,
  Flame,
  Search,
  Heart,
  ShoppingCart,
  Plus
} from 'lucide-react';

interface ToolsSensorsHubProps {
  openMentorWithContext: (context: string) => void;
  searchQuery: string;
  favoriteComponentIds?: string[];
  onToggleFavoriteComponent?: (componentId: string) => void;
  onAddComponentToShopping?: (comp: ComponentItem) => void;
}

export const ToolsSensorsHub: React.FC<ToolsSensorsHubProps> = ({
  openMentorWithContext,
  searchQuery,
  favoriteComponentIds = [],
  onToggleFavoriteComponent,
  onAddComponentToShopping,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'sensors' | 'actuators' | 'fabrication' | 'workbench'>('sensors');
  const [selectedComponent, setSelectedComponent] = useState<ComponentItem | null>(null);
  const [copiedCodeId, setCopiedCodeId] = useState<string | null>(null);

  const filteredItems = COMPONENTS_DATA.filter((item) => {
    const matchesTab = 
      (activeSubTab === 'sensors' && item.type === 'sensor') ||
      (activeSubTab === 'actuators' && item.type === 'actuator') ||
      (activeSubTab === 'fabrication' && item.type === 'fabrication') ||
      (activeSubTab === 'workbench' && item.type === 'workbench');

    const matchesSearch = searchQuery === '' || 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesTab && matchesSearch;
  });

  const handleCopyCode = (id: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCodeId(id);
    setTimeout(() => setCopiedCodeId(null), 2000);
  };

  return (
    <div className="space-y-8 animate-fadeIn w-full max-w-full overflow-hidden min-w-0">
      {/* Header Banner */}
      <div className="rounded-xl bg-[#121215] border border-[#27272a] p-5 sm:p-7 transition-all">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#18181b] border border-[#27272a] text-[#f27d26] text-[11px] font-semibold uppercase tracking-wider mb-3">
            <Wrench className="w-3.5 h-3.5" />
            <span>Sensores, Atuadores & Bancada</span>
          </div>
          <h1 className="text-xl sm:text-3xl font-semibold text-white tracking-tight">
            Componentes & <span className="font-bold text-[#f27d26]">Instrumentação Maker</span>
          </h1>
          <p className="mt-2 text-[#a1a1aa] text-xs sm:text-sm leading-relaxed">
            Conecte o mundo físico e o digital: pinagem exata, limites de tensão (5V vs 3.3V), resistores de pull-up/down, técnicas de fabricação 3D/PCB e ferramentas essenciais de bancada.
          </p>
        </div>
      </div>

      {/* Sub-tabs Navigation */}
      <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-2 border-b border-[#27272a] w-full max-w-full">
        {[
          { id: 'sensors', label: 'Sensores (Entrada)', icon: <Eye className="w-3.5 h-3.5" /> },
          { id: 'actuators', label: 'Atuadores & Displays (Saída)', icon: <Activity className="w-3.5 h-3.5" /> },
          { id: 'fabrication', label: 'Fabricação (3D & PCB)', icon: <Printer className="w-3.5 h-3.5" /> },
          { id: 'workbench', label: 'Ferramentas de Bancada', icon: <Wrench className="w-3.5 h-3.5" /> },
        ].map((tab) => (
          <button
            key={tab.id}
            id={`subtab-${tab.id}`}
            onClick={() => {
              setActiveSubTab(tab.id as any);
              setSelectedComponent(null);
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium uppercase tracking-wider transition-all whitespace-nowrap shrink-0 ${
              activeSubTab === tab.id
                ? 'bg-[#18181b] text-[#f27d26] border border-[#f27d26]/60 font-semibold'
                : 'bg-[#121215] text-[#a1a1aa] hover:text-white hover:bg-[#18181b] border border-[#27272a]'
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Grid of Components */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4 min-w-0 max-w-full">
        {filteredItems.map((item) => {
          const isFav = favoriteComponentIds.includes(item.id);

          return (
            <div
              key={item.id}
              className="rounded-xl bg-[#121215] border border-[#27272a] hover:border-[#3f3f46] transition-all p-4 sm:p-5 flex flex-col justify-between min-w-0 max-w-full overflow-hidden"
            >
              <div>
                {/* Category & Badge */}
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-[#18181b] text-[#a1a1aa] border border-[#27272a] uppercase tracking-wider">
                    {item.category}
                  </span>
                  
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-[#f27d26] font-mono font-medium">
                      {item.priceEstimate}
                    </span>

                    {onToggleFavoriteComponent && (
                      <button
                        onClick={() => onToggleFavoriteComponent(item.id)}
                        className={`p-1.5 rounded-lg border transition-all ${
                          isFav
                            ? 'bg-rose-950/50 border-rose-800/60 text-rose-500'
                            : 'bg-[#18181b] border-[#27272a] text-[#71717a] hover:text-white'
                        }`}
                        title={isFav ? 'Remover dos favoritos' : 'Favoritar componente'}
                      >
                        <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-rose-500 text-rose-500' : ''}`} />
                      </button>
                    )}
                  </div>
                </div>

                <h3 className="text-sm sm:text-base font-semibold text-white mb-1.5 leading-snug">
                  {item.name}
                </h3>
                <p className="text-xs text-[#a1a1aa] leading-relaxed mb-3">
                  {item.shortDesc}
                </p>

                {/* Specs List */}
                <div className="space-y-1.5 bg-[#09090b] p-2.5 rounded-lg border border-[#27272a] text-xs mb-3">
                  {Object.entries(item.specs).map(([key, val]) => (
                    <div key={key} className="flex justify-between items-start gap-2">
                      <span className="text-[#71717a] font-medium text-[11px]">{key}:</span>
                      <span className="text-[#d4d4d8] text-right font-mono text-[11px] break-all">{val}</span>
                    </div>
                  ))}
                </div>

                {/* Pinout info if available */}
                {item.pinout && (
                  <div className="mb-3">
                    <span className="text-[10px] font-medium uppercase tracking-wider text-[#71717a] block mb-1">
                      Pinagem:
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {item.pinout.map((p, i) => (
                        <span key={i} className="text-[10px] px-1.5 py-0.5 rounded bg-[#09090b] text-cyan-400 font-mono border border-[#27272a]">
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Wiring Tip */}
                <div className="p-2.5 rounded-lg bg-[#09090b] border border-[#27272a] text-xs text-[#d4d4d8] leading-relaxed mb-2.5 flex items-start gap-2">
                  <Zap className="w-3.5 h-3.5 text-[#f27d26] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#f27d26] uppercase text-[10px] tracking-wider block">Dica de Ligação: </strong>
                    <span className="text-[11px] text-[#a1a1aa]">{item.wiringTip}</span>
                  </div>
                </div>

                {/* Safety Warning */}
                {item.safetyWarning && (
                  <div className="p-2.5 rounded-lg bg-[#09090b] border border-rose-900/30 text-xs text-rose-300 leading-relaxed mb-2.5 flex items-start gap-2">
                    <ShieldAlert className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-rose-400 uppercase text-[10px] tracking-wider block">Atenção: </strong>
                      <span className="text-[11px] text-rose-200/90">{item.safetyWarning}</span>
                    </div>
                  </div>
                )}
              </div>

              <div>
                {/* Code Snippet Box if available */}
                {item.codeSnippet && (
                  <div className="mt-2 pt-2.5 border-t border-[#27272a]">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[10px] font-semibold text-[#f27d26] uppercase tracking-wider">
                        Firmware C++
                      </span>
                      <button
                        onClick={() => handleCopyCode(item.id, item.codeSnippet!)}
                        className="text-[11px] text-[#a1a1aa] hover:text-[#f27d26] flex items-center gap-1 font-medium transition-colors"
                      >
                        {copiedCodeId === item.id ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-400" /> Copiado!
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" /> Copiar
                          </>
                        )}
                      </button>
                    </div>
                    <div className="bg-[#09090b] p-2.5 rounded-lg border border-[#27272a] font-mono text-[11px] text-emerald-400/90 max-h-32 overflow-y-auto overflow-x-auto max-w-full scrollbar-thin">
                      <pre className="overflow-x-auto max-w-full"><code>{item.codeSnippet}</code></pre>
                    </div>
                  </div>
                )}

                {/* Bottom Action buttons */}
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {onAddComponentToShopping && (
                    <button
                      onClick={() => onAddComponentToShopping(item)}
                      className="flex items-center justify-center gap-1 bg-[#18181b] hover:bg-[#202024] text-[#f27d26] py-2 rounded-lg text-xs font-bold uppercase tracking-wider border border-[#f27d26]/40 transition-all"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                      <span>+ Carrinho</span>
                    </button>
                  )}

                  <button
                    onClick={() => openMentorWithContext(`Como conectar e programar o componente ${item.name}?`)}
                    className={`flex items-center justify-center gap-1.5 bg-[#18181b] hover:bg-[#202024] text-[#f4f4f5] hover:text-[#f27d26] py-2 rounded-lg text-xs font-semibold uppercase tracking-wider border border-[#27272a] hover:border-[#f27d26]/40 transition-all ${
                      !onAddComponentToShopping ? 'col-span-2' : ''
                    }`}
                  >
                    <Flame className="w-3.5 h-3.5 text-[#f27d26]" />
                    <span>Dúvida IA</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
