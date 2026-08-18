import React, { useState } from 'react';
import { KIT_ITEMS } from '../data/kitsData';
import { KitItem } from '../types';
import { 
  ShoppingBag, 
  CheckCircle2, 
  Circle, 
  DollarSign, 
  Sparkles, 
  Layers, 
  ExternalLink,
  ShieldCheck
} from 'lucide-react';

export const KitPlannerHub: React.FC = () => {
  const [ownedItemIds, setOwnedItemIds] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');

  const categories = ['Todas', 'Placas', 'Sensores', 'Atuadores', 'Bancada', 'Consumíveis'];

  const filteredItems = KIT_ITEMS.filter((item) => {
    return selectedCategory === 'Todas' || item.category === selectedCategory;
  });

  const toggleOwned = (id: string) => {
    if (ownedItemIds.includes(id)) {
      setOwnedItemIds(ownedItemIds.filter((i) => i !== id));
    } else {
      setOwnedItemIds([...ownedItemIds, id]);
    }
  };

  const totalValueAll = KIT_ITEMS.reduce((sum, item) => sum + item.approxPriceBRL, 0);
  const totalOwnedValue = KIT_ITEMS
    .filter((item) => ownedItemIds.includes(item.id))
    .reduce((sum, item) => sum + item.approxPriceBRL, 0);
  const remainingValue = Math.max(0, totalValueAll - totalOwnedValue);

  const applyPreset = (preset: 'iniciante' | 'iot' | 'completo') => {
    if (preset === 'iniciante') {
      setOwnedItemIds(['k1', 'k4', 'k5', 'k8', 'k9', 'k12', 'k14', 'k16', 'k17', 'k18']);
    } else if (preset === 'iot') {
      setOwnedItemIds(['k2', 'k4', 'k7', 'k10', 'k11', 'k13', 'k14', 'k16', 'k17', 'k18']);
    } else {
      setOwnedItemIds(KIT_ITEMS.map((k) => k.id));
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn w-full max-w-full overflow-hidden min-w-0">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#1a1a1a] via-[#121212] to-[#0a0a0a] border border-[#333333] p-5 sm:p-8 shadow-2xl">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#151515] border border-[#f27d26]/40 text-[#f27d26] text-[10px] font-bold uppercase tracking-widest mb-4">
            <ShoppingBag className="w-3.5 h-3.5" />
            Guia de Compras & Orçamento Maker
          </div>
          <h1 className="text-2xl sm:text-4xl font-light text-white tracking-tight">
            Monte sua Bancada sem <span className="font-bold italic text-[#f27d26]">Gastar à Toa</span>
          </h1>
          <p className="mt-3 text-[#999999] text-xs sm:text-base leading-relaxed">
            Planejador inteligente de kit: selecione os componentes que você já possui e descubra o investimento exato necessário para tirar seus projetos do papel.
          </p>
        </div>
      </div>

      {/* Budget Summary & Presets Bar */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 min-w-0 max-w-full">
        
        {/* Left: Summary cards */}
        <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 min-w-0">
          <div className="p-4 rounded-2xl bg-[#0a0a0a] border border-[#222222]">
            <span className="text-xs text-[#777777] block mb-1">Kit Completo Ideal:</span>
            <span className="text-xl sm:text-2xl font-black text-white font-mono">R$ {totalValueAll.toFixed(2)}</span>
            <span className="text-[10px] text-[#555555] block mt-1">{KIT_ITEMS.length} itens essenciais</span>
          </div>

          <div className="p-4 rounded-2xl bg-[#0a0a0a] border border-[#222222]">
            <span className="text-xs text-[#777777] block mb-1">Itens que Você Já Tem:</span>
            <span className="text-xl sm:text-2xl font-black text-emerald-400 font-mono">R$ {totalOwnedValue.toFixed(2)}</span>
            <span className="text-[10px] text-[#555555] block mt-1">{ownedItemIds.length} itens marcados</span>
          </div>

          <div className="p-4 rounded-2xl bg-[#0a0a0a] border border-[#f27d26]/40 shadow-xl shadow-[#f27d26]/10">
            <span className="text-xs text-[#f27d26] font-bold block mb-1">Falta Investir:</span>
            <span className="text-2xl sm:text-3xl font-black text-[#f27d26] font-mono">R$ {remainingValue.toFixed(2)}</span>
            <span className="text-[10px] text-[#888888] block mt-1">{KIT_ITEMS.length - ownedItemIds.length} itens restantes</span>
          </div>
        </div>

        {/* Right: Presets */}
        <div className="md:col-span-4 p-4 rounded-2xl bg-[#0a0a0a] border border-[#222222] flex flex-col justify-between gap-3 min-w-0">
          <span className="text-xs uppercase tracking-wider font-bold text-[#777777] block">
            Simular Kits Prontos:
          </span>
          <div className="space-y-2">
            <button
              onClick={() => applyPreset('iniciante')}
              className="w-full text-left px-3 py-2 rounded-xl bg-[#111111] hover:bg-[#181818] text-xs font-semibold text-[#cccccc] border border-[#222222] transition-all flex items-center justify-between"
            >
              <span>Kit Iniciante Básico</span>
              <span className="text-emerald-400 font-mono">~R$ 150</span>
            </button>
            <button
              onClick={() => applyPreset('iot')}
              className="w-full text-left px-3 py-2 rounded-xl bg-[#111111] hover:bg-[#181818] text-xs font-semibold text-[#cccccc] border border-[#222222] transition-all flex items-center justify-between"
            >
              <span>Kit IoT ESP32 & Nuvem</span>
              <span className="text-[#f27d26] font-mono">~R$ 250</span>
            </button>
          </div>
        </div>

      </div>

      {/* Category filters */}
      <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-2 border-b border-[#222222] w-full max-w-full">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 ${
              selectedCategory === cat
                ? 'bg-[#f27d26] text-black shadow-md shadow-[#f27d26]/20'
                : 'bg-[#111111] text-[#888888] hover:text-white hover:bg-[#151515] border border-[#222222]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Items Checklist Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 min-w-0 max-w-full">
        {filteredItems.map((item) => {
          const isOwned = ownedItemIds.includes(item.id);
          return (
            <div
              key={item.id}
              onClick={() => toggleOwned(item.id)}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                isOwned
                  ? 'bg-emerald-950/20 border-emerald-500/40 text-[#aaaaaa]'
                  : 'bg-[#0a0a0a] border-[#222222] hover:border-[#333333]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#111111] text-[#888888] uppercase tracking-wider border border-[#222222]">
                    {item.category}
                  </span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                    item.priority === 'Essencial'
                      ? 'bg-amber-950/30 text-amber-300 border border-amber-500/30'
                      : 'bg-[#111111] text-[#666666]'
                  }`}>
                    {item.priority}
                  </span>
                </div>

                <div className="flex items-start gap-3 my-2">
                  <div className="mt-0.5">
                    {isOwned ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    ) : (
                      <Circle className="w-5 h-5 text-[#555555] shrink-0" />
                    )}
                  </div>
                  <div>
                    <h4 className={`text-xs font-bold ${isOwned ? 'line-through text-[#666666]' : 'text-white'}`}>
                      {item.name}
                    </h4>
                    <p className="text-[11px] text-[#888888] mt-1 leading-relaxed">
                      {item.reason}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-3 pt-2.5 border-t border-[#222222] flex items-center justify-between text-xs">
                <span className="text-[#666666]">Estimativa BR:</span>
                <span className="text-emerald-400 font-bold font-mono">
                  R$ {item.approxPriceBRL.toFixed(2)}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Buying Advice Tips */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#0a0a0a] border border-[#222222] space-y-4">
        <h4 className="text-xs uppercase tracking-wider font-bold text-[#f27d26] flex items-center gap-2">
          <ShieldCheck className="w-4 h-4" />
          Dicas de Ouro para Comprar Componentes no Brasil
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs text-[#aaaaaa]">
          <div className="p-3.5 bg-[#050505] rounded-xl border border-[#222222]">
            <strong className="text-white block mb-1">1. Atenção aos Chips USB:</strong>
            Placas ESP32 e Arduino Nano econômicas vêm com chip CH340. Baixe o driver oficial CH340G para o computador reconhecer a porta COM.
          </div>
          <div className="p-3.5 bg-[#050505] rounded-xl border border-[#222222]">
            <strong className="text-white block mb-1">2. Kits de Cabos Jumper:</strong>
            Compre kits com pontas Macho-Macho, Macho-Fêmea e Fêmea-Fêmea. Sensores e telas quase sempre exigem conectores Fêmea.
          </div>
          <div className="p-3.5 bg-[#050505] rounded-xl border border-[#222222]">
            <strong className="text-white block mb-1">3. Cuidado com Sensores de Umidade:</strong>
            Evite sensores de umidade resistivos baratos (aqueles com trilhas expostas de cobre que oxidam em 2 semanas). Opte sempre pelo Sensor de Umidade Capacitivo V1.2.
          </div>
        </div>
      </div>
    </div>
  );
};
