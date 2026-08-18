import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  X, 
  Send, 
  Sparkles, 
  Flame, 
  Terminal, 
  Wrench, 
  Copy, 
  Check, 
  AlertTriangle,
  RotateCcw,
  Zap,
  Cpu,
  CheckCircle2,
  Code2,
  Grid,
  ExternalLink,
  Layers,
  ListOrdered
} from 'lucide-react';
import { ChatMessage } from '../types';
import { UnifiedProject } from './ProjectDetailPage';
import { CircuitSchematicModal } from './CircuitSchematicModal';
import { parseCircuitFromAiResponse } from '../utils/circuitParser';

interface AiMentorModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialContext?: string;
  initialMode?: 'chat' | 'debug' | 'project';
  onOpenProjectDetail?: (project: UnifiedProject) => void;
}

/**
 * Custom High-Quality Markdown Renderer with Syntax Highlighting & Code Copying
 */
const FormattedMessage: React.FC<{ 
  content: string; 
  isUser: boolean; 
  onOpenCircuitSchematic?: (project: UnifiedProject) => void;
  onOpenWorkspaceProject?: (project: UnifiedProject) => void;
}> = ({ content, isUser, onOpenCircuitSchematic, onOpenWorkspaceProject }) => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopyCode = (code: string, idx: number) => {
    navigator.clipboard.writeText(code);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  if (isUser) {
    return <div className="text-xs sm:text-sm font-semibold">{content}</div>;
  }

  // Check if content has circuit / pinout details to offer the Visual Circuit Assembly Card
  const hasCircuitKeywords = 
    content.includes('|') || 
    content.toLowerCase().includes('pinout') || 
    content.toLowerCase().includes('esquema') || 
    content.toLowerCase().includes('como ligar') || 
    content.toLowerCase().includes('como conectar') || 
    content.toLowerCase().includes('montar circuito') ||
    content.toLowerCase().includes('vcc') ||
    content.toLowerCase().includes('gnd') ||
    content.toLowerCase().includes('gpio');

  const parsedProject = hasCircuitKeywords ? parseCircuitFromAiResponse(content) : null;

  // Split content by code blocks (```lang ... ```)
  const parts = content.split(/(```[\s\S]*?```)/g);

  return (
    <div className="space-y-3 text-xs sm:text-sm text-[#e0e0e0] leading-relaxed">
      
      {/* Visual Circuit Assembly Callout Card if circuit detected */}
      {parsedProject && parsedProject.wiring.length > 0 && onOpenCircuitSchematic && (
        <div className="my-3 p-3.5 sm:p-4 rounded-xl bg-gradient-to-r from-[#1e150d] via-[#141414] to-[#0c0c0c] border border-[#f27d26]/50 shadow-lg space-y-3">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#f27d26] flex items-center justify-center text-black font-black shrink-0 shadow-md">
                <Zap className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h4 className="font-bold text-white text-xs sm:text-sm">
                    Montagem Visual do Circuito & Esquema IA
                  </h4>
                  <span className="text-[9px] font-mono bg-[#f27d26]/20 text-[#f27d26] px-1.5 py-0.5 rounded font-bold uppercase border border-[#f27d26]/30">
                    {parsedProject.boardRequired}
                  </span>
                </div>
                <p className="text-[11px] text-[#888888]">
                  {parsedProject.wiring.length} conexões e pinos mapeados automaticamente.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => onOpenCircuitSchematic(parsedProject)}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#f27d26] hover:bg-[#ff8c3a] text-black font-extrabold text-[11px] uppercase tracking-wider transition-all shadow-md"
              >
                <Grid className="w-3.5 h-3.5" />
                <span>Ver Montagem na Protoboard</span>
              </button>

              {onOpenWorkspaceProject && (
                <button
                  type="button"
                  onClick={() => onOpenWorkspaceProject(parsedProject)}
                  className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#1a1a1a] hover:bg-[#252525] border border-[#333333] text-[#cccccc] hover:text-white text-[11px] font-bold transition-all"
                  title="Abrir no Simulador e Workspace"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span className="hidden md:inline">Workspace</span>
                </button>
              )}
            </div>
          </div>

          {/* Quick Wiring Pill Badges */}
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            {parsedProject.wiring.slice(0, 5).map((w, wIdx) => (
              <span 
                key={wIdx} 
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono bg-[#141414] border border-[#2a2a2a] text-[#cccccc]"
              >
                <span 
                  className="w-2 h-2 rounded-full inline-block"
                  style={{
                    backgroundColor: 
                      w.wireColor.toLowerCase().includes('vermelho') ? '#ef4444' :
                      w.wireColor.toLowerCase().includes('preto') ? '#52525b' :
                      w.wireColor.toLowerCase().includes('amarelo') ? '#facc15' :
                      w.wireColor.toLowerCase().includes('azul') ? '#38bdf8' :
                      w.wireColor.toLowerCase().includes('verde') ? '#22c55e' : '#f97316'
                  }}
                />
                <span className="font-bold text-[#f27d26]">{w.target}</span>
                <span className="text-[#555555]">➔</span>
                <span className="text-white">{w.pin}</span>
              </span>
            ))}
            {parsedProject.wiring.length > 5 && (
              <span className="text-[10px] text-[#777777] font-mono">
                +{parsedProject.wiring.length - 5} fios
              </span>
            )}
          </div>
        </div>
      )}

      {parts.map((part, idx) => {
        if (part.startsWith('```') && part.endsWith('```')) {
          const lines = part.slice(3, -3).trim().split('\n');
          const firstLine = lines[0].trim();
          const hasLang = /^[a-zA-Z0-9_-]+$/.test(firstLine);
          const lang = hasLang ? firstLine : 'cpp';
          const codeBody = hasLang ? lines.slice(1).join('\n') : lines.join('\n');

          return (
            <div key={idx} className="my-3 rounded-xl overflow-hidden border border-[#333333] bg-[#0c0c0c] shadow-lg">
              <div className="flex items-center justify-between px-3 py-1.5 bg-[#181818] border-b border-[#2a2a2a] text-[11px] font-mono text-[#888888]">
                <span className="flex items-center gap-1.5 text-[#f27d26] font-bold uppercase text-[10px]">
                  <Code2 className="w-3.5 h-3.5" />
                  {lang}
                </span>
                <button
                  onClick={() => handleCopyCode(codeBody, idx)}
                  className="flex items-center gap-1 hover:text-white transition-colors bg-[#222222] hover:bg-[#333333] px-2 py-0.5 rounded text-[10px]"
                  title="Copiar Código"
                >
                  {copiedIndex === idx ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span className="text-emerald-400 font-bold">Copiado!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="p-3 overflow-x-auto text-[11px] sm:text-xs font-mono text-emerald-400 leading-relaxed scrollbar-thin">
                <code>{codeBody}</code>
              </pre>
            </div>
          );
        }

        // Render plain text and markdown paragraphs / lists / headings
        return (
          <div key={idx} className="space-y-2">
            {part.split('\n\n').map((paragraph, pIdx) => {
              const trimmed = paragraph.trim();
              if (!trimmed) return null;

              // Headings
              if (trimmed.startsWith('### ')) {
                return (
                  <h3 key={pIdx} className="text-sm sm:text-base font-bold text-white tracking-tight text-[#f27d26] pt-1">
                    {trimmed.replace(/^###\s+/, '')}
                  </h3>
                );
              }
              if (trimmed.startsWith('#### ')) {
                return (
                  <h4 key={pIdx} className="text-xs sm:text-sm font-bold text-white tracking-tight pt-1">
                    {trimmed.replace(/^####\s+/, '')}
                  </h4>
                );
              }

              // Table detection
              if (trimmed.includes('|') && trimmed.includes('\n|')) {
                const tableLines = trimmed.split('\n').filter((l) => l.trim().startsWith('|'));
                if (tableLines.length >= 2) {
                  const headers = tableLines[0]
                    .split('|')
                    .map((c) => c.trim())
                    .filter(Boolean);
                  const rows = tableLines.slice(2).map((row) =>
                    row
                      .split('|')
                      .map((c) => c.trim())
                      .filter(Boolean)
                  );

                  return (
                    <div key={pIdx} className="my-3 overflow-x-auto rounded-xl border border-[#2a2a2a] bg-[#0c0c0c]">
                      <table className="w-full text-left text-[11px] sm:text-xs border-collapse">
                        <thead>
                          <tr className="bg-[#181818] border-b border-[#2a2a2a] text-[#f27d26] font-bold">
                            {headers.map((h, hIdx) => (
                              <th key={hIdx} className="p-2 sm:p-2.5">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#1e1e1e] font-mono">
                          {rows.map((r, rIdx) => (
                            <tr key={rIdx} className="hover:bg-white/[0.02]">
                              {r.map((cell, cIdx) => (
                                <td key={cIdx} className="p-2 sm:p-2.5 text-[#cccccc]">
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  );
                }
              }

              // Regular paragraph with bold text parsing
              return (
                <p key={pIdx} className="leading-relaxed text-[#d4d4d4]">
                  {trimmed.split('\n').map((line, lIdx) => (
                    <React.Fragment key={lIdx}>
                      {lIdx > 0 && <br />}
                      {line}
                    </React.Fragment>
                  ))}
                </p>
              );
            })}
          </div>
        );
      })}
    </div>
  );
};

export const AiMentorModal: React.FC<AiMentorModalProps> = ({
  isOpen,
  onClose,
  initialContext = '',
  initialMode = 'chat',
  onOpenProjectDetail,
}) => {
  const [activeMode, setActiveMode] = useState<'chat' | 'debug' | 'project'>(initialMode);
  
  // Circuit schematic modal state for AI generated projects
  const [activeSchematicProject, setActiveSchematicProject] = useState<UnifiedProject | null>(null);

  // Chat state
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: `Fala, Maker! ⚡ Sou o seu **Mentor Maker e Especialista em Prototipagem Eletrônica**. 

Estou aqui para te ajudar a transformar código em coisas físicas:
- **Montagem Visual de Circuitos**: Veja como ligar OLED, sensores, relés e servos passo a passo na protoboard!
- **Tirar dúvidas** sobre Arduino, ESP32, Raspberry Pi Pico e circuitos eletrônicos
- **Escrever código C++/Firmware** limpo, comentado e pronto para compilar
- **Diagnosticar erros** de compilação, problemas de upload ou circuitos queimando
- **Projetar circuitos do zero** para as suas ideias sob medida!

Qual circuito você quer montar hoje?`,
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Debug state
  const [debugBoard, setDebugBoard] = useState('ESP32 DevKit V1');
  const [debugError, setDebugError] = useState('');
  const [debugCode, setDebugCode] = useState('');

  // Project Generator state
  const [projDescription, setProjDescription] = useState('');
  const [projLevel, setProjLevel] = useState('Iniciante');
  const [projBoard, setProjBoard] = useState('ESP32 DevKit');
  const [projSensors, setProjSensors] = useState('');

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setActiveMode(initialMode);
      if (initialContext) {
        if (initialMode === 'debug') {
          setDebugError(initialContext);
        } else {
          setInputMessage(`Gostaria de saber como montar o circuito: ${initialContext}`);
        }
      }
    }
  }, [isOpen, initialContext, initialMode]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  if (!isOpen) return null;

  const handleSendMessage = async (customText?: string) => {
    const textToSend = customText || inputMessage;
    if (!textToSend.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: textToSend,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/mentor/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          context: initialContext || '',
          history: messages.map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      const data = await response.json();
      const replyContent = data.reply || data.diagnostic || data.projectPlan || 'Olá Maker! Como posso te ajudar com o seu circuito hoje?';

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        role: 'assistant',
        content: replyContent,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-err-${Date.now()}`,
          role: 'assistant',
          content: '⚡ **Mentor Maker:** Ocorreu uma oscilação na conexão, mas estou pronto! Verifique suas conexões de hardware (GND comum e alimentação 3.3V/5V) e me envie sua pergunta novamente.',
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRunDebug = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!debugError.trim() && !debugCode.trim()) return;

    setIsLoading(true);
    setActiveMode('chat');

    const debugPrompt = `[DEBUG DE CIRCUITO / FIRMWARE]
Placa utilizada: ${debugBoard}
Sintoma / Mensagem de Erro: ${debugError}
${debugCode ? `Código:\n\`\`\`cpp\n${debugCode}\n\`\`\`` : ''}`;

    const userMsg: ChatMessage = {
      id: `debug-${Date.now()}`,
      role: 'user',
      content: debugPrompt,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);

    try {
      const res = await fetch('/api/mentor/debug', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          errorCode: debugError,
          codeSnippet: debugCode,
          board: debugBoard,
        }),
      });
      const data = await res.json();
      const diagnosticReply = data.diagnostic || data.reply || data.analysis || 'Diagnóstico concluído.';

      setMessages((prev) => [
        ...prev,
        {
          id: `bot-debug-${Date.now()}`,
          role: 'assistant',
          content: diagnosticReply,
          timestamp: new Date(),
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          content: '⚠️ Erro ao executar diagnóstico automatizado. Verifique se os pinos GND estão conectados e envie a mensagem novamente.',
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateCustomProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projDescription.trim()) return;

    setIsLoading(true);
    setActiveMode('chat');

    const userMsg: ChatMessage = {
      id: `proj-${Date.now()}`,
      role: 'user',
      content: `[GERAR PROJETO SOB MEDIDA COM MONTAGEM DE CIRCUITO]
Objetivo: ${projDescription}
Nível: ${projLevel}
Placa: ${projBoard}
Sensores disponíveis: ${projSensors || 'O que você recomendar'}`,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);

    try {
      const res = await fetch('/api/mentor/generate-project', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          description: projDescription,
          level: projLevel,
          preferredBoard: projBoard,
          availableComponents: projSensors.split(',').map((s) => s.trim()).filter(Boolean),
        }),
      });
      const data = await res.json();
      const projectReply = data.projectPlan || data.project || data.reply || 'Plano de projeto gerado.';

      setMessages((prev) => [
        ...prev,
        {
          id: `bot-proj-${Date.now()}`,
          role: 'assistant',
          content: projectReply,
          timestamp: new Date(),
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          content: '⚠️ Falha ao criar o projeto com o Mentor. Tente novamente!',
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const quickChips = [
    'Como ligar um display OLED I2C no ESP32?',
    'Como montar o sensor ultrassônico HC-SR04 com divisor de tensão?',
    'Como ligar sensor de temperatura DHT22 com resistor pull-up?',
    'Como acionar um relé 5V com optoacoplador no ESP32?',
    'Por que meu ESP32 dá "Brownout detector was triggered"?',
    'Como usar millis() em vez de delay() para piscar 2 LEDs?',
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-4xl h-[96vh] sm:h-[90vh] bg-[#121215] border border-[#27272a] rounded-xl shadow-2xl flex flex-col overflow-hidden">
        
        {/* Modal Header */}
        <div className="bg-[#18181b] p-3 sm:p-4 border-b border-[#27272a] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-[#f27d26] flex items-center justify-center text-black font-black shrink-0">
              <Bot className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                <h3 className="font-semibold text-white text-sm sm:text-base tracking-tight truncate">Mentor Maker IA</h3>
                <span className="text-[10px] bg-[#121215] text-[#f27d26] border border-[#27272a] px-1.5 py-0.5 rounded font-semibold uppercase tracking-wider flex items-center gap-1">
                  <Zap className="w-2.5 h-2.5" /> ONLINE
                </span>
              </div>
              <p className="text-xs text-[#a1a1aa] truncate hidden xs:block">
                Montagem de circuitos, pinagem, diagramas e firmware C++
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              onClick={() => setMessages([messages[0]])}
              title="Limpar Conversa"
              className="p-1.5 sm:p-2 text-[#a1a1aa] hover:text-white rounded-lg bg-[#121215] hover:bg-[#202024] border border-[#27272a] transition-all text-xs flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden md:inline uppercase text-[10px] font-semibold">Limpar</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 sm:p-2 text-[#a1a1aa] hover:text-white rounded-lg bg-[#121215] hover:bg-[#202024] border border-[#27272a] transition-all"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modes Bar */}
        <div className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 bg-[#09090b] border-b border-[#27272a] text-xs overflow-x-auto scrollbar-none">
          <button
            onClick={() => setActiveMode('chat')}
            className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              activeMode === 'chat'
                ? 'bg-[#18181b] text-[#f27d26] border border-[#f27d26]/50'
                : 'text-[#a1a1aa] hover:text-white hover:bg-[#121215] border border-transparent'
            }`}
          >
            <Bot className="w-3.5 h-3.5" />
            <span>Chat & Circuitos</span>
          </button>
          <button
            onClick={() => setActiveMode('debug')}
            className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              activeMode === 'debug'
                ? 'bg-[#18181b] text-rose-400 border border-rose-500/50'
                : 'text-[#a1a1aa] hover:text-white hover:bg-[#121215] border border-transparent'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Diagnóstico de Erros</span>
          </button>
          <button
            onClick={() => setActiveMode('project')}
            className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              activeMode === 'project'
                ? 'bg-[#18181b] text-[#f27d26] border border-[#f27d26]/50'
                : 'text-[#a1a1aa] hover:text-white hover:bg-[#121215] border border-transparent'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Gerador de Projetos</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-hidden flex flex-col bg-[#09090b]">
          
          {/* TAB 1: ACTIVE CHAT */}
          {activeMode === 'chat' && (
            <div className="flex-1 flex flex-col overflow-hidden p-3 sm:p-4">
              
              {/* Messages Container */}
              <div className="flex-1 overflow-y-auto space-y-3.5 pr-1 scrollbar-thin">
                {messages.map((msg) => {
                  const isUser = msg.role === 'user';
                  return (
                    <div
                      key={msg.id}
                      className={`flex gap-2.5 sm:gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
                    >
                      {!isUser && (
                        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#18181b] border border-[#27272a] flex items-center justify-center shrink-0 text-[#f27d26]">
                          <Bot className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        </div>
                      )}
                      
                      <div
                        className={`max-w-[92%] sm:max-w-[88%] rounded-xl p-3 sm:p-4 text-xs sm:text-sm leading-relaxed break-words min-w-0 overflow-x-auto ${
                          isUser
                            ? 'bg-[#f27d26] text-black font-medium shadow-sm'
                            : 'bg-[#121215] border border-[#27272a] text-[#f4f4f5]'
                        }`}
                      >
                        <FormattedMessage 
                          content={msg.content} 
                          isUser={isUser}
                          onOpenCircuitSchematic={(proj) => setActiveSchematicProject(proj)}
                          onOpenWorkspaceProject={onOpenProjectDetail ? (proj) => {
                            onClose();
                            onOpenProjectDetail(proj);
                          } : undefined}
                        />
                      </div>
                    </div>
                  );
                })}

                {isLoading && (
                  <div className="flex gap-2.5 items-center text-xs text-[#a1a1aa] animate-pulse pl-1">
                    <div className="w-7 h-7 rounded-lg bg-[#18181b] border border-[#27272a] flex items-center justify-center text-[#f27d26]">
                      <Bot className="w-3.5 h-3.5 animate-spin" />
                    </div>
                    <span className="font-mono text-[11px]">Mentor Maker analisando hardware e código...</span>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              {/* Quick Prompt Chips */}
              <div className="py-2 flex items-center gap-1.5 overflow-x-auto scrollbar-none shrink-0 border-t border-[#27272a] mt-2">
                <span className="text-[10px] text-[#71717a] uppercase font-semibold shrink-0">Sugestões:</span>
                {quickChips.map((chip, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(chip)}
                    className="px-2.5 py-1 rounded-md bg-[#121215] hover:bg-[#18181b] border border-[#27272a] hover:border-[#3f3f46] text-xs text-[#a1a1aa] hover:text-white transition-all whitespace-nowrap shrink-0"
                  >
                    {chip}
                  </button>
                ))}
              </div>

              {/* Input Bar */}
              <div className="pt-2 shrink-0">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendMessage();
                  }}
                  className="flex items-center gap-2 bg-[#121215] border border-[#27272a] focus-within:border-[#f27d26] rounded-xl p-1.5 transition-all"
                >
                  <input
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    placeholder="Pergunte sobre ligações, componentes, pinagem ou código C++..."
                    className="flex-1 bg-transparent px-3 py-1.5 text-xs sm:text-sm text-white placeholder-[#71717a] focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={!inputMessage.trim() || isLoading}
                    className="p-2 rounded-lg bg-[#f27d26] hover:bg-[#ff8c3a] disabled:opacity-30 text-black font-bold transition-all shrink-0"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>

            </div>
          )}

          {/* TAB 2: HARDWARE & CODE DEBUGGER */}
          {activeMode === 'debug' && (
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
              <div className="bg-[#121215] border border-[#27272a] p-4 rounded-xl space-y-1">
                <h4 className="text-sm font-semibold text-white flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-rose-400" />
                  Diagnóstico de Hardware e Código
                </h4>
                <p className="text-xs text-[#a1a1aa]">
                  Cole o log de erro do compilador ou relate o sintoma elétrico para receber a solução e o diagrama de correção.
                </p>
              </div>

              <form onSubmit={handleRunDebug} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#a1a1aa] mb-1">Placa / Microcontrolador</label>
                    <select
                      value={debugBoard}
                      onChange={(e) => setDebugBoard(e.target.value)}
                      className="w-full bg-[#121215] border border-[#27272a] rounded-lg p-2.5 text-xs text-white focus:border-[#f27d26] focus:outline-none"
                    >
                      <option value="ESP32 DevKit V1 (30/38 pinos)">ESP32 DevKit V1</option>
                      <option value="Arduino Uno R3 (ATmega328P)">Arduino Uno R3</option>
                      <option value="Arduino Nano">Arduino Nano</option>
                      <option value="Raspberry Pi Pico (RP2040)">Raspberry Pi Pico</option>
                      <option value="STM32 Blue Pill">STM32 Blue Pill</option>
                      <option value="ESP8266 NodeMCU">ESP8266 NodeMCU</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#a1a1aa] mb-1">Sintoma ou Erro</label>
                    <input
                      type="text"
                      value={debugError}
                      onChange={(e) => setDebugError(e.target.value)}
                      placeholder="Ex: Brownout detector was triggered ou Display não liga"
                      className="w-full bg-[#121215] border border-[#27272a] rounded-lg p-2.5 text-xs text-white focus:border-[#f27d26] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#a1a1aa] mb-1">Código C++ (Opcional)</label>
                  <textarea
                    rows={6}
                    value={debugCode}
                    onChange={(e) => setDebugCode(e.target.value)}
                    placeholder="Cole seu código C++ aqui para o mentor analisar..."
                    className="w-full bg-[#121215] border border-[#27272a] rounded-lg p-3 text-xs font-mono text-emerald-400 focus:border-[#f27d26] focus:outline-none scrollbar-thin"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading || (!debugError.trim() && !debugCode.trim())}
                  className="w-full py-2.5 rounded-lg bg-[#f27d26] hover:bg-[#ff8c3a] text-black font-bold text-xs uppercase tracking-wider transition-all disabled:opacity-40 flex items-center justify-center gap-2"
                >
                  <Wrench className="w-4 h-4" />
                  <span>Analisar com IA</span>
                </button>
              </form>
            </div>
          )}

          {/* TAB 3: CUSTOM PROJECT GENERATOR */}
          {activeMode === 'project' && (
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
              <div className="bg-[#121215] border border-[#27272a] p-4 rounded-xl space-y-1">
                <h4 className="text-sm font-semibold text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#f27d26]" />
                  Gerador de Projetos Sob Medida
                </h4>
                <p className="text-xs text-[#a1a1aa]">
                  Descreva o que você quer construir e os componentes disponíveis. O Mentor IA criará o roteiro de montagem, lista de pinos e o código C++ completo.
                </p>
              </div>

              {/* Preset project shortcuts */}
              <div className="space-y-1.5">
                <span className="text-[11px] font-semibold text-[#71717a] uppercase tracking-wider">Ideias Rápidas:</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {[
                    { title: 'Estação Clima OLED', desc: 'ESP32 + Display OLED I2C + DHT22', prompt: 'Estação meteorológica que lê temperatura e umidade com DHT22 e mostra gráficos em tempo real no display OLED 0.96 I2C' },
                    { title: 'Radar Ultrassônico', desc: 'Arduino + HC-SR04 + Servo SG90', prompt: 'Sensor de estacionamento com sonar ultrassônico HC-SR04, servo motor SG90 fazendo varredura 180 graus e buzzer com bips proporcionais à distância' },
                    { title: 'Irrigador Inteligente', desc: 'ESP32 + Sensor Solo + Relé 5V', prompt: 'Sistema automático de irrigação com sensor capacitivo de solo e acionamento de bomba d água via módulo relé 5V com optoacoplador' },
                    { title: 'Alarme Antifurto PIR', desc: 'ESP32 + Sensor PIR + LED RGB', prompt: 'Alarme residencial com detecção de movimento por sensor PIR HC-SR501, buzzer sonoro e LED RGB com status' },
                  ].map((preset, pIdx) => (
                    <button
                      key={pIdx}
                      type="button"
                      onClick={() => {
                        setProjDescription(preset.prompt);
                        setProjBoard('ESP32 DevKit');
                        setProjSensors(preset.desc);
                      }}
                      className="text-left p-2.5 rounded-lg bg-[#121215] hover:bg-[#18181b] border border-[#27272a] hover:border-[#3f3f46] transition-all text-xs"
                    >
                      <div className="font-semibold text-white text-xs">{preset.title}</div>
                      <div className="text-[11px] text-[#71717a]">{preset.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              <form onSubmit={handleGenerateCustomProject} className="space-y-3 pt-1">
                <div>
                  <label className="block text-xs font-semibold text-[#a1a1aa] mb-1">O que você quer construir?</label>
                  <textarea
                    rows={3}
                    value={projDescription}
                    onChange={(e) => setProjDescription(e.target.value)}
                    placeholder="Ex: Um alimentador automático de pets acionado por botão com display OLED e servo motor..."
                    className="w-full bg-[#121212] border border-[#27272a] rounded-lg p-2.5 text-xs text-white focus:border-[#f27d26] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#a1a1aa] mb-1">Placa Principal</label>
                    <select
                      value={projBoard}
                      onChange={(e) => setProjBoard(e.target.value)}
                      className="w-full bg-[#121215] border border-[#27272a] rounded-lg p-2.5 text-xs text-white focus:border-[#f27d26] focus:outline-none"
                    >
                      <option value="ESP32 DevKit">ESP32 DevKit V1</option>
                      <option value="Arduino Uno">Arduino Uno R3</option>
                      <option value="Raspberry Pi Pico">Raspberry Pi Pico</option>
                      <option value="STM32 Blue Pill">STM32 Blue Pill</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#a1a1aa] mb-1">Nível de Dificuldade</label>
                    <select
                      value={projLevel}
                      onChange={(e) => setProjLevel(e.target.value)}
                      className="w-full bg-[#121215] border border-[#27272a] rounded-lg p-2.5 text-xs text-white focus:border-[#f27d26] focus:outline-none"
                    >
                      <option value="Iniciante">Iniciante</option>
                      <option value="Intermediário">Intermediário</option>
                      <option value="Avançado">Avançado</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#a1a1aa] mb-1">Componentes Disponíveis</label>
                    <input
                      type="text"
                      value={projSensors}
                      onChange={(e) => setProjSensors(e.target.value)}
                      placeholder="Ex: OLED, HC-SR04, DHT22, Relé"
                      className="w-full bg-[#121215] border border-[#27272a] rounded-lg p-2.5 text-xs text-white focus:border-[#f27d26] focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading || !projDescription.trim()}
                  className="w-full py-2.5 rounded-lg bg-[#f27d26] hover:bg-[#ff8c3a] text-black font-bold text-xs uppercase tracking-wider transition-all disabled:opacity-40 flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Gerar Projeto</span>
                </button>
              </form>
            </div>
          )}

        </div>

        {/* Dynamic Circuit Schematic Modal if triggered from AI Mentor */}
        {activeSchematicProject && (
          <CircuitSchematicModal
            isOpen={true}
            onClose={() => setActiveSchematicProject(null)}
            project={activeSchematicProject}
            openMentorWithContext={(ctx) => {
              setActiveSchematicProject(null);
              setActiveMode('chat');
              handleSendMessage(ctx);
            }}
          />
        )}

      </div>
    </div>
  );
};
