import React, { useState, useEffect } from 'react';
import { PROJECTS_DATA } from '../data/projectsData';
import { ProjectItem } from '../types';
import { Esp32ProjectGallery } from './Esp32ProjectGallery';
import { DifficultyBadge } from './DifficultyBadge';
import { 
  FolderGit2, 
  CheckCircle2, 
  Circle, 
  Copy, 
  Check, 
  Download, 
  Layers, 
  Zap, 
  Bot, 
  Clock, 
  DollarSign, 
  ArrowRight,
  ShieldCheck,
  RotateCcw,
  Sparkles,
  Trophy,
  Cpu,
  Maximize2,
  Grid,
  Heart,
  ShoppingCart,
  Plus
} from 'lucide-react';

interface ProjectsHubProps {
  openMentorWithContext: (context: string) => void;
  searchQuery: string;
  onOpenFullProject?: (id: string, type: 'general' | 'esp32') => void;
  openProtoboardModal?: (presetId?: string) => void;
  favoriteProjectIds?: string[];
  onToggleFavoriteProject?: (projectId: string) => void;
  onAddProjectBomToShopping?: (projectTitle: string, bom: Array<{ item: string; quantity: number; approxCost: string; purpose: string }>) => void;
}

const STORAGE_STEPS_KEY = 'mundo_maker_project_steps_progress';
const STORAGE_BOM_KEY = 'mundo_maker_project_bom_progress';

