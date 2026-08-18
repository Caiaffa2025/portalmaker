import React from 'react';
import { INNOVATION_TRENDS } from '../data/trendsData';
import { 
  Sparkles, 
  Cpu, 
  HeartPulse, 
  Sprout, 
  Radio, 
  Layers, 
  ArrowRight, 
  Flame,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

interface TrendsHubProps {
  openMentorWithContext: (context: string) => void;
  searchQuery: string;
}

export const TrendsHub: React.FC<TrendsHubProps> = ({
  openMentorWithContext,
  searchQuery,
}) => {
  const filteredTrends = INNOVATION_TRENDS.filter((t) => {
    return (
      searchQuery === '' ||
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'TinyML & IA na Borda':
        return <Cpu className="w-5 h-5 text-cyan-400" />;
      case 'Wearables & Saúde':
        return <HeartPulse className="w-5 h-5 text-rose-400" />;
      case 'Sustentabilidade & AgroTech':
        return <Sprout className="w-5 h-5 text-emerald-400" />;
      case 'Conectividade de Longo Alcance':
        return <Radio className="w-5 h-5 text-amber-400" />;
      default:
        return <Sparkles className="w-5 h-5 text-indigo-400" />;
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn w-full max-w-full overflow-hidden min-w-0">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#1a1a1a] via-[#121212] to-[#0a0a0a] border border-[#333333] p-5 sm:p-8 shadow-2xl">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#151515] border border-[#f27d26]/40 text-[#f27d26] text-[10px] font-bold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            4. O Cofre de Ideias Inovadoras & Tendências
          </div>
          <h1 className="text-2xl sm:text-4xl font-light text-white tracking-tight">
            TinyML, IA na Borda, <span className="font-bold italic text-[#f27d26]">Wearables & AgroTech</span>
          </h1>
          <p className="mt-3 text-[#999999] text-xs sm:text-base leading-relaxed">
            As fronteiras mais empolgantes da cultura Maker: redes neurais convolucionais rodando em microcontroladores econômicos, biosensores vestíveis conectados via BLE e comunicação LoRa de 15 km sem internet.
          </p>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 min-w-0 max-w-full">
        {filteredTrends.map((trend) => (
          <div
            key={trend.id}
            className="rounded-2xl bg-[#0a0a0a] border border-[#222222] hover:border-[#f27d26]/60 p-4 sm:p-6 flex flex-col justify-between shadow-2xl transition-all min-w-0 max-w-full overflow-hidden"
          >
            <div>
              {/* Category Header */}
              <div className="flex items-center gap-2.5 mb-3">
                <div className="p-2 rounded-xl bg-[#151515] border border-[#333333]">
                  {getCategoryIcon(trend.category)}
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#f27d26]">
                    {trend.category}
                  </span>
                </div>
              </div>

              <h3 className="text-base sm:text-lg font-bold text-white mb-1.5 leading-snug">
                {trend.title}
              </h3>
              <p className="text-xs text-[#f27d26]/90 font-medium mb-3 italic">
                "{trend.tagline}"
              </p>
              <p className="text-xs text-[#aaaaaa] leading-relaxed mb-5">
                {trend.description}
              </p>

              {/* Hardware & Software Stack Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5 text-xs">
                <div className="p-3 bg-[#050505] rounded-xl border border-[#222222]">
                  <span className="text-[9px] text-[#666666] font-bold uppercase tracking-widest block mb-1.5">
                    Hardware Stack:
                  </span>
                  <ul className="space-y-1 text-[#cccccc]">
                    {trend.hardwareStack.map((h, i) => (
                      <li key={i} className="flex items-center gap-1.5 text-[11px]">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                        <span className="truncate">{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-3 bg-[#050505] rounded-xl border border-[#222222]">
                  <span className="text-[9px] text-[#666666] font-bold uppercase tracking-widest block mb-1.5">
                    Software & Frameworks:
                  </span>
                  <ul className="space-y-1 text-[#cccccc]">
                    {trend.softwareStack.map((s, i) => (
                      <li key={i} className="flex items-center gap-1.5 text-[11px]">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                        <span className="truncate">{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Architecture Flow */}
              <div className="p-3.5 bg-[#111111] rounded-xl border border-[#222222] text-xs mb-4">
                <span className="text-[10px] font-bold text-[#f27d26] uppercase tracking-widest block mb-1">
                  Arquitetura do Fluxo de Dados:
                </span>
                <p className="font-mono text-[11px] text-[#dddddd] leading-relaxed break-words">
                  {trend.sampleArchitecture}
                </p>
              </div>

              {/* Real World Impact */}
              <div className="p-3 bg-emerald-950/20 border border-emerald-500/30 rounded-xl text-xs text-emerald-200 mb-4 flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-emerald-300 uppercase text-[10px] tracking-wider block">Impacto Real: </strong>
                  <span className="text-[#cccccc] text-[11px] leading-relaxed">{trend.realWorldImpact}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => openMentorWithContext(`Gostaria de criar um projeto baseado na tendência: ${trend.title}. Quais placas e bibliotecas você recomenda?`)}
              className="w-full flex items-center justify-center gap-2 bg-[#f27d26] hover:bg-[#ff8c3a] text-black font-extrabold py-2.5 rounded-xl text-xs uppercase tracking-wider shadow-md transition-all mt-2"
            >
              <Flame className="w-4 h-4 text-black" />
              <span>Gerar Arquitetura com Mentor IA</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
