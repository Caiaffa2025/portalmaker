import React, { useState, useEffect, useRef } from 'react';
import { ProjectItem } from '../types';
import { ESP32_PROJECTS_GALLERY, Esp32Project } from '../data/esp32ProjectsData';
import { PROJECTS_DATA } from '../data/projectsData';
import { DifficultyBadge } from './DifficultyBadge';
import { CircuitSchematicModal } from './CircuitSchematicModal';
import { 
  ArrowLeft, 
  Bot, 
  Check, 
  Copy, 
  Download, 
  Layers, 
  ShieldCheck, 
  Zap, 
  Cpu, 
  Clock, 
  DollarSign, 
  Play, 
  RotateCcw, 
  Sparkles, 
  Terminal, 
  AlertTriangle, 
  ExternalLink, 
  CheckCircle2, 
  Circle, 
  FileCode2, 
  HelpCircle, 
  Sliders, 
  Radio, 
  Printer, 
  Share2, 
  Eye, 
  Activity,
  SlidersHorizontal,
  ChevronRight,
  Maximize2
} from 'lucide-react';

export interface UnifiedProject {
  id: string;
  type: 'general' | 'esp32';
  title: string;
  subtitle?: string;
  level: string;
  category: string;
  duration: string;
  cost: string;
  boardRequired: string;
  overview: string;
  realWorldApplication?: string;
  code: string;
  codeLanguage: string;
  libraries: string[];
  bom: Array<{
    item: string;
    quantity: number;
    approxCost: string;
    purpose: string;
  }>;
  wiring: Array<{
    pin: string;
    target: string;
    wireColor: string;
    voltage: string;
    function: string;
    note?: string;
  }>;
  steps: Array<{
    title: string;
    desc: string;
    warning?: string;
  }>;
  challenges?: string[];
  esp32Capabilities?: string[];
}

