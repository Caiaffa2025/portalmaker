import React from 'react';
import { Sprout, Zap, Flame, Award, SignalLow, SignalMedium, SignalHigh } from 'lucide-react';

export type DifficultyLevel = 'Iniciante' | 'Intermediário' | 'Avançado' | 'Master' | 'Beginner' | 'Intermediate' | 'Advanced' | string;

interface DifficultyBadgeProps {
  level: DifficultyLevel;
  size?: 'sm' | 'md' | 'lg';
  showBars?: boolean;
  showIcon?: boolean;
  showDescription?: boolean;
  className?: string;
}

export const DifficultyBadge: React.FC<DifficultyBadgeProps> = ({
  level,
  size = 'md',
  showBars = true,
  showIcon = true,
  showDescription = false,
  className = '',
}) => {
  const normalizedLevel = (level || '').toLowerCase().trim();

  let config = {
    label: 'Iniciante',
    englishLabel: 'Beginner',
    bars: 1, // out of 3
    colorClass: 'bg-[#18181b] text-emerald-400 border-emerald-500/30',
    barFilledClass: 'bg-emerald-400',
    barEmptyClass: 'bg-[#27272a]',
    icon: <Sprout className={size === 'sm' ? 'w-3 h-3' : size === 'lg' ? 'w-4 h-4' : 'w-3.5 h-3.5'} />,
    signalIcon: <SignalLow className="w-3.5 h-3.5 text-emerald-400" />,
    description: 'Ideal para quem está iniciando em Arduino/Eletrônica.',
    tagline: 'Fácil • Conceitos Básicos',
  };

  if (normalizedLevel.includes('inter') || normalizedLevel.includes('médio')) {
    config = {
      label: 'Intermediário',
      englishLabel: 'Intermediate',
      bars: 2,
      colorClass: 'bg-[#18181b] text-amber-400 border-amber-500/30',
      barFilledClass: 'bg-amber-400',
      barEmptyClass: 'bg-[#27272a]',
      icon: <Zap className={size === 'sm' ? 'w-3 h-3' : size === 'lg' ? 'w-4 h-4' : 'w-3.5 h-3.5'} />,
      signalIcon: <SignalMedium className="w-3.5 h-3.5 text-amber-400" />,
      description: 'Envolve protocolos seriais, Wi-Fi/Bluetooth e múltiplos sensores.',
      tagline: 'Médio • Sensores & Redes',
    };
  } else if (normalizedLevel.includes('avan') || normalizedLevel.includes('adv')) {
    config = {
      label: 'Avançado',
      englishLabel: 'Advanced',
      bars: 3,
      colorClass: 'bg-[#18181b] text-rose-400 border-rose-500/30',
      barFilledClass: 'bg-rose-400',
      barEmptyClass: 'bg-[#27272a]',
      icon: <Flame className={size === 'sm' ? 'w-3 h-3' : size === 'lg' ? 'w-4 h-4' : 'w-3.5 h-3.5'} />,
      signalIcon: <SignalHigh className="w-3.5 h-3.5 text-rose-400" />,
      description: 'Exige noções de RTOS, DMA, protocolos P2P e otimização de baixo consumo.',
      tagline: 'Avançado • RTOS & Otimização',
    };
  } else if (normalizedLevel.includes('master') || normalizedLevel.includes('expert')) {
    config = {
      label: 'Master Maker',
      englishLabel: 'Expert',
      bars: 3,
      colorClass: 'bg-[#18181b] text-purple-300 border-purple-500/30',
      barFilledClass: 'bg-purple-400',
      barEmptyClass: 'bg-[#27272a]',
      icon: <Award className={size === 'sm' ? 'w-3 h-3' : size === 'lg' ? 'w-4 h-4' : 'w-3.5 h-3.5'} />,
      signalIcon: <SignalHigh className="w-3.5 h-3.5 text-purple-400" />,
      description: 'Engenharia de ponta: hardware customizado, DSP e pipelines de dados.',
      tagline: 'Master • Engenharia IoT',
    };
  }

  // Sizing styles
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-[9px] gap-1.5',
    md: 'px-2.5 py-1 text-[10px] gap-1.5',
    lg: 'px-3 py-1.5 text-xs gap-2',
  }[size];

  return (
    <div className={`inline-flex flex-col ${className}`}>
      <span
        title={config.description}
        className={`inline-flex items-center font-semibold uppercase tracking-wider rounded-md border transition-all select-none ${sizeClasses} ${config.colorClass}`}
      >
        {/* Leading Icon */}
        {showIcon && <span className="shrink-0">{config.icon}</span>}

        {/* Level Label */}
        <span>{config.label}</span>

        {/* Visual 3-step Difficulty Meter */}
        {showBars && (
          <div className="flex items-end gap-0.5 ml-0.5 h-3 shrink-0" aria-label={`Dificuldade ${config.bars} de 3`}>
            <div
              className={`w-1 rounded-sm transition-all ${
                config.bars >= 1 ? `${config.barFilledClass} h-1.5` : `${config.barEmptyClass} h-1.5`
              }`}
            />
            <div
              className={`w-1 rounded-sm transition-all ${
                config.bars >= 2 ? `${config.barFilledClass} h-2.5` : `${config.barEmptyClass} h-2.5`
              }`}
            />
            <div
              className={`w-1 rounded-sm transition-all ${
                config.bars >= 3 ? `${config.barFilledClass} h-3.5` : `${config.barEmptyClass} h-3.5`
              }`}
            />
          </div>
        )}
      </span>

      {/* Optional contextual micro-description */}
      {showDescription && (
        <span className="text-[10px] text-[#888888] mt-1 font-mono">{config.tagline}</span>
      )}
    </div>
  );
};
