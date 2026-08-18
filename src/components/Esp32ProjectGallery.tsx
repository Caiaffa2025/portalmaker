import React, { useState } from 'react';
import { 
  ESP32_PROJECTS_GALLERY, 
  Esp32Project 
} from '../data/esp32ProjectsData';
import { DifficultyBadge } from './DifficultyBadge';
import { 
  Cpu, 
  Camera, 
  BatteryCharging, 
  Palette, 
  Radio, 
  Zap, 
  Copy, 
  Check, 
  Download, 
  Layers, 
  Bot, 
  CheckCircle2, 
  Circle, 
  AlertTriangle, 
  Sparkles, 
  ShieldCheck, 
  Clock, 
  DollarSign, 
  ArrowRight,
  ExternalLink,
  Info,
  Maximize2,
  Grid
} from 'lucide-react';

interface Esp32ProjectGalleryProps {
  openMentorWithContext: (context: string) => void;
  onOpenFullProject?: (id: string, type: 'esp32' | 'general') => void;
  openProtoboardModal?: (presetId?: string) => void;
}

export const Esp32ProjectGallery: React.FC<Esp32ProjectGalleryProps> = ({
  openMentorWithContext,
  onOpenFullProject,
  openProtoboardModal,
}) => {
  const [selectedProjectId, setSelectedProjectId] = useState<string>(ESP32_PROJECTS_GALLERY[0].id);
  const [copiedCode, setCopiedCode] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'pinout' | 'code' | 'bom' | 'steps'>('pinout');
  const [checkedBomItems, setCheckedBomItems] = useState<Record<string, boolean>>({});
  const [selectedPinHighlight, setSelectedPinHighlight] = useState<string | null>(null);

  const activeProject: Esp32Project = 
    ESP32_PROJECTS_GALLERY.find((p) => p.id === selectedProjectId) || ESP32_PROJECTS_GALLERY[0];

  const handleCopyCode = () => {
    navigator.clipboard.writeText(activeProject.codeSnippet);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleDownloadIno = () => {
    const element = document.createElement('a');
    const file = new Blob([activeProject.codeSnippet], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${activeProject.id}.ino`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const toggleBom = (itemIndex: number) => {
    const key = `${activeProject.id}-bom-${itemIndex}`;
    setCheckedBomItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const getProjectIcon = (category: string) => {
    switch (category) {
      case 'Visão & Câmera':
        return <Camera className="w-5 h-5 text-[#f27d26]" />;
      case 'Ultra-Baixo Consumo & Agro':
        return <BatteryCharging className="w-5 h-5 text-emerald-400" />;
      case 'Bluetooth & Iluminação':
        return <Palette className="w-5 h-5 text-purple-400" />;
      case 'Redes Mesh & ESP-NOW':
        return <Radio className="w-5 h-5 text-cyan-400" />;
      default:
        return <Cpu className="w-5 h-5 text-[#f27d26]" />;
    }
  };

  return (
    <div className="space-y-6 sm:space-y-8 animate-fadeIn w-full max-w-full overflow-hidden min-w-0">
      
      {/* Featured Header Banner */}
      <div className="rounded-xl bg-[#121215] border border-[#27272a] p-5 sm:p-7 transition-all">
        <div className="max-w-4xl space-y-2">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#18181b] border border-[#27272a] text-[#f27d26] text-[11px] font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Casos Práticos ESP32</span>
          </div>
          <h2 className="text-xl sm:text-3xl font-semibold text-white tracking-tight">
            Projetos Avançados com <span className="font-bold text-[#f27d26]">ESP32</span>
          </h2>
          <p className="text-[#a1a1aa] text-xs sm:text-sm leading-relaxed">
            Aplicações práticas: visão computacional, sistemas solares com Deep Sleep (15µA), BLE de baixa latência e comunicação mesh com ESP-NOW. Cada projeto traz conexões de pinos e firmware C++ completo.
          </p>
        </div>
      </div>

      {/* Project Selector Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 w-full min-w-0">
        {ESP32_PROJECTS_GALLERY.map((proj) => {
          const isSelected = proj.id === selectedProjectId;
          return (
            <div
              key={proj.id}
              onClick={() => {
                setSelectedProjectId(proj.id);
                setSelectedPinHighlight(null);
              }}
              className={`group cursor-pointer rounded-xl p-4 border transition-all flex flex-col justify-between relative overflow-hidden ${
                isSelected
                  ? 'bg-[#18181b] border-[#f27d26]'
                  : 'bg-[#121215] border-[#27272a] hover:border-[#3f3f46]'
              }`}
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="p-2 rounded-lg bg-[#18181b] border border-[#27272a]">
                    {getProjectIcon(proj.category)}
                  </div>
                  <DifficultyBadge level={proj.complexity} size="sm" showBars={true} showIcon={true} />
                </div>

                <h3 className={`text-sm font-semibold leading-snug transition-colors line-clamp-2 ${
                  isSelected ? 'text-white' : 'text-[#d4d4d8] group-hover:text-white'
                }`}>
                  {proj.title.split(':')[0]}
                </h3>

                <p className="text-xs text-[#71717a] line-clamp-2 leading-relaxed">
                  {proj.subtitle}
                </p>
              </div>

              <div className="pt-2.5 mt-3 border-t border-[#27272a] flex items-center justify-between text-xs">
                <span className="font-mono font-medium text-emerald-400">{proj.costEstimate.split(' ')[0]} {proj.costEstimate.split(' ')[1]}</span>
                <div className="flex items-center gap-2">
                  {openProtoboardModal && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        openProtoboardModal(proj.id);
                      }}
                      className="text-[#a1a1aa] hover:text-[#f27d26] font-medium text-[11px] flex items-center gap-1 transition-colors"
                      title="Ver circuito deste projeto na Protoboard 830P"
                    >
                      <Grid className="w-3 h-3 text-[#f27d26]" />
                      <span>Protoboard</span>
                    </button>
                  )}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (onOpenFullProject) {
                        onOpenFullProject(proj.id, 'esp32');
                      } else {
                        setSelectedProjectId(proj.id);
                      }
                    }}
                    className="text-[#f27d26] hover:text-[#ff9c4b] font-semibold uppercase tracking-wider text-[11px] flex items-center gap-1 transition-colors"
                  >
                    Abrir <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Project Full Hub Detail */}
      <div className="rounded-xl bg-[#121215] border border-[#27272a] overflow-hidden min-w-0 max-w-full">
        
        {/* Project Header Bar */}
        <div className="p-4 sm:p-6 border-b border-[#27272a] flex flex-col lg:flex-row justify-between lg:items-center gap-3">
          <div className="space-y-1 min-w-0 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-[#18181b] border border-[#27272a] text-[#f27d26] text-[10px] font-semibold uppercase tracking-wider">
                {activeProject.category}
              </span>
              <span className="text-xs text-[#71717a]">Placa Recomendada:</span>
              <span className="text-xs font-mono font-medium text-[#f4f4f5] bg-[#18181b] px-2 py-0.5 rounded border border-[#27272a]">
                {activeProject.pinoutDiagram.boardModel}
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
              {activeProject.title}
            </h3>
            <p className="text-xs text-[#a1a1aa]">
              {activeProject.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0 flex-wrap">
            {openProtoboardModal && (
              <button
                onClick={() => openProtoboardModal(activeProject.id)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#18181b] hover:bg-[#202024] text-[#f27d26] border border-[#f27d26]/40 hover:border-[#f27d26] font-semibold text-xs uppercase tracking-wider transition-all"
                title="Abrir Bancada Protoboard para este projeto ESP32"
              >
                <Grid className="w-3.5 h-3.5 text-[#f27d26]" />
                <span>Ver Protoboard</span>
              </button>
            )}

            {onOpenFullProject && (
              <button
                onClick={() => onOpenFullProject(activeProject.id, 'esp32')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#18181b] hover:bg-[#202024] text-white border border-[#27272a] font-medium text-xs uppercase tracking-wider transition-all"
              >
                <Maximize2 className="w-3.5 h-3.5 text-[#f27d26]" />
                <span>Página Dedicada</span>
              </button>
            )}

            <button
              onClick={() => openMentorWithContext(`Gostaria de tirar dúvidas ou adaptar o projeto ESP32 "${activeProject.title}". Aqui estão as especificações: ${activeProject.overview}`)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#f27d26] hover:bg-[#ff8c3a] text-black font-bold text-xs uppercase tracking-wider transition-all"
            >
              <Bot className="w-3.5 h-3.5" />
              <span>Mentor IA</span>
            </button>
          </div>
        </div>

        {/* Capabilities Pill Strip */}
        <div className="px-4 py-2.5 bg-[#09090b] border-b border-[#27272a] flex items-center gap-2 overflow-x-auto scrollbar-none">
          <span className="text-[10px] uppercase font-medium text-[#71717a] shrink-0">Recursos:</span>
          {activeProject.esp32CapabilitiesUsed.map((cap, i) => (
            <span key={i} className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded bg-[#18181b] border border-[#27272a] text-[#d4d4d8] font-mono whitespace-nowrap shrink-0">
              <Zap className="w-3 h-3 text-[#f27d26]" />
              {cap}
            </span>
          ))}
        </div>

        {/* Sub-tabs Navigation */}
        <div className="flex items-center gap-1.5 px-4 pt-3 border-b border-[#27272a] overflow-x-auto scrollbar-none">
          {[
            { id: 'pinout', label: '1. Diagrama & Pinos', icon: <Zap className="w-3.5 h-3.5" /> },
            { id: 'code', label: '2. Código C++', icon: <Copy className="w-3.5 h-3.5" /> },
            { id: 'bom', label: '3. Lista de Materiais', icon: <Layers className="w-3.5 h-3.5" /> },
            { id: 'steps', label: '4. Montagem & Teste', icon: <ShieldCheck className="w-3.5 h-3.5" /> },
            { id: 'overview', label: '5. Arquitetura', icon: <Info className="w-3.5 h-3.5" /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-t-lg text-xs font-medium uppercase tracking-wider transition-all whitespace-nowrap border-t border-x ${
                activeTab === tab.id
                  ? 'bg-[#18181b] text-[#f27d26] border-[#27272a] border-b-[#18181b] font-semibold'
                  : 'bg-transparent text-[#71717a] hover:text-white border-transparent'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Contents */}
        <div className="p-4 sm:p-6 min-w-0 max-w-full">
          
          {/* TAB 1: PINOUT DIAGRAM & CONNECTIONS */}
          {activeTab === 'pinout' && (
            <div className="space-y-5 min-w-0 max-w-full">
              
              {/* Warnings / Special Notes */}
              <div className="space-y-2">
                <h4 className="text-[11px] uppercase tracking-wider font-semibold text-[#f27d26] flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  Cuidados de Tensão & Hardware
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                  {activeProject.pinoutDiagram.diagramNotes.map((note, idx) => (
                    <div key={idx} className="p-3 rounded-lg bg-[#09090b] border border-[#27272a] text-xs text-[#a1a1aa] leading-relaxed">
                      {note}
                    </div>
                  ))}
                </div>
              </div>

              {/* Interactive Visual Schematic Card */}
              <div className="rounded-xl bg-[#09090b] border border-[#27272a] p-4 sm:p-5 space-y-3.5">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                  <div>
                    <h4 className="text-sm font-semibold text-white flex items-center gap-1.5">
                      <Cpu className="w-4 h-4 text-[#f27d26]" />
                      Mapa de Pinos & Cores dos Jumpers
                    </h4>
                    <p className="text-xs text-[#71717a]">
                      Clique em uma conexão para destacar no circuito.
                    </p>
                  </div>
                  <span className="text-[10px] text-[#a1a1aa] font-mono bg-[#18181b] px-2 py-0.5 rounded border border-[#27272a]">
                    Placa: {activeProject.pinoutDiagram.boardModel}
                  </span>
                </div>

                {/* Visual Pinout Interactive Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {activeProject.pinoutDiagram.connections.map((conn, idx) => {
                    const isHighlighted = selectedPinHighlight === conn.pin;
                    return (
                      <div
                        key={idx}
                        onClick={() => setSelectedPinHighlight(isHighlighted ? null : conn.pin)}
                        className={`p-3 rounded-lg border transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                          isHighlighted
                            ? 'bg-[#18181b] border-[#f27d26]'
                            : 'bg-[#121215] border-[#27272a] hover:border-[#3f3f46]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs font-bold text-white bg-[#09090b] px-1.5 py-0.5 rounded border border-[#27272a]">
                            {conn.pin}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <span 
                              className="w-2.5 h-2.5 rounded-full inline-block border border-white/20"
                              style={{
                                backgroundColor: 
                                  conn.wireColor.toLowerCase().includes('vermelho') ? '#ef4444' :
                                  conn.wireColor.toLowerCase().includes('preto') ? '#27272a' :
                                  conn.wireColor.toLowerCase().includes('amarelo') ? '#eab308' :
                                  conn.wireColor.toLowerCase().includes('azul') ? '#3b82f6' :
                                  conn.wireColor.toLowerCase().includes('verde') ? '#22c55e' :
                                  conn.wireColor.toLowerCase().includes('laranja') ? '#f97316' :
                                  conn.wireColor.toLowerCase().includes('marrom') ? '#78350f' :
                                  conn.wireColor.toLowerCase().includes('roxo') ? '#a855f7' : '#ffffff'
                              }}
                            />
                            <span className="text-[10px] text-[#71717a]">{conn.wireColor}</span>
                          </div>
                        </div>

                        <div>
                          <div className="text-xs font-semibold text-[#f4f4f5] flex items-center gap-1">
                            <ArrowRight className="w-3 h-3 text-[#f27d26]" />
                            {conn.targetComponent}
                          </div>
                          <div className="text-[11px] text-[#71717a] mt-0.5">{conn.function}</div>
                          {conn.notes && (
                            <div className="text-[10px] text-amber-400/90 mt-1 italic">
                              * {conn.notes}
                            </div>
                          )}
                        </div>

                        <div className="flex justify-between items-center pt-2 border-t border-[#27272a] text-[10px]">
                          <span className="text-[#71717a]">Tensão:</span>
                          <span className={`font-mono font-medium px-1.5 py-0.5 rounded ${
                            conn.voltage === '5V' ? 'text-rose-400 bg-rose-950/40' :
                            conn.voltage === '3.3V' ? 'text-emerald-400 bg-emerald-950/40' :
                            conn.voltage === 'GND' ? 'text-zinc-400 bg-zinc-900' :
                            'text-[#f27d26] bg-[#18181b]'
                          }`}>
                            {conn.voltage}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Complete Pinout Table */}
              <div className="overflow-x-auto max-w-full rounded-xl border border-[#27272a] scrollbar-thin">
                <table className="w-full text-left text-xs text-[#d4d4d8] bg-[#09090b] min-w-[500px]">
                  <thead className="bg-[#121215] text-[#71717a] font-semibold border-b border-[#27272a] uppercase tracking-wider text-[10px]">
                    <tr>
                      <th className="p-3">Pino ESP32</th>
                      <th className="p-3">Componente</th>
                      <th className="p-3">Cor Jumper</th>
                      <th className="p-3">Tensão</th>
                      <th className="p-3">Função & Observações</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#27272a] font-mono text-[11px]">
                    {activeProject.pinoutDiagram.connections.map((c, i) => (
                      <tr key={i} className="hover:bg-[#121215] transition-colors">
                        <td className="p-3 font-semibold text-white">{c.pin}</td>
                        <td className="p-3 text-[#f27d26] font-sans font-medium">{c.targetComponent}</td>
                        <td className="p-3 text-[#a1a1aa] font-sans">{c.wireColor}</td>
                        <td className="p-3">
                          <span className="px-1.5 py-0.5 rounded text-[10px] bg-[#18181b] text-[#d4d4d8] border border-[#27272a]">
                            {c.voltage}
                          </span>
                        </td>
                        <td className="p-3 text-[#71717a] font-sans">
                          {c.function} {c.notes ? `(${c.notes})` : ''}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 2: CODE SNIPPET (C++) */}
          {activeTab === 'code' && (
            <div className="space-y-3.5 min-w-0 max-w-full">
              
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2.5">
                <div>
                  <h4 className="text-sm font-semibold text-white flex items-center gap-1.5">
                    <Copy className="w-4 h-4 text-[#f27d26]" />
                    Código Fonte C++ / Arduino IDE
                  </h4>
                  <p className="text-xs text-[#71717a]">
                    Código testado e pronto para gravar no microcontrolador.
                  </p>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    onClick={handleCopyCode}
                    className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#18181b] hover:bg-[#202024] border border-[#27272a] text-xs font-medium text-white transition-all"
                  >
                    {copiedCode ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copiado!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#f27d26]" />
                        <span>Copiar Código</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={handleDownloadIno}
                    className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#f27d26] hover:bg-[#ff8c3a] text-black font-bold text-xs uppercase tracking-wider transition-all"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Baixar .INO</span>
                  </button>
                </div>
              </div>

              {/* Libraries List */}
              <div className="p-3 rounded-lg bg-[#09090b] border border-[#27272a] flex flex-wrap items-center gap-2 text-xs">
                <span className="text-[#71717a] font-medium text-[10px] uppercase">Bibliotecas:</span>
                {activeProject.librariesNeeded.map((lib, i) => (
                  <span key={i} className="px-2 py-0.5 rounded bg-[#18181b] border border-[#27272a] text-[#d4d4d8] font-mono text-[11px]">
                    {lib}
                  </span>
                ))}
              </div>

              {/* Code Pre Box */}
              <div className="rounded-lg bg-[#09090b] p-3.5 border border-[#27272a] font-mono text-xs text-emerald-400/95 max-h-[500px] overflow-y-auto overflow-x-auto max-w-full scrollbar-thin">
                <pre className="overflow-x-auto max-w-full">
                  <code>{activeProject.codeSnippet}</code>
                </pre>
              </div>
            </div>
          )}

          {/* TAB 3: BOM (BILL OF MATERIALS) */}
          {activeTab === 'bom' && (
            <div className="space-y-3.5 min-w-0 max-w-full">
              <div className="flex justify-between items-center flex-wrap gap-2">
                <div>
                  <h4 className="text-sm font-semibold text-white flex items-center gap-1.5">
                    <Layers className="w-4 h-4 text-[#f27d26]" />
                    Lista de Materiais & Custos
                  </h4>
                  <p className="text-xs text-[#71717a]">
                    Marque os itens que você já possui na bancada.
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-xs text-[#71717a] block">Custo Estimado:</span>
                  <span className="text-sm sm:text-base font-bold text-[#f27d26] font-mono">{activeProject.costEstimate}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {activeProject.bom.map((item, idx) => {
                  const isChecked = !!checkedBomItems[`${activeProject.id}-bom-${idx}`];
                  return (
                    <div
                      key={idx}
                      onClick={() => toggleBom(idx)}
                      className={`p-3.5 rounded-lg border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                        isChecked
                          ? 'bg-[#18181b] border-emerald-500/40 text-emerald-300'
                          : 'bg-[#09090b] border-[#27272a] hover:border-[#3f3f46]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        {isChecked ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        ) : (
                          <Circle className="w-4 h-4 text-[#71717a] shrink-0" />
                        )}
                        <div className="min-w-0">
                          <div className={`text-xs font-medium truncate ${isChecked ? 'line-through text-[#71717a]' : 'text-[#f4f4f5]'}`}>
                            {item.quantity}x {item.item}
                          </div>
                          <div className="text-[11px] text-[#71717a] truncate">{item.purpose}</div>
                        </div>
                      </div>
                      <span className="text-xs font-mono font-medium text-[#f27d26] shrink-0">{item.approxCost}</span>
                    </div>
                  );
                })}
              </div>

              {/* Schematic Tips */}
              <div className="p-3.5 rounded-lg bg-[#09090b] border border-[#27272a] space-y-1.5 mt-3">
                <h5 className="text-[11px] uppercase tracking-wider font-semibold text-[#f27d26] flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5" />
                  Dicas de Montagem
                </h5>
                <ul className="space-y-1 text-xs text-[#a1a1aa]">
                  {activeProject.schematicTips.map((tip, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-[#f27d26]">•</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* TAB 4: STEP BY STEP GUIDE */}
          {activeTab === 'steps' && (
            <div className="space-y-3 min-w-0 max-w-full">
              <h4 className="text-sm font-semibold text-white flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#f27d26]" />
                Roteiro de Montagem e Testes
              </h4>

              <div className="space-y-2.5">
                {activeProject.stepByStep.map((step, idx) => (
                  <div key={idx} className="p-3.5 rounded-lg bg-[#09090b] border border-[#27272a] space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded bg-[#18181b] border border-[#27272a] text-[#f27d26] font-bold text-xs flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <h5 className="text-xs sm:text-sm font-semibold text-white">{step.title}</h5>
                    </div>
                    <p className="text-xs text-[#a1a1aa] leading-relaxed pl-7">
                      {step.desc}
                    </p>
                    {step.warning && (
                      <div className="ml-7 p-2.5 rounded-md bg-[#18181b] border border-rose-900/40 text-rose-300 text-xs flex items-start gap-2">
                        <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                        <span>{step.warning}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: ARCHITECTURE & REAL WORLD APPLICATIONS */}
          {activeTab === 'overview' && (
            <div className="space-y-3.5 min-w-0 max-w-full">
              <div className="p-4 rounded-lg bg-[#09090b] border border-[#27272a] space-y-1.5">
                <h4 className="text-sm font-semibold text-white flex items-center gap-1.5">
                  <Info className="w-4 h-4 text-[#f27d26]" />
                  Visão Geral da Arquitetura
                </h4>
                <p className="text-xs text-[#a1a1aa] leading-relaxed">
                  {activeProject.overview}
                </p>
              </div>

              <div className="p-4 rounded-lg bg-[#09090b] border border-[#27272a] space-y-1.5">
                <h4 className="text-sm font-semibold text-white flex items-center gap-1.5">
                  <ExternalLink className="w-4 h-4 text-emerald-400" />
                  Aplicações no Mundo Real
                </h4>
                <p className="text-xs text-[#a1a1aa] leading-relaxed">
                  {activeProject.realWorldApplication}
                </p>
              </div>

              <div className="p-4 rounded-lg bg-[#18181b] border border-[#27272a] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div className="space-y-0.5">
                  <h5 className="text-xs sm:text-sm font-semibold text-white">Deseja customizar este projeto?</h5>
                  <p className="text-xs text-[#a1a1aa]">O Mentor IA pode adaptar o código para outros sensores ou criar dashboards.</p>
                </div>
                <button
                  onClick={() => openMentorWithContext(`Como posso personalizar o projeto ESP32 "${activeProject.title}" para adicionar novos recursos?`)}
                  className="px-3.5 py-1.5 rounded-lg bg-[#f27d26] text-black font-bold text-xs uppercase tracking-wider whitespace-nowrap hover:bg-[#ff8c3a] transition-all"
                >
                  Mentor IA
                </button>
              </div>
            </div>
          )}

        </div>
      </div>

    </div>
  );
};
