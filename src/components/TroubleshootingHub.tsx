import React, { useState } from 'react';
import { TROUBLESHOOTING_DATA } from '../data/troubleshootingData';
import { TroubleshootingIssue } from '../types';
import { 
  AlertTriangle, 
  Flame, 
  HelpCircle, 
  CheckCircle2, 
  AlertCircle, 
  Terminal, 
  Bot,
  Zap,
  ShieldAlert
} from 'lucide-react';

interface TroubleshootingHubProps {
  openMentorForDebug: (errorInfo?: string) => void;
  searchQuery: string;
}

export const TroubleshootingHub: React.FC<TroubleshootingHubProps> = ({
  openMentorForDebug,
  searchQuery,
}) => {
  const [selectedIssue, setSelectedIssue] = useState<TroubleshootingIssue>(TROUBLESHOOTING_DATA[0]);
  const [customErrorInput, setCustomErrorInput] = useState('');

  const filteredIssues = TROUBLESHOOTING_DATA.filter((item) => {
    return (
      searchQuery === '' ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.symptom.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.boardOrTopic.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  const handleCustomDebugSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customErrorInput.trim()) return;
    openMentorForDebug(customErrorInput);
  };

  return (
    <div className="space-y-8 animate-fadeIn w-full max-w-full overflow-hidden min-w-0">
      {/* Hero Banner */}
      <div className="rounded-xl bg-[#121215] border border-[#27272a] p-5 sm:p-7 transition-all">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#18181b] border border-[#27272a] text-[#f27d26] text-[11px] font-semibold uppercase tracking-wider mb-3">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Guia de Diagnóstico & Troubleshooting</span>
          </div>
          <h1 className="text-xl sm:text-3xl font-semibold text-white tracking-tight">
            Diagnóstico de Falhas, <span className="font-bold text-[#f27d26]">Erros & Soluções</span>
          </h1>
          <p className="mt-2 text-[#a1a1aa] text-xs sm:text-sm leading-relaxed">
            Soluções diretas para erros de compilação, problemas de upload via porta serial, reinicializações cíclicas (Brownout/Watchdog) e falhas em barramentos I2C/SPI.
          </p>
        </div>
      </div>

      {/* AI Quick Diagnostic Bar */}
      <div className="p-4 rounded-xl bg-[#121215] border border-[#27272a] min-w-0 max-w-full">
        <div className="flex items-center gap-2 text-[#f27d26] font-semibold text-xs mb-2.5">
          <Bot className="w-4 h-4 shrink-0" />
          <span>Não encontrou seu erro? Descreva ou cole o log para análise:</span>
        </div>
        <form onSubmit={handleCustomDebugSubmit} className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={customErrorInput}
            onChange={(e) => setCustomErrorInput(e.target.value)}
            placeholder="Ex: 'avrdude: stk500_recv(): programmer is not responding' ou 'ESP32 reiniciando com Brownout detector'"
            className="flex-1 min-w-0 bg-[#09090b] text-xs text-[#f4f4f5] placeholder-[#71717a] px-3.5 py-2 rounded-lg border border-[#27272a] focus:border-[#f27d26] focus:outline-none"
          />
          <button
            type="submit"
            className="bg-[#f27d26] hover:bg-[#ff8c3a] text-black font-bold px-4 py-2 rounded-lg text-xs uppercase tracking-wider whitespace-nowrap transition-all shrink-0"
          >
            Analisar com IA
          </button>
        </form>
      </div>

      {/* Main Troubleshooting Section: List on left, details on right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 min-w-0 max-w-full">
        
        {/* Left Column: List of Known Issues */}
        <div className="lg:col-span-5 space-y-2.5 min-w-0 max-w-full">
          <h3 className="text-xs uppercase tracking-wider font-semibold text-[#71717a]">
            Erros Frequentes ({filteredIssues.length})
          </h3>

          <div className="space-y-2 max-h-[600px] overflow-y-auto pr-1 scrollbar-thin">
            {filteredIssues.map((issue) => {
              const isSelected = selectedIssue.id === issue.id;
              return (
                <div
                  key={issue.id}
                  onClick={() => setSelectedIssue(issue)}
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer min-w-0 ${
                    isSelected
                      ? 'bg-[#18181b] border-[#f27d26]'
                      : 'bg-[#121215] border-[#27272a] hover:border-[#3f3f46]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-[#09090b] text-[#a1a1aa] border border-[#27272a]">
                      {issue.boardOrTopic}
                    </span>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded ${
                      issue.severity === 'Crítico'
                        ? 'bg-rose-950/30 text-rose-400 border border-rose-500/30'
                        : 'bg-amber-950/30 text-amber-300 border border-amber-500/30'
                    }`}>
                      {issue.severity}
                    </span>
                  </div>

                  <h4 className="text-xs font-semibold text-white leading-snug">
                    {issue.title}
                  </h4>
                  <p className="text-[11px] text-[#a1a1aa] mt-1 line-clamp-2">
                    {issue.symptom}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Deep Diagnostic & Solutions */}
        <div className="lg:col-span-7 min-w-0 max-w-full">
          <div className="rounded-xl bg-[#121215] border border-[#27272a] p-4 sm:p-5 space-y-4 min-w-0 max-w-full overflow-hidden">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-[#18181b] text-[#f27d26] border border-[#27272a]">
                  {selectedIssue.boardOrTopic}
                </span>
                <span className="text-xs text-rose-400 font-semibold">
                  Gravidade: {selectedIssue.severity}
                </span>
              </div>
              <h2 className="text-base sm:text-lg font-bold text-white">
                {selectedIssue.title}
              </h2>
            </div>

            {/* Symptom */}
            <div className="p-3.5 rounded-lg bg-[#09090b] border border-[#27272a] text-xs text-[#d4d4d8]">
              <span className="text-[#71717a] font-medium uppercase tracking-wider block mb-1">
                Sintoma Identificado:
              </span>
              <p className="font-mono text-[#f4f4f5] leading-relaxed break-words">
                {selectedIssue.symptom}
              </p>
            </div>

            {/* Root Causes */}
            <div>
              <h4 className="text-[11px] uppercase tracking-wider font-semibold text-[#f27d26] mb-2 flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
                Causas Raízes Prováveis:
              </h4>
              <ul className="space-y-1.5 text-xs text-[#a1a1aa]">
                {selectedIssue.rootCauses.map((rc, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-rose-400 font-bold">•</span>
                    <span>{rc}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Verified Step-by-Step Solutions */}
            <div>
              <h4 className="text-[11px] uppercase tracking-wider font-semibold text-[#f27d26] mb-2.5 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                Soluções Práticas:
              </h4>
              <div className="space-y-2.5">
                {selectedIssue.solutions.map((sol, i) => (
                  <div key={i} className="p-3 bg-[#09090b] rounded-lg border border-[#27272a] text-xs">
                    <strong className="text-emerald-400 font-semibold block mb-0.5">
                      {sol.step}
                    </strong>
                    <p className="text-[#a1a1aa] leading-relaxed">
                      {sol.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Ask AI to fix code */}
            <div className="pt-2 border-t border-[#27272a] flex justify-end">
              <button
                onClick={() => openMentorForDebug(`Estou enfrentando o erro: ${selectedIssue.title}. Sintoma: ${selectedIssue.symptom}`)}
                className="w-full sm:w-auto flex items-center justify-center gap-1.5 bg-[#f27d26] hover:bg-[#ff8c3a] text-black font-bold px-3.5 py-2 rounded-lg text-xs uppercase tracking-wider transition-all"
              >
                <Bot className="w-3.5 h-3.5" />
                <span>Pedir Ajuda ao Mentor IA</span>
              </button>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