interface ProjectDetailPageProps {
  projectId: string;
  projectType: 'general' | 'esp32';
  customProject?: UnifiedProject;
  onBack: () => void;
  onSelectAnotherProject: (id: string, type: 'general' | 'esp32') => void;
  openMentorWithContext: (context: string) => void;
}

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({
  projectId,
  projectType,
  customProject,
  onBack,
  onSelectAnotherProject,
  openMentorWithContext,
}) => {
  // Convert standard or ESP32 project into a unified view object
  const getUnifiedProject = (): UnifiedProject => {
    if (customProject) {
      return customProject;
    }
    if (projectType === 'esp32') {
      const p = ESP32_PROJECTS_GALLERY.find((item) => item.id === projectId) || ESP32_PROJECTS_GALLERY[0];
      return {
        id: p.id,
        type: 'esp32',
        title: p.title,
        subtitle: p.subtitle,
        level: p.complexity,
        category: p.category,
        duration: p.duration,
        cost: p.costEstimate,
        boardRequired: p.pinoutDiagram.boardModel,
        overview: p.overview,
        realWorldApplication: p.realWorldApplication,
        code: p.codeSnippet,
        codeLanguage: 'cpp',
        libraries: p.librariesNeeded,
        bom: p.bom,
        wiring: p.pinoutDiagram.connections.map((c) => ({
          pin: c.pin,
          target: c.targetComponent,
          wireColor: c.wireColor,
          voltage: c.voltage,
          function: c.function,
          note: c.notes,
        })),
        steps: p.stepByStep,
        challenges: [
          'Adicionar criptografia AES nos pacotes de telemetria',
          'Integrar painel Web local via WebSockets em HTML5 responsivo',
          'Implementar watchdog de hardware para reset automático em falha de rede',
        ],
        esp32Capabilities: p.esp32CapabilitiesUsed,
      };
    } else {
      const p = PROJECTS_DATA.find((item) => item.id === projectId) || PROJECTS_DATA[0];
      return {
        id: p.id,
        type: 'general',
        title: p.title,
        level: p.level,
        category: p.tag,
        duration: p.duration,
        cost: p.cost,
        boardRequired: p.boardRequired,
        overview: p.overview,
        code: p.code,
        codeLanguage: p.codeLanguage,
        libraries: p.libraries,
        bom: p.bom.map((b) => ({
          item: b.item,
          quantity: b.quantity,
          approxCost: b.approxCost,
          purpose: b.purpose,
        })),
        wiring: p.wiringTable.map((w) => ({
          pin: w.componentPin,
          target: w.targetPin,
          wireColor: w.wireColor || 'Amarelo',
          voltage: w.targetPin.includes('5V') ? '5V' : w.targetPin.includes('3.3V') || w.targetPin.includes('3V3') ? '3.3V' : w.targetPin.includes('GND') ? 'GND' : 'Sinal Digital',
          function: w.note || 'Comunicação de dados e controle',
          note: w.note,
        })),
        steps: p.steps.map((s) => ({
          title: s.title,
          desc: s.desc,
          warning: s.tips,
        })),
        challenges: p.nextChallenges,
      };
    }
  };

  const project = getUnifiedProject();

  // State
  const [activeTab, setActiveTab] = useState<'simulator' | 'wiring' | 'code' | 'bom' | 'steps' | 'challenges'>('simulator');
  const [isSchematicModalOpen, setIsSchematicModalOpen] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);
  const [selectedWireHighlight, setSelectedWireHighlight] = useState<string | null>(null);

  // Checkbox steps
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>(() => {
    const saved = localStorage.getItem(`project_steps_${project.id}`);
    return saved ? JSON.parse(saved) : {};
  });

  // Checkbox BOM
  const [checkedBom, setCheckedBom] = useState<Record<string, boolean>>(() => {
    const saved = localStorage.getItem(`project_bom_${project.id}`);
    return saved ? JSON.parse(saved) : {};
  });

  // Simulator state
  const [simRunning, setSimRunning] = useState(true);
  const [simInputVal, setSimInputVal] = useState<number>(24);
  const [simTriggered, setSimTriggered] = useState(false);
  const [simLogs, setSimLogs] = useState<Array<{ time: string; text: string; type: 'info' | 'warn' | 'success' }>>([
    { time: '00:00:01', text: '[BOOT] Inicializando periféricos de hardware...', type: 'info' },
    { time: '00:00:02', text: `[BOARD] ${project.boardRequired} carregada com sucesso a 160MHz.`, type: 'info' },
    { time: '00:00:03', text: '[SYSTEM] Loop principal em execução @ 100Hz.', type: 'success' },
  ]);

  const terminalRef = useRef<HTMLDivElement>(null);

  // Save steps progress
  useEffect(() => {
    localStorage.setItem(`project_steps_${project.id}`, JSON.stringify(checkedSteps));
  }, [checkedSteps, project.id]);

  // Save BOM checklist
  useEffect(() => {
    localStorage.setItem(`project_bom_${project.id}`, JSON.stringify(checkedBom));
  }, [checkedBom, project.id]);

  // Virtual serial logs tick
  useEffect(() => {
    if (!simRunning) return;
    const interval = setInterval(() => {
      const now = new Date().toTimeString().split(' ')[0];
      const randomVal = (simInputVal + (Math.random() * 2 - 1)).toFixed(1);
      
      let message = '';
      let type: 'info' | 'warn' | 'success' = 'info';

      if (project.id.includes('cam')) {
        message = `[CAMERA] FPS: 28.4 | Framebuffer: 48.2 KB | Wi-Fi RSSI: -54 dBm`;
      } else if (project.id.includes('soil') || project.id.includes('clima') || project.id.includes('planta')) {
        message = `[SENSOR] ADC Raw: ${Math.floor(1800 + Math.random() * 200)} | Leitura: ${randomVal}% | Status: OK`;
      } else if (project.id.includes('lamp') || project.id.includes('rgb')) {
        message = `[BT_SPP] Bluetooth Conectado | Efeito: RAINBOW | Brilho: 180/255`;
      } else if (project.id.includes('walkie') || project.id.includes('audio')) {
        message = `[ESP-NOW] TX Pkts: 142 | RX Pkts: 140 | Latencia I2S: 3.8ms`;
      } else {
        message = `[TELEMETRY] Sensor Valor: ${randomVal} | Uptime: ${Math.floor(performance.now() / 1000)}s`;
      }

      setSimLogs((prev) => [...prev.slice(-30), { time: now, text: message, type }]);
    }, 2500);

    return () => clearInterval(interval);
  }, [simRunning, simInputVal, project.id]);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [simLogs]);

  const toggleStep = (index: number) => {
    const key = `step-${index}`;
    setCheckedSteps((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleBomItem = (index: number) => {
    const key = `bom-${index}`;
    setCheckedBom((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const completedStepsCount = project.steps.filter((_, i) => !!checkedSteps[`step-${i}`]).length;
  const progressPercent = Math.round((completedStepsCount / Math.max(project.steps.length, 1)) * 100);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(project.code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleDownloadIno = () => {
    const element = document.createElement('a');
    const file = new Blob([project.code], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${project.id}.ino`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: project.title,
        text: `Confira o projeto completo "${project.title}" na plataforma Mundo Maker!`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2000);
    }
  };

  const triggerSimEvent = () => {
    setSimTriggered(true);
    const now = new Date().toTimeString().split(' ')[0];
    setSimLogs((prev) => [
      ...prev,
      { time: now, text: `🚨 [EVENTO DE BANCADA DISPARADO] Ação do usuário acionou interrupção de hardware!`, type: 'warn' },
      { time: now, text: `⚡ [EXEC] Rotina de tratamento IRAM_ATTR concluída em 12 microssegundos.`, type: 'success' },
    ]);
    setTimeout(() => setSimTriggered(false), 1200);
  };

  return (
    <div className="space-y-6 sm:space-y-8 animate-fadeIn w-full max-w-full overflow-hidden min-w-0 pb-16">
      
      {/* Top Breadcrumb & Quick Actions Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-[#222222]">
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#151515] hover:bg-[#202020] text-white border border-[#333333] text-xs font-bold uppercase tracking-wider transition-all shadow-md group"
          >
            <ArrowLeft className="w-4 h-4 text-[#f27d26] group-hover:-translate-x-1 transition-transform" />
            Voltar para Todos os Projetos
          </button>

          <span className="text-[#555555] hidden sm:inline">/</span>
          <span className="text-xs text-[#888888] font-mono hidden sm:inline">
            {project.type === 'esp32' ? 'Galeria ESP32' : 'Projetos Gerais'}
          </span>
          <span className="text-[#555555] hidden sm:inline">/</span>
          <span className="text-xs text-[#f27d26] font-bold truncate max-w-xs sm:max-w-md">
            {project.title.split(':')[0]}
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto scrollbar-none">
          <button
            onClick={() => setIsSchematicModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1a1410] hover:bg-[#281c14] border border-[#f27d26]/60 text-xs font-bold text-[#f27d26] transition-all whitespace-nowrap shadow-sm group"
            title="Abrir Esquema Elétrico e Diagrama de Fiação Zoomable"
          >
            <Maximize2 className="w-3.5 h-3.5 text-[#f27d26] group-hover:scale-110 transition-transform" />
            <span>Ver Esquema Elétrico</span>
          </button>

          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#111111] hover:bg-[#1a1a1a] border border-[#2a2a2a] text-xs font-medium text-[#cccccc] transition-all whitespace-nowrap"
            title="Compartilhar projeto"
          >
            {copiedShare ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Link Copiado!</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5 text-[#888888]" />
                <span>Compartilhar</span>
              </>
            )}
          </button>

          <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#111111] hover:bg-[#1a1a1a] border border-[#2a2a2a] text-xs font-medium text-[#cccccc] transition-all whitespace-nowrap"
            title="Imprimir Guia de Montagem"
          >
            <Printer className="w-3.5 h-3.5 text-[#888888]" />
            <span className="hidden xs:inline">Imprimir</span>
          </button>

          <button
            onClick={() => openMentorWithContext(`Estou visualizando a página completa do projeto "${project.title}". Gostaria de tirar dúvidas técnicas sobre a montagem e o código C++.`)}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#f27d26] hover:bg-[#ff8c3a] text-black font-extrabold text-xs uppercase tracking-wider transition-all shadow-md whitespace-nowrap"
          >
            <Bot className="w-4 h-4" />
            <span>Pedir Ajuda ao Mentor</span>
          </button>
        </div>
      </div>

      {/* Main Hero Project Presentation */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1c130d] via-[#111111] to-[#080808] border border-[#f27d26]/40 p-5 sm:p-8 shadow-2xl">
        <div className="relative z-10 max-w-5xl space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <DifficultyBadge level={project.level} size="md" showBars={true} showIcon={true} />

            <span className="px-3 py-1 rounded-lg bg-[#1e1510] border border-[#f27d26]/40 text-[#f27d26] text-[10px] font-bold uppercase tracking-wider">
              {project.category}
            </span>

            <span className="text-xs font-mono text-[#a0a0a0] flex items-center gap-1 bg-[#141414] px-2.5 py-1 rounded-full border border-[#262626]">
              <Cpu className="w-3.5 h-3.5 text-[#f27d26]" />
              {project.boardRequired}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            {project.title}
          </h1>

          {project.subtitle && (
            <p className="text-sm sm:text-lg text-[#f27d26] font-medium leading-relaxed">
              {project.subtitle}
            </p>
          )}

          <p className="text-xs sm:text-base text-[#b0b0b0] leading-relaxed max-w-4xl">
            {project.overview}
          </p>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3">
            <div className="p-3 rounded-xl bg-[#141414]/90 border border-[#2a2a2a]">
              <span className="text-[10px] uppercase font-bold text-[#777777] block">Tempo Médio:</span>
              <span className="text-sm sm:text-base font-bold text-white font-mono flex items-center gap-1 mt-0.5">
                <Clock className="w-4 h-4 text-[#f27d26]" />
                {project.duration}
              </span>
            </div>

            <div className="p-3 rounded-xl bg-[#141414]/90 border border-[#2a2a2a]">
              <span className="text-[10px] uppercase font-bold text-[#777777] block">Custo Estimado:</span>
              <span className="text-sm sm:text-base font-bold text-emerald-400 font-mono flex items-center gap-1 mt-0.5">
                <DollarSign className="w-4 h-4 text-emerald-400" />
                {project.cost}
              </span>
            </div>

            <div className="p-3 rounded-xl bg-[#141414]/90 border border-[#2a2a2a]">
              <span className="text-[10px] uppercase font-bold text-[#777777] block">Componentes (BOM):</span>
              <span className="text-sm sm:text-base font-bold text-white font-mono flex items-center gap-1 mt-0.5">
                <Layers className="w-4 h-4 text-[#f27d26]" />
                {project.bom.length} itens
              </span>
            </div>

            <div className="p-3 rounded-xl bg-[#141414]/90 border border-[#2a2a2a]">
              <span className="text-[10px] uppercase font-bold text-[#777777] block">Seu Progresso:</span>
              <span className="text-sm sm:text-base font-bold text-[#f27d26] font-mono flex items-center gap-1 mt-0.5">
                <ShieldCheck className="w-4 h-4 text-[#f27d26]" />
                {completedStepsCount}/{project.steps.length} ({progressPercent}%)
              </span>
            </div>
          </div>

          {/* Capabilities if ESP32 */}
          {project.esp32Capabilities && project.esp32Capabilities.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span className="text-[10px] uppercase font-bold text-[#777777]">Módulos de Hardware Ativados:</span>
              {project.esp32Capabilities.map((cap, i) => (
                <span key={i} className="text-[11px] px-2.5 py-0.5 rounded-lg bg-[#191919] border border-[#2e2e2e] text-[#d8d8d8] font-mono flex items-center gap-1">
                  <Zap className="w-3 h-3 text-[#f27d26]" />
                  {cap}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Interactive Navigation Tabs */}
      <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-[#0e0e0e] border border-[#222222] overflow-x-auto scrollbar-none w-full max-w-full">
        {[
          { id: 'simulator', label: '1. Simulador & Bancada Virtual', icon: <Activity className="w-4 h-4" /> },
          { id: 'wiring', label: '2. Pinagem & Diagrama de Fiação', icon: <Zap className="w-4 h-4" /> },
          { id: 'code', label: '3. Código Fonte & Firmware IDE', icon: <FileCode2 className="w-4 h-4" /> },
          { id: 'bom', label: '4. Lista de Materiais & Orçamento', icon: <Layers className="w-4 h-4" /> },
          { id: 'steps', label: '5. Guia de Montagem Passo a Passo', icon: <ShieldCheck className="w-4 h-4" /> },
          { id: 'challenges', label: '6. Desafios & Expansões', icon: <Sparkles className="w-4 h-4" /> },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
              activeTab === tab.id
                ? 'bg-[#1e1e1e] text-[#f27d26] border border-[#f27d26]/40 shadow-lg shadow-[#f27d26]/10'
                : 'text-[#888888] hover:text-white hover:bg-[#141414]'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: VIRTUAL SIMULATOR & TEST BENCH */}
      {activeTab === 'simulator' && (
        <div className="space-y-6 min-w-0 max-w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            
            {/* Left Column: Interactive Controls */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl bg-[#0c0c0c] border border-[#242424] p-5 space-y-5 shadow-xl">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <SlidersHorizontal className="w-4 h-4 text-[#f27d26]" />
                    Controles de Estímulo do Circuito
                  </h3>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                    simRunning ? 'bg-emerald-950/50 text-emerald-400 border border-emerald-500/40' : 'bg-zinc-800 text-zinc-400'
                  }`}>
                    {simRunning ? '● Executando' : '⏸ Pausado'}
                  </span>
                </div>

                <p className="text-xs text-[#888888] leading-relaxed">
                  Interaja com os sensores virtuais abaixo para injetar sinais e observar a resposta do firmware no Monitor Serial ao lado.
                </p>

                {/* Slider Control */}
                <div className="space-y-2 p-3.5 rounded-xl bg-[#141414] border border-[#222222]">
                  <div className="flex justify-between text-xs">
                    <span className="text-[#999999] font-medium">Parâmetro de Entrada (Sensor / Sinal):</span>
                    <span className="font-mono font-bold text-[#f27d26]">{simInputVal} unidades</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={simInputVal}
                    onChange={(e) => setSimInputVal(parseInt(e.target.value, 10))}
                    className="w-full accent-[#f27d26] cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-[#666666] font-mono">
                    <span>Mín (0)</span>
                    <span>Nominal (50)</span>
                    <span>Máx (100)</span>
                  </div>
                </div>

                {/* Hardware Interrupt Trigger Button */}
                <div className="space-y-2">
                  <button
                    onClick={triggerSimEvent}
                    className={`w-full py-3.5 px-4 rounded-xl font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-xl ${
                      simTriggered
                        ? 'bg-rose-500 text-white scale-98'
                        : 'bg-gradient-to-r from-[#f27d26] to-[#e06810] hover:from-[#ff8c3a] hover:to-[#f27d26] text-black hover:scale-[1.01]'
                    }`}
                  >
                    <Zap className="w-4 h-4" />
                    {project.id.includes('cam') ? 'Disparar Sensor PIR (Movimento)' :
                     project.id.includes('walkie') ? 'Pressionar Botão PTT de Voz' :
                     project.id.includes('lamp') ? 'Enviar Comando Bluetooth SPP' :
                     'Disparar Interrupção de Hardware (GPIO INT)'}
                  </button>
                  <span className="text-[10px] text-[#666666] text-center block">
                    Gera interrupção de hardware e dispara rotina `attachInterrupt()`
                  </span>
                </div>

                {/* State Diagnostic Pills */}
                <div className="pt-3 border-t border-[#1e1e1e] grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded-lg bg-[#141414] border border-[#222222]">
                    <span className="text-[10px] text-[#777777] block uppercase">Tensão VCC:</span>
                    <span className="font-mono font-bold text-emerald-400">3.31V Estável</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#141414] border border-[#222222]">
                    <span className="text-[10px] text-[#777777] block uppercase">Uso de Memória:</span>
                    <span className="font-mono font-bold text-white">41.8 KB / 320 KB</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Virtual Serial Monitor */}
            <div className="lg:col-span-7 space-y-4">
              <div className="rounded-2xl bg-[#050505] border border-[#242424] overflow-hidden shadow-2xl flex flex-col h-[420px]">
                
                {/* Serial Bar Header */}
                <div className="p-3.5 bg-[#121212] border-b border-[#242424] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-[#f27d26]" />
                    <span className="text-xs font-mono font-bold text-white">
                      Monitor Serial Virtual (COM3 @ 115200 baud)
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSimRunning(!simRunning)}
                      className="p-1.5 rounded-lg bg-[#1c1c1c] hover:bg-[#262626] text-xs font-mono text-[#cccccc] border border-[#333333]"
                      title={simRunning ? 'Pausar fluxo' : 'Continuar fluxo'}
                    >
                      {simRunning ? 'Pausar' : 'Iniciar'}
                    </button>
                    <button
                      onClick={() => setSimLogs([])}
                      className="p-1.5 rounded-lg bg-[#1c1c1c] hover:bg-[#262626] text-xs font-mono text-[#cccccc] border border-[#333333]"
                      title="Limpar tela"
                    >
                      Limpar
                    </button>
                  </div>
                </div>

                {/* Terminal Screen */}
                <div
                  ref={terminalRef}
                  className="flex-1 p-4 font-mono text-xs overflow-y-auto space-y-1.5 scrollbar-thin bg-black"
                >
                  {simLogs.length === 0 ? (
                    <div className="text-[#555555] text-center pt-20">Nenhum dado serial recebido ainda...</div>
                  ) : (
                    simLogs.map((log, idx) => (
                      <div key={idx} className="flex items-start gap-2 leading-relaxed">
                        <span className="text-[#555555] shrink-0">[{log.time}]</span>
                        <span className={
                          log.type === 'warn' ? 'text-amber-400 font-bold' :
                          log.type === 'success' ? 'text-emerald-400 font-medium' :
                          'text-green-400/90'
                        }>
                          {log.text}
                        </span>
                      </div>
                    ))
                  )}
                </div>

                {/* Footer Send Command Line */}
                <div className="p-2.5 bg-[#0e0e0e] border-t border-[#1e1e1e] flex items-center gap-2 text-xs font-mono">
                  <span className="text-[#f27d26]">&gt;</span>
                  <input
                    type="text"
                    placeholder="Digite um comando AT ou string serial e aperte Enter..."
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && e.currentTarget.value) {
                        const val = e.currentTarget.value;
                        const now = new Date().toTimeString().split(' ')[0];
                        setSimLogs((prev) => [
                          ...prev,
                          { time: now, text: `> TX: ${val}`, type: 'info' },
                          { time: now, text: `< RX: OK (${val} executado)`, type: 'success' },
                        ]);
                        e.currentTarget.value = '';
                      }
                    }}
                    className="flex-1 bg-transparent text-white focus:outline-none placeholder:text-[#555555]"
                  />
                  <span className="text-[10px] text-[#666666]">CR/LF</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* TAB 2: WIRING & PINOUT */}
      {activeTab === 'wiring' && (
        <div className="space-y-6 min-w-0 max-w-full">
          {/* Interactive Circuit Schematic Banner Card */}
          <div 
            onClick={() => setIsSchematicModalOpen(true)}
            className="group relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#1b140e] via-[#141414] to-[#0c0c0c] border border-[#f27d26]/40 p-5 cursor-pointer hover:border-[#f27d26] transition-all shadow-xl hover:shadow-2xl hover:shadow-[#f27d26]/10"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-10">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#f27d26] to-[#d06010] flex items-center justify-center text-black font-black shadow-lg shadow-[#f27d26]/20 group-hover:scale-105 transition-transform shrink-0">
                  <Zap className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-white group-hover:text-[#f27d26] transition-colors">
                      Esquema Esquemático & Diagrama de Fiação Interativo
                    </h3>
                    <span className="text-[10px] bg-[#f27d26]/20 text-[#f27d26] font-mono px-2 py-0.5 rounded font-bold border border-[#f27d26]/30 uppercase">
                      Zoom & Pan
                    </span>
                  </div>
                  <p className="text-xs text-[#999999] mt-0.5">
                    Visualize o circuito completo em alta resolução, rastreie trilhas elétricas com fluxo ativo e utilize o checklist de montagem na bancada.
                  </p>
                </div>
              </div>

              <button
                type="button"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#f27d26] text-black font-extrabold text-xs uppercase tracking-wider group-hover:bg-[#ff8c3a] transition-all shadow-md shrink-0"
              >
                <Maximize2 className="w-4 h-4" />
                <span>Abrir Esquema Zoomable</span>
              </button>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#242424] space-y-4 shadow-xl">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Zap className="w-4 h-4 text-[#f27d26]" />
                  Diagrama Esquemático & Mapeamento de Fios
                </h3>
                <p className="text-xs text-[#888888]">
                  Clique em qualquer conexão para filtrar ou conferir o papel de cada pino.
                </p>
              </div>
              <span className="text-xs font-mono font-bold text-white bg-[#151515] px-3 py-1 rounded-lg border border-[#2e2e2e]">
                Placa Alvo: {project.boardRequired}
              </span>
            </div>

            {/* Interactive Cards for Connections */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-2">
              {project.wiring.map((wire, idx) => {
                const isSelected = selectedWireHighlight === wire.pin;
                return (
                  <div
                    key={idx}
                    onClick={() => setSelectedWireHighlight(isSelected ? null : wire.pin)}
                    className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                      isSelected
                        ? 'bg-[#22160d] border-[#f27d26] shadow-lg shadow-[#f27d26]/10'
                        : 'bg-[#121212] border-[#222222] hover:border-[#383838]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-extrabold text-white bg-[#1c1c1c] px-2.5 py-1 rounded-md border border-[#333333]">
                        {wire.pin}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <span 
                          className="w-3 h-3 rounded-full inline-block border border-white/20"
                          style={{
                            backgroundColor: 
                              wire.wireColor.toLowerCase().includes('vermelho') ? '#ef4444' :
                              wire.wireColor.toLowerCase().includes('preto') ? '#27272a' :
                              wire.wireColor.toLowerCase().includes('amarelo') ? '#eab308' :
                              wire.wireColor.toLowerCase().includes('azul') ? '#3b82f6' :
                              wire.wireColor.toLowerCase().includes('verde') ? '#22c55e' :
                              wire.wireColor.toLowerCase().includes('laranja') ? '#f97316' : '#ffffff'
                          }}
                        />
                        <span className="text-xs text-[#888888]">{wire.wireColor}</span>
                      </div>
                    </div>

                    <div>
                      <div className="text-xs font-bold text-white flex items-center gap-1.5">
                        <ArrowLeft className="w-3.5 h-3.5 text-[#f27d26] rotate-180" />
                        {wire.target}
                      </div>
                      <p className="text-[11px] text-[#777777] mt-1">{wire.function}</p>
                      {wire.note && (
                        <p className="text-[10px] text-amber-400/90 mt-1 italic">* {wire.note}</p>
                      )}
                    </div>

                    <div className="flex justify-between items-center pt-2 border-t border-[#1c1c1c] text-[10px]">
                      <span className="text-[#666666]">Nível Lógico:</span>
                      <span className={`font-mono font-bold px-2 py-0.5 rounded ${
                        wire.voltage === '5V' ? 'text-red-400 bg-red-950/40' :
                        wire.voltage === '3.3V' ? 'text-emerald-400 bg-emerald-950/40' :
                        wire.voltage === 'GND' ? 'text-zinc-400 bg-zinc-900' :
                        'text-[#f27d26] bg-[#22160e]'
                      }`}>
                        {wire.voltage}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Complete Pinout Table */}
            <div className="mt-4 overflow-x-auto max-w-full rounded-xl border border-[#222222] scrollbar-thin">
              <table className="w-full text-left text-xs text-[#cccccc] bg-[#070707] min-w-[500px]">
                <thead className="bg-[#141414] text-[#888888] font-bold border-b border-[#222222] uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="p-3.5">Origem (Pino)</th>
                    <th className="p-3.5">Destino (Componente)</th>
                    <th className="p-3.5">Cor Recomendada</th>
                    <th className="p-3.5">Tensão</th>
                    <th className="p-3.5">Observações de Montagem</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#181818] font-mono text-[11px]">
                  {project.wiring.map((w, i) => (
                    <tr key={i} className="hover:bg-[#121212] transition-colors">
                      <td className="p-3.5 font-bold text-white">{w.pin}</td>
                      <td className="p-3.5 text-[#f27d26] font-sans font-semibold">{w.target}</td>
                      <td className="p-3.5 text-[#999999] font-sans">{w.wireColor}</td>
                      <td className="p-3.5">
                        <span className="px-2 py-0.5 rounded text-[10px] bg-[#181818] border border-[#2e2e2e]">
                          {w.voltage}
                        </span>
                      </td>
                      <td className="p-3.5 text-[#888888] font-sans">
                        {w.function} {w.note ? `— ${w.note}` : ''}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: CODE WORKSPACE */}
      {activeTab === 'code' && (
        <div className="space-y-4 min-w-0 max-w-full">
          <div className="rounded-2xl bg-[#0c0c0c] border border-[#242424] p-5 space-y-4 shadow-xl">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <FileCode2 className="w-4 h-4 text-[#f27d26]" />
                  Código Fonte Firmware ({project.codeLanguage.toUpperCase()})
                </h3>
                <p className="text-xs text-[#888888]">
                  Testado e pronto para compilar na Arduino IDE, PlatformIO ou VS Code.
                </p>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  onClick={handleCopyCode}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#161616] hover:bg-[#222222] border border-[#333333] text-xs font-semibold text-white transition-all shadow-md"
                >
                  {copiedCode ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span className="text-emerald-400">Copiado!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#f27d26]" />
                      <span>Copiar Código</span>
                    </>
                  )}
                </button>

                <button
                  onClick={handleDownloadIno}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#f27d26] hover:bg-[#ff8c3a] text-black font-extrabold text-xs uppercase tracking-wider transition-all shadow-md"
                >
                  <Download className="w-4 h-4" />
                  <span>Baixar .INO</span>
                </button>
              </div>
            </div>

            {/* Libraries Requirements Pill Box */}
            <div className="p-4 rounded-xl bg-[#121212] border border-[#222222] flex flex-wrap items-center gap-2 text-xs">
              <span className="text-[#777777] font-bold text-[10px] uppercase">Bibliotecas Exigidas:</span>
              {project.libraries.map((lib, i) => (
                <span key={i} className="px-2.5 py-1 rounded-md bg-[#181818] border border-[#2e2e2e] text-[#e0e0e0] font-mono text-[11px]">
                  {lib}
                </span>
              ))}
            </div>

            {/* Code Box with Line Numbers look */}
            <div className="rounded-xl bg-[#040404] p-4 border border-[#222222] font-mono text-xs text-green-400 max-h-[550px] overflow-y-auto overflow-x-auto max-w-full scrollbar-thin">
              <pre className="overflow-x-auto max-w-full">
                <code>{project.code}</code>
              </pre>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: BOM (BILL OF MATERIALS) & BUDGET */}
      {activeTab === 'bom' && (
        <div className="space-y-5 min-w-0 max-w-full">
          <div className="rounded-2xl bg-[#0c0c0c] border border-[#242424] p-5 sm:p-6 space-y-5 shadow-xl">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#f27d26]" />
                  Lista de Materiais (Bill of Materials)
                </h3>
                <p className="text-xs text-[#888888]">
                  Marque os componentes que você já tem na bancada para calcular o que falta adquirir.
                </p>
              </div>

              <div className="text-right">
                <span className="text-xs text-[#777777] block">Faixa de Custo:</span>
                <span className="text-lg font-black text-[#f27d26] font-mono">{project.cost}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {project.bom.map((item, idx) => {
                const isChecked = !!checkedBom[`bom-${idx}`];
                return (
                  <div
                    key={idx}
                    onClick={() => toggleBomItem(idx)}
                    className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      isChecked
                        ? 'bg-[#121814] border-emerald-500/40 text-emerald-300'
                        : 'bg-[#121212] border-[#222222] hover:border-[#383838]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {isChecked ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                      ) : (
                        <Circle className="w-5 h-5 text-[#555555] shrink-0" />
                      )}
                      <div className="min-w-0">
                        <div className={`text-xs sm:text-sm font-bold truncate ${isChecked ? 'line-through text-[#666666]' : 'text-white'}`}>
                          {item.quantity}x {item.item}
                        </div>
                        <div className="text-[11px] text-[#777777] truncate">{item.purpose}</div>
                      </div>
                    </div>
                    <span className="text-xs font-mono font-bold text-[#f27d26] shrink-0">{item.approxCost}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: STEP BY STEP ASSEMBLY GUIDE */}
      {activeTab === 'steps' && (
        <div className="space-y-4 min-w-0 max-w-full">
          {/* Visual Breadboard Assembly Banner */}
          <div 
            onClick={() => setIsSchematicModalOpen(true)}
            className="group relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#1e150d] via-[#141414] to-[#0c0c0c] border border-[#f27d26]/50 p-5 cursor-pointer hover:border-[#f27d26] transition-all shadow-xl hover:shadow-2xl hover:shadow-[#f27d26]/10"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-10">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#f27d26] to-[#d06010] flex items-center justify-center text-black font-black shadow-lg shadow-[#f27d26]/20 group-hover:scale-105 transition-transform shrink-0">
                  <Layers className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-white group-hover:text-[#f27d26] transition-colors">
                      Montagem Visual na Protoboard & Esquema Interativo
                    </h3>
                    <span className="text-[10px] bg-[#f27d26]/20 text-[#f27d26] font-mono px-2 py-0.5 rounded font-bold border border-[#f27d26]/30 uppercase">
                      Guia Ilustrado
                    </span>
                  </div>
                  <p className="text-xs text-[#999999] mt-0.5">
                    Veja a ilustração de cada componente encaixado nos furos da protoboard com código de cores dos jumpers e passos de montagem.
                  </p>
                </div>
              </div>

              <button
                type="button"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#f27d26] text-black font-extrabold text-xs uppercase tracking-wider group-hover:bg-[#ff8c3a] transition-all shadow-md shrink-0"
              >
                <Maximize2 className="w-4 h-4" />
                <span>Abrir Guia Visual</span>
              </button>
            </div>
          </div>

          <div className="rounded-2xl bg-[#0c0c0c] border border-[#242424] p-5 sm:p-6 space-y-4 shadow-xl">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#f27d26]" />
                  Roteiro de Montagem & Checklist de Bancada
                </h3>
                <p className="text-xs text-[#888888]">
                  Conclua cada etapa e marque o checkbox para salvar seu progresso.
                </p>
              </div>

              <div className="text-xs font-mono text-[#f27d26] font-bold bg-[#151515] px-3 py-1.5 rounded-lg border border-[#2a2a2a]">
                {completedStepsCount} de {project.steps.length} concluídos ({progressPercent}%)
              </div>
            </div>

            <div className="space-y-3 pt-2">
              {project.steps.map((step, idx) => {
                const isChecked = !!checkedSteps[`step-${idx}`];
                const stepIcons = ['🔌', '📟', '🧶', '⚡', '🌟'];
                const stepIcon = stepIcons[idx % stepIcons.length];

                return (
                  <div
                    key={idx}
                    onClick={() => toggleStep(idx)}
                    className={`p-5 rounded-xl border transition-all cursor-pointer space-y-3 ${
                      isChecked
                        ? 'bg-[#101712] border-emerald-500/40 text-emerald-300'
                        : 'bg-[#121212] border-[#222222] hover:border-[#383838]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className={`w-7 h-7 rounded-lg font-bold text-xs flex items-center justify-center shrink-0 ${
                          isChecked ? 'bg-emerald-500 text-black' : 'bg-[#f27d26] text-black'
                        }`}>
                          {idx + 1}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="text-base">{stepIcon}</span>
                          <h4 className={`text-sm font-bold ${isChecked ? 'line-through text-[#888888]' : 'text-white'}`}>
                            {step.title}
                          </h4>
                        </div>
                      </div>

                      {isChecked ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                      ) : (
                        <Circle className="w-5 h-5 text-[#555555] shrink-0" />
                      )}
                    </div>

                    <p className="text-xs sm:text-sm text-[#a0a0a0] leading-relaxed pl-9">
                      {step.desc}
                    </p>

                    <div className="pl-9 flex flex-wrap items-center justify-between gap-2 pt-1">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setIsSchematicModalOpen(true);
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#181818] hover:bg-[#222222] border border-[#2e2e2e] text-[#cccccc] hover:text-[#f27d26] text-xs transition-all font-mono"
                      >
                        <Zap className="w-3.5 h-3.5 text-[#f27d26]" />
                        <span>Ver Ilustração no Esquema</span>
                      </button>

                      {isChecked && (
                        <span className="text-[11px] font-bold text-emerald-400 flex items-center gap-1">
                          <Check className="w-3.5 h-3.5" />
                          Etapa Concluída
                        </span>
                      )}
                    </div>

                    {step.warning && (
                      <div className="ml-9 p-3 rounded-lg bg-[#1a140f] border border-[#f27d26]/40 text-amber-300 text-xs flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 text-[#f27d26] shrink-0 mt-0.5" />
                        <span>{step.warning}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: CHALLENGES & UPGRADES */}
      {activeTab === 'challenges' && (
        <div className="space-y-4 min-w-0 max-w-full">
          <div className="rounded-2xl bg-[#0c0c0c] border border-[#242424] p-5 sm:p-6 space-y-4 shadow-xl">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#f27d26]" />
              Desafios Maker de Expansão (Próximos Níveis)
            </h3>
            <p className="text-xs text-[#888888]">
              Finalizou a montagem básica? Desafie-se a implementar essas melhorias arquiteturais.
            </p>

            <div className="space-y-3 pt-2">
              {(project.challenges || []).map((chal, i) => (
                <div key={i} className="p-4 rounded-xl bg-[#121212] border border-[#222222] flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-[#20150e] border border-[#f27d26]/50 text-[#f27d26] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span className="text-xs sm:text-sm text-[#e0e0e0] font-medium leading-relaxed">
                      {chal}
                    </span>
                  </div>

                  <button
                    onClick={() => openMentorWithContext(`Como implementar o desafio "${chal}" no projeto "${project.title}"? Por favor, mostre os trechos de código C++ necessários.`)}
                    className="shrink-0 px-3 py-1.5 rounded-lg bg-[#1c1c1c] hover:bg-[#282828] text-[#f27d26] font-bold text-[11px] uppercase border border-[#333333] transition-all"
                  >
                    Dicas no Mentor IA
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Footer Navigation to other projects */}
      <div className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#222222] flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="text-center sm:text-left">
          <h4 className="text-sm font-bold text-white">Quer explorar outro projeto?</h4>
          <p className="text-xs text-[#777777]">Retorne à galeria completa com dezenas de montagens práticas para todos os níveis.</p>
        </div>

        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#f27d26] hover:bg-[#ff8c3a] text-black font-extrabold text-xs uppercase tracking-wider transition-all shadow-md"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar para Galeria de Projetos
        </button>
      </div>

      {/* Circuit Schematic Zoomable Modal */}
      <CircuitSchematicModal
        isOpen={isSchematicModalOpen}
        onClose={() => setIsSchematicModalOpen(false)}
        project={project}
        openMentorWithContext={openMentorWithContext}
      />

    </div>
  );
};