export const ProjectsHub: React.FC<ProjectsHubProps> = ({
  openMentorWithContext,
  searchQuery,
  onOpenFullProject,
  openProtoboardModal,
  favoriteProjectIds = [],
  onToggleFavoriteProject,
  onAddProjectBomToShopping,
}) => {
  const [hubMode, setHubMode] = useState<'all-projects' | 'esp32-gallery'>('all-projects');
  const [selectedLevel, setSelectedLevel] = useState<'all' | 'Iniciante' | 'Intermediário' | 'Avançado'>('all');
  const [activeProject, setActiveProject] = useState<ProjectItem>(PROJECTS_DATA[0]);
  const [bomAddedFeedback, setBomAddedFeedback] = useState(false);
  
  // Persistent steps progress: map of projectId -> array of completed step indices
  const [projectStepsMap, setProjectStepsMap] = useState<Record<string, number[]>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_STEPS_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Persistent BOM checklist
  const [checkedBom, setCheckedBom] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_BOM_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [copiedCode, setCopiedCode] = useState(false);

  // Sync steps to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_STEPS_KEY, JSON.stringify(projectStepsMap));
    } catch (e) {
      console.error('Failed to save steps progress to localStorage', e);
    }
  }, [projectStepsMap]);

  // Sync BOM to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_BOM_KEY, JSON.stringify(checkedBom));
    } catch (e) {
      console.error('Failed to save BOM to localStorage', e);
    }
  }, [checkedBom]);

  const filteredProjects = PROJECTS_DATA.filter((p) => {
    const matchesLevel = selectedLevel === 'all' || p.level === selectedLevel;
    const matchesSearch = searchQuery === '' ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.overview.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.boardRequired.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesLevel && matchesSearch;
  });

  const toggleBomItem = (index: number) => {
    const key = `${activeProject.id}-bom-${index}`;
    setCheckedBom((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleStepItem = (stepIndex: number) => {
    setProjectStepsMap((prev) => {
      const currentList = prev[activeProject.id] || [];
      const exists = currentList.includes(stepIndex);
      const updatedList = exists
        ? currentList.filter((idx) => idx !== stepIndex)
        : [...currentList, stepIndex];

      return {
        ...prev,
        [activeProject.id]: updatedList,
      };
    });
  };

  const markAllStepsCompleted = () => {
    const allIndices = activeProject.steps.map((_, idx) => idx);
    setProjectStepsMap((prev) => ({
      ...prev,
      [activeProject.id]: allIndices,
    }));
  };

  const resetProjectSteps = () => {
    setProjectStepsMap((prev) => ({
      ...prev,
      [activeProject.id]: [],
    }));
  };

  // Helper for progress calculations
  const getProjectProgress = (projectId: string, totalSteps: number) => {
    const completedList = projectStepsMap[projectId] || [];
    const count = completedList.length;
    const percent = totalSteps > 0 ? Math.round((count / totalSteps) * 100) : 0;
    return { count, total: totalSteps, percent, isComplete: count === totalSteps && totalSteps > 0 };
  };

  const activeProgress = getProjectProgress(activeProject.id, activeProject.steps.length);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(activeProject.code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleDownloadIno = () => {
    const element = document.createElement('a');
    const file = new Blob([activeProject.code], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${activeProject.id}.ino`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="space-y-8 animate-fadeIn w-full max-w-full overflow-hidden min-w-0">
      {/* View Mode Switcher Header */}
      <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#121215] border border-[#27272a] w-full max-w-full overflow-x-auto scrollbar-none">
        <button
          onClick={() => setHubMode('all-projects')}
          className={`flex-1 min-w-[180px] flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all ${
            hubMode === 'all-projects'
              ? 'bg-[#18181b] text-[#f27d26] border border-[#f27d26]/60 shadow-sm'
              : 'text-[#a1a1aa] hover:text-white hover:bg-[#18181b]/50'
          }`}
        >
          <FolderGit2 className="w-3.5 h-3.5" />
          <span>Projetos Gerais</span>
        </button>

        <button
          onClick={() => setHubMode('esp32-gallery')}
          className={`flex-1 min-w-[200px] flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all ${
            hubMode === 'esp32-gallery'
              ? 'bg-[#18181b] text-[#f27d26] border border-[#f27d26]/60 shadow-sm'
              : 'text-[#a1a1aa] hover:text-white hover:bg-[#18181b]/50'
          }`}
        >
          <Cpu className="w-3.5 h-3.5" />
          <span>Galeria Especializada ESP32</span>
          <span className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-[#f27d26] text-black">
            Destaque
          </span>
        </button>
      </div>

      {/* Render ESP32 Project Gallery when active */}
      {hubMode === 'esp32-gallery' ? (
        <Esp32ProjectGallery 
          openMentorWithContext={openMentorWithContext} 
          onOpenFullProject={onOpenFullProject}
          openProtoboardModal={openProtoboardModal}
        />
      ) : (
        <>
          {/* Header Banner for General Projects */}
          <div className="rounded-xl bg-[#121215] border border-[#27272a] p-5 sm:p-7 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#18181b] border border-[#27272a] text-[#f27d26] text-[11px] font-semibold uppercase tracking-wider">
                  <FolderGit2 className="w-3.5 h-3.5" />
                  <span>Projetos & Prática</span>
                </div>
                <button
                  onClick={() => setHubMode('esp32-gallery')}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#18181b] border border-[#27272a] text-[#a1a1aa] hover:text-white text-[11px] font-medium transition-all"
                >
                  <Cpu className="w-3 h-3 text-[#f27d26]" />
                  <span>Ver Galeria ESP32 →</span>
                </button>
              </div>
              <h1 className="text-xl sm:text-3xl font-semibold text-white tracking-tight">
                Projetos Práticos Passo a Passo: <span className="font-bold text-[#f27d26]">Código & Hardware</span>
              </h1>
              <p className="mt-2 text-[#a1a1aa] text-xs sm:text-sm leading-relaxed">
                Projetos completos com esquemas de pinagem, listas de componentes, códigos em C++ testados e salvamento automático do progresso de montagem.
              </p>
            </div>

            {openProtoboardModal && (
              <button
                onClick={() => openProtoboardModal()}
                className="shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#18181b] hover:bg-[#202024] border border-[#f27d26]/50 hover:border-[#f27d26] text-[#f27d26] font-bold text-xs uppercase tracking-wider transition-all shadow-sm group"
              >
                <Grid className="w-4 h-4 text-[#f27d26] group-hover:scale-110 transition-transform" />
                <span>Bancada Protoboard 830P</span>
              </button>
            )}
          </div>

          {/* Level Filters */}
          <div className="flex items-center justify-between flex-wrap gap-2.5 pb-2 border-b border-[#27272a] w-full max-w-full">
            <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none max-w-full">
              {[
                { 
                  id: 'all', 
                  label: 'Todos', 
                  count: PROJECTS_DATA.length,
                  indicator: null 
                },
                { 
                  id: 'Iniciante', 
                  label: 'Iniciante', 
                  sub: 'Arduino',
                  count: PROJECTS_DATA.filter(p => p.level === 'Iniciante').length,
                  indicator: 'bg-emerald-400' 
                },
                { 
                  id: 'Intermediário', 
                  label: 'Intermediário', 
                  sub: 'ESP32 & Robótica',
                  count: PROJECTS_DATA.filter(p => p.level === 'Intermediário').length,
                  indicator: 'bg-amber-400' 
                },
                { 
                  id: 'Avançado', 
                  label: 'Avançado', 
                  sub: 'MQTT & IoT',
                  count: PROJECTS_DATA.filter(p => p.level === 'Avançado').length,
                  indicator: 'bg-rose-400' 
                },
              ].map((lvl) => (
                <button
                  key={lvl.id}
                  onClick={() => setSelectedLevel(lvl.id as any)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium uppercase tracking-wider transition-all whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                    selectedLevel === lvl.id
                      ? 'bg-[#18181b] text-[#f27d26] border border-[#f27d26]/60 font-semibold'
                      : 'bg-[#121215] text-[#a1a1aa] hover:text-white hover:bg-[#18181b] border border-[#27272a]'
                  }`}
                >
                  {lvl.indicator && (
                    <span className={`w-1.5 h-1.5 rounded-full ${lvl.indicator}`} />
                  )}
                  <span>{lvl.label}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded font-mono ${
                    selectedLevel === lvl.id 
                      ? 'bg-[#f27d26]/20 text-[#f27d26]' 
                      : 'bg-[#18181b] text-[#71717a]'
                  }`}>
                    {lvl.count}
                  </span>
                </button>
              ))}
            </div>
          </div>

      {/* Projects Selection Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
        {filteredProjects.map((proj) => {
          const isSelected = activeProject.id === proj.id;
          const prog = getProjectProgress(proj.id, proj.steps.length);
          const isFav = favoriteProjectIds.includes(proj.id);

          return (
            <div
              key={proj.id}
              onClick={() => setActiveProject(proj)}
              className={`rounded-xl bg-[#121215] border transition-all cursor-pointer p-4 sm:p-5 flex flex-col justify-between ${
                isSelected
                  ? 'border-[#f27d26] bg-[#18181b]'
                  : 'border-[#27272a] hover:border-[#3f3f46] hover:bg-[#18181b]/70'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <DifficultyBadge level={proj.level} size="sm" showBars={true} showIcon={true} />
                  
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-[#71717a] font-medium flex items-center gap-1 font-mono">
                      <Clock className="w-3.5 h-3.5 text-[#f27d26]" /> {proj.duration}
                    </span>

                    {onToggleFavoriteProject && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleFavoriteProject(proj.id);
                        }}
                        className={`p-1.5 rounded-lg border transition-all ${
                          isFav
                            ? 'bg-rose-950/50 border-rose-800/60 text-rose-500'
                            : 'bg-[#18181b] border-[#27272a] text-[#71717a] hover:text-white'
                        }`}
                        title={isFav ? 'Remover dos favoritos' : 'Favoritar projeto'}
                      >
                        <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-rose-500 text-rose-500' : ''}`} />
                      </button>
                    )}
                  </div>
                </div>

                <h3 className="text-sm sm:text-base font-semibold text-white leading-snug">
                  {proj.title}
                </h3>
                <p className="text-xs text-[#a1a1aa] mt-1.5 line-clamp-2 leading-relaxed">
                  {proj.overview}
                </p>

                <div className="mt-3.5 p-2 rounded-lg bg-[#09090b] border border-[#27272a] text-xs">
                  <span className="text-[#71717a] block text-[9px] uppercase font-medium tracking-wider">Placa Exigida:</span>
                  <strong className="text-[#f27d26]">{proj.boardRequired}</strong>
                </div>

                {/* Progress preview bar on project card */}
                <div className="mt-3.5 pt-2.5 border-t border-[#27272a]">
                  <div className="flex items-center justify-between text-[10px] mb-1 font-mono">
                    <span className="text-[#71717a] flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3 text-[#f27d26]" />
                      Montagem:
                    </span>
                    <span className={`font-semibold ${prog.isComplete ? 'text-emerald-400' : prog.count > 0 ? 'text-[#f27d26]' : 'text-[#71717a]'}`}>
                      {prog.count}/{prog.total} ({prog.percent}%)
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-[#09090b] rounded-full overflow-hidden border border-[#27272a]">
                    <div
                      className={`h-full transition-all duration-300 ${prog.isComplete ? 'bg-emerald-400' : 'bg-[#f27d26]'}`}
                      style={{ width: `${prog.percent}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[#27272a] flex items-center justify-between text-xs">
                <span className="text-emerald-400 font-mono font-medium">{proj.cost}</span>
                <div className="flex items-center gap-2.5">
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
                        onOpenFullProject(proj.id, 'general');
                      } else {
                        setActiveProject(proj);
                      }
                    }}
                    className="text-[#f27d26] hover:text-[#ff9c4b] font-semibold uppercase tracking-wider text-[11px] flex items-center gap-1"
                  >
                    Abrir <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Project Full Details Workspace */}
      <div className="rounded-xl bg-[#121215] border border-[#27272a] overflow-hidden">
        
        {/* Project Title Bar */}
        <div className="bg-[#18181b] p-5 border-b border-[#27272a] flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <DifficultyBadge level={activeProject.level} size="md" showBars={true} showIcon={true} />
              <span className="text-xs text-[#71717a]">Tempo: <strong className="text-white">{activeProject.duration}</strong></span>
              <span className="text-xs text-[#71717a]">Custo: <strong className="text-emerald-400 font-mono font-semibold">{activeProject.cost}</strong></span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-white mt-1">{activeProject.title}</h2>
            <p className="text-[#a1a1aa] text-xs mt-0.5 leading-relaxed">{activeProject.overview}</p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {openProtoboardModal && (
              <button
                onClick={() => openProtoboardModal(activeProject.id)}
                className="flex items-center gap-1.5 bg-[#121215] hover:bg-[#202024] text-[#f27d26] border border-[#f27d26]/40 hover:border-[#f27d26] font-semibold px-3 py-1.5 rounded-lg text-xs uppercase tracking-wider transition-all shrink-0"
                title="Abrir Bancada Protoboard com o circuito deste projeto montado"
              >
                <Grid className="w-3.5 h-3.5 text-[#f27d26]" />
                <span>Ver Protoboard</span>
              </button>
            )}

            {onOpenFullProject && (
              <button
                onClick={() => onOpenFullProject(activeProject.id, 'general')}
                className="flex items-center gap-1.5 bg-[#121215] hover:bg-[#202024] text-white border border-[#27272a] hover:border-[#f27d26]/50 font-medium px-3 py-1.5 rounded-lg text-xs uppercase tracking-wider transition-all shrink-0"
              >
                <Maximize2 className="w-3.5 h-3.5 text-[#f27d26]" />
                <span>Página Cheia</span>
              </button>
            )}

            <button
              onClick={() => openMentorWithContext(`Gostaria de personalizar o projeto "${activeProject.title}". Como posso adaptá-lo?`)}
              className="flex items-center gap-1.5 bg-[#f27d26] hover:bg-[#ff8c3a] text-black font-bold px-3 py-1.5 rounded-lg text-xs uppercase tracking-wider transition-all shrink-0"
            >
              <Bot className="w-3.5 h-3.5" />
              <span>Mentor IA</span>
            </button>
          </div>
        </div>

        {/* Global Project Step Progress Bar Header Box */}
        <div className="bg-[#121215] p-4 border-b border-[#27272a] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex-1 max-w-xl">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-semibold text-white uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#f27d26]" />
                Progresso da Montagem:
              </span>
              <span className="font-mono text-xs">
                <span className={activeProgress.isComplete ? 'text-emerald-400 font-semibold' : 'text-[#f27d26] font-semibold'}>
                  {activeProgress.count} de {activeProgress.total} passos
                </span>
                <span className="text-[#71717a] ml-1.5">({activeProgress.percent}%)</span>
              </span>
            </div>
            
            {/* Visual Progress Bar */}
            <div className="w-full h-2 bg-[#09090b] rounded-full overflow-hidden border border-[#27272a]">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  activeProgress.isComplete
                    ? 'bg-emerald-400'
                    : 'bg-[#f27d26]'
                }`}
                style={{ width: `${activeProgress.percent}%` }}
              />
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={markAllStepsCompleted}
              disabled={activeProgress.isComplete}
              className="px-2.5 py-1 rounded-md bg-[#18181b] hover:bg-[#202024] text-[#a1a1aa] hover:text-white border border-[#27272a] text-xs font-medium transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1"
            >
              <Check className="w-3 h-3 text-emerald-400" />
              <span>Marcar Todos</span>
            </button>
            <button
              onClick={resetProjectSteps}
              disabled={activeProgress.count === 0}
              className="px-2.5 py-1 rounded-md bg-[#18181b] hover:bg-[#202024] text-[#71717a] hover:text-white border border-[#27272a] text-xs font-medium transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reiniciar</span>
            </button>
          </div>
        </div>

        {/* 100% Completion Celebration Banner */}
        {activeProgress.isComplete && (
          <div className="bg-emerald-950/30 border-b border-emerald-500/30 p-3 px-5 flex items-center justify-between gap-4 animate-fadeIn">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                <Trophy className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-white flex items-center gap-1.5">
                  🎉 Projeto 100% Montado & Concluído!
                </h4>
                <p className="text-[11px] text-emerald-300/80 mt-0.5">
                  Todos os passos foram concluídos. Você pode agora testar os desafios de expansão ou gerar novas funções no Mentor IA.
                </p>
              </div>
            </div>
            <span className="hidden sm:inline-block text-[10px] font-bold px-2.5 py-1 bg-emerald-500 text-black rounded-lg uppercase tracking-wider font-mono">
              Salvo no Navegador
            </span>
          </div>
        )}

        <div className="p-4 sm:p-6 space-y-6 sm:space-y-8 min-w-0 max-w-full overflow-hidden">

          {/* Section: BOM (Bill of Materials) & Wiring Table */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 min-w-0 max-w-full">
            
            {/* BOM Checklist */}
            <div className="lg:col-span-5 space-y-3 min-w-0 max-w-full">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <h4 className="text-[10px] uppercase tracking-widest font-bold text-[#f27d26] flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5" />
                  Lista de Componentes (BOM)
                </h4>
                
                {onAddProjectBomToShopping && (
                  <button
                    onClick={() => {
                      onAddProjectBomToShopping(activeProject.title, activeProject.bom);
                      setBomAddedFeedback(true);
                      setTimeout(() => setBomAddedFeedback(false), 2500);
                    }}
                    className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#18181b] hover:bg-[#f27d26] hover:text-black border border-[#f27d26]/40 text-[#f27d26] text-[10px] font-bold uppercase tracking-wider transition-all"
                    title="Adicionar todos os componentes deste projeto à Lista de Compras"
                  >
                    {bomAddedFeedback ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" />
                        <span>Adicionado!</span>
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="w-3 h-3" />
                        <span>+ Compras ({activeProject.bom.length})</span>
                      </>
                    )}
                  </button>
                )}
              </div>

              <div className="space-y-2">
                {activeProject.bom.map((b, idx) => {
                  const isChecked = checkedBom[`${activeProject.id}-bom-${idx}`];
                  return (
                    <div
                      key={idx}
                      onClick={() => toggleBomItem(idx)}
                      className={`p-3 rounded-lg border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                        isChecked
                          ? 'bg-emerald-950/20 border-emerald-500/40 text-[#888888]'
                          : 'bg-[#111111] border-[#222222] hover:border-[#333333]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {isChecked ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        ) : (
                          <Circle className="w-4 h-4 text-[#555555] shrink-0" />
                        )}
                        <div className="min-w-0">
                          <div className={`text-xs font-bold truncate ${isChecked ? 'line-through text-[#666666]' : 'text-white'}`}>
                            {b.quantity}x {b.item}
                          </div>
                          <div className="text-[10px] text-[#777777] truncate">{b.purpose}</div>
                        </div>
                      </div>
                      <span className="text-xs font-mono font-semibold text-[#f27d26] shrink-0">{b.approxCost}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Wiring Table */}
            <div className="lg:col-span-7 space-y-3 min-w-0 max-w-full">
              <h4 className="text-[10px] uppercase tracking-widest font-bold text-[#f27d26] flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5" />
                Tabela de Fiação e Ligação de Pinos
              </h4>

              <div className="overflow-x-auto max-w-full rounded-xl border border-[#222222] scrollbar-thin">
                <table className="w-full text-left text-xs text-[#cccccc] bg-[#050505] min-w-[400px]">
                  <thead className="bg-[#111111] text-[#777777] font-semibold border-b border-[#222222] uppercase tracking-wider text-[10px]">
                    <tr>
                      <th className="p-3">Pino do Componente</th>
                      <th className="p-3">Pino na Placa ({activeProject.boardRequired})</th>
                      <th className="p-3">Observações</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#222222]">
                    {activeProject.wiringTable.map((w, idx) => (
                      <tr key={idx} className="hover:bg-[#111111]/60">
                        <td className="p-3 font-semibold text-[#f27d26] font-mono">{w.componentPin}</td>
                        <td className="p-3 font-bold text-cyan-400 font-mono">{w.targetPin}</td>
                        <td className="p-3 text-[#999999]">
                          {w.wireColor && (
                            <span className="inline-block px-1.5 py-0.5 rounded bg-[#151515] text-[10px] text-[#cccccc] border border-[#222222] mr-2 font-mono">
                              Fio {w.wireColor}
                            </span>
                          )}
                          {w.note}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>

          {/* Section: Assembly Steps Checklist & Detailed Progress */}
          <div className="space-y-4 pt-4 border-t border-[#222222]">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <h4 className="text-[10px] uppercase tracking-widest font-bold text-[#f27d26] flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Roteiro de Montagem Passo a Passo (Checklist Interativo)
                </h4>
                <p className="text-[11px] text-[#777777] mt-0.5">
                  Clique em cada etapa para marcar como concluída. O estado fica salvo automaticamente no seu navegador.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className={`text-[11px] font-mono px-2.5 py-1 rounded-lg border font-bold ${
                  activeProgress.isComplete
                    ? 'bg-emerald-950/40 text-emerald-300 border-emerald-500/40'
                    : 'bg-[#151515] text-[#f27d26] border-[#f27d26]/30'
                }`}>
                  {activeProgress.count}/{activeProgress.total} Concluídos
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {activeProject.steps.map((step, idx) => {
                const completedSteps = projectStepsMap[activeProject.id] || [];
                const isChecked = completedSteps.includes(idx);
                
                return (
                  <div
                    key={idx}
                    onClick={() => toggleStepItem(idx)}
                    className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between select-none ${
                      isChecked
                        ? 'bg-emerald-950/15 border-emerald-500/50 shadow-md shadow-emerald-950/20'
                        : 'bg-[#111111] border-[#222222] hover:border-[#f27d26]/60 hover:bg-[#141414]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className={`text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-widest border ${
                          isChecked
                            ? 'bg-emerald-950 text-emerald-300 border-emerald-500/40'
                            : 'bg-[#151515] text-[#f27d26] border-[#f27d26]/30'
                        }`}>
                          Passo {idx + 1}
                        </span>
                        
                        <div className="flex items-center gap-1.5">
                          {isChecked ? (
                            <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-bold uppercase">
                              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                              <span className="hidden sm:inline">Feito</span>
                            </span>
                          ) : (
                            <Circle className="w-4 h-4 text-[#555555] group-hover:text-[#888888]" />
                          )}
                        </div>
                      </div>

                      <h5 className={`text-xs font-bold mb-1.5 transition-colors ${
                        isChecked ? 'text-emerald-300/90' : 'text-white'
                      }`}>
                        {step.title}
                      </h5>

                      <p className={`text-[11px] leading-relaxed ${
                        isChecked ? 'text-[#888888]' : 'text-[#aaaaaa]'
                      }`}>
                        {step.desc}
                      </p>

                      {step.tips && (
                        <div className="mt-3 p-2 rounded bg-[#080808] border border-[#222222] text-[10px] text-[#f27d26]/90 italic font-mono">
                          💡 Dica: {step.tips}
                        </div>
                      )}
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-[#222222] flex items-center justify-between text-[10px]">
                      <span className={isChecked ? 'text-emerald-400 font-semibold' : 'text-[#666666]'}>
                        {isChecked ? '✓ Etapa Finalizada' : 'Pendente de montagem'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Section: Complete Firmware Code */}
          <div className="space-y-3 pt-4 border-t border-[#222222]">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <h4 className="text-[10px] uppercase tracking-widest font-bold text-[#f27d26]">
                  Firmware Completo (C++ / Arduino IDE)
                </h4>
                {activeProject.libraries.length > 0 && (
                  <div className="flex items-center gap-1 text-[11px] text-[#666666] mt-0.5">
                    <span>Bibliotecas necessárias:</span>
                    <strong className="text-[#aaaaaa] font-mono">{activeProject.libraries.join(' | ')}</strong>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopyCode}
                  className="flex items-center gap-1.5 bg-[#151515] hover:bg-[#202020] text-[#f27d26] px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider border border-[#333333] hover:border-[#f27d26] transition-all"
                >
                  {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedCode ? 'Código Copiado!' : 'Copiar Código'}</span>
                </button>
                <button
                  onClick={handleDownloadIno}
                  className="flex items-center gap-1.5 bg-[#151515] hover:bg-[#202020] text-[#e0e0e0] hover:text-white px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider border border-[#333333] hover:border-[#f27d26] transition-all"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Baixar Arquivo .ino</span>
                </button>
              </div>
            </div>

            <div className="rounded-xl bg-[#050505] p-4 border border-[#222222] font-mono text-xs text-green-400/90 max-h-96 overflow-y-auto overflow-x-auto max-w-full scrollbar-thin">
              <pre className="overflow-x-auto max-w-full"><code>{activeProject.code}</code></pre>
            </div>
          </div>

          {/* Section: Next Challenges */}
          <div className="p-4 rounded-xl bg-[#151515] border border-[#f27d26]/30 text-xs text-[#cccccc]">
            <h5 className="font-bold text-[#f27d26] mb-2 flex items-center gap-1.5 uppercase text-[10px] tracking-wider">
              <Zap className="w-3.5 h-3.5" /> Desafios para Evoluir o Projeto:
            </h5>
            <ul className="space-y-1.5 list-disc list-inside text-[#aaaaaa]">
              {activeProject.nextChallenges.map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
          </div>

        </div>
      </div>
        </>
      )}
    </div>
  );
};
