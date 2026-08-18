import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HardwareHub } from './components/HardwareHub';
import { ElectronicsGuideHub } from './components/ElectronicsGuideHub';
import { ToolsSensorsHub } from './components/ToolsSensorsHub';
import { ProjectsHub } from './components/ProjectsHub';
import { TrendsHub } from './components/TrendsHub';
import { TroubleshootingHub } from './components/TroubleshootingHub';
import { CalculatorsHub } from './components/CalculatorsHub';
import { QuizHub } from './components/QuizHub';
import { KitPlannerHub } from './components/KitPlannerHub';
import { AiMentorModal } from './components/AiMentorModal';
import { UnifiedProject, ProjectDetailPage } from './components/ProjectDetailPage';
import { CircuitSchematicModal } from './components/CircuitSchematicModal';
import { TabType } from './types';
import { 
  Bot, 
  Cpu, 
  Layers,
  Wrench, 
  FolderGit2, 
  Sparkles, 
  Zap,
  CheckCircle2,
  Menu,
  Grid
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('hardware');
  const [selectedProjectPage, setSelectedProjectPage] = useState<{ id: string; type: 'general' | 'esp32'; customProject?: UnifiedProject } | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMentorOpen, setIsMentorOpen] = useState(false);
  const [mentorContext, setMentorContext] = useState('');
  const [mentorMode, setMentorMode] = useState<'chat' | 'debug' | 'project'>('chat');
  const [isProtoboardOpen, setIsProtoboardOpen] = useState(false);
  const [protoboardPresetId, setProtoboardPresetId] = useState<string | undefined>(undefined);
  const [protoboardCustomProject, setProtoboardCustomProject] = useState<UnifiedProject | undefined>(undefined);
  const [score, setScore] = useState<number>(() => {
    const saved = localStorage.getItem('mundo_maker_score');
    return saved ? parseInt(saved, 10) : 100;
  });
  const [unlockedBadges, setUnlockedBadges] = useState<string[]>(() => {
    const saved = localStorage.getItem('mundo_maker_badges');
    return saved ? JSON.parse(saved) : ['badge-solda'];
  });
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('mundo_maker_theme');
    return saved === 'dark' ? 'dark' : 'light';
  });

  useEffect(() => {
    localStorage.setItem('mundo_maker_score', score.toString());
  }, [score]);

  useEffect(() => {
    localStorage.setItem('mundo_maker_badges', JSON.stringify(unlockedBadges));
  }, [unlockedBadges]);

  useEffect(() => {
    localStorage.setItem('mundo_maker_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const handleTabChange = (tab: TabType) => {
    setSelectedProjectPage(null);
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openMentorWithContext = (context: string) => {
    setMentorContext(context);
    setMentorMode('chat');
    setIsMentorOpen(true);
  };

  const openProtoboardModal = (presetId?: string, project?: UnifiedProject) => {
    setProtoboardPresetId(presetId);
    setProtoboardCustomProject(project);
    setIsProtoboardOpen(true);
  };

  const openMentorForDebug = (errorInfo?: string) => {
    setMentorContext(errorInfo || '');
    setMentorMode('debug');
    setIsMentorOpen(true);
  };

  const openMentorForProject = () => {
    setMentorContext('');
    setMentorMode('project');
    setIsMentorOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5] flex flex-col font-sans selection:bg-[#f27d26] selection:text-black w-full max-w-full overflow-x-hidden relative">
      
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        openMentorModal={() => {
          setMentorContext('');
          setMentorMode('chat');
          setIsMentorOpen(true);
        }}
        openProtoboardModal={openProtoboardModal}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        score={score}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-8 overflow-hidden min-w-0 pb-20 md:pb-8">
        
        {/* If a full project detail page is open, render ProjectDetailPage */}
        {selectedProjectPage ? (
          <ProjectDetailPage
            projectId={selectedProjectPage.id}
            projectType={selectedProjectPage.type}
            customProject={selectedProjectPage.customProject}
            onBack={() => setSelectedProjectPage(null)}
            onSelectAnotherProject={(id, type) => setSelectedProjectPage({ id, type })}
            openMentorWithContext={openMentorWithContext}
          />
        ) : (
          <>
            {/* Render Tab Contents */}
            {activeTab === 'hardware' && (
              <HardwareHub
                openMentorWithContext={openMentorWithContext}
                onOpenElectronicsGuide={() => handleTabChange('electronics')}
                onNavigateTab={handleTabChange}
                searchQuery={searchQuery}
              />
            )}

            {activeTab === 'electronics' && (
              <ElectronicsGuideHub
                openMentorWithContext={openMentorWithContext}
                openProtoboardModal={openProtoboardModal}
                searchQuery={searchQuery}
              />
            )}

            {activeTab === 'components' && (
              <ToolsSensorsHub
                openMentorWithContext={openMentorWithContext}
                searchQuery={searchQuery}
              />
            )}

            {activeTab === 'projects' && (
              <ProjectsHub
                openMentorWithContext={openMentorWithContext}
                searchQuery={searchQuery}
                onOpenFullProject={(id, type) => setSelectedProjectPage({ id, type })}
                openProtoboardModal={openProtoboardModal}
              />
            )}

            {activeTab === 'trends' && (
              <TrendsHub
                openMentorWithContext={openMentorWithContext}
                searchQuery={searchQuery}
              />
            )}

            {activeTab === 'troubleshooting' && (
              <TroubleshootingHub
                openMentorForDebug={openMentorForDebug}
                searchQuery={searchQuery}
              />
            )}

            {activeTab === 'calculators' && (
              <CalculatorsHub />
            )}

            {activeTab === 'quizzes' && (
              <QuizHub
                score={score}
                setScore={setScore}
                unlockedBadges={unlockedBadges}
                setUnlockedBadges={setUnlockedBadges}
              />
            )}

            {activeTab === 'kits' && (
              <KitPlannerHub />
            )}
          </>
        )}

      </main>

      {/* Floating Action Button for AI Mentor (Desktop / Tablet) */}
      <div className="fixed bottom-16 md:bottom-6 right-4 sm:right-6 z-30">
        <button
          onClick={() => {
            setMentorContext('');
            setMentorMode('chat');
            setIsMentorOpen(true);
          }}
          className="group relative flex items-center gap-2 bg-[#f27d26] hover:bg-[#ff8c3a] text-black font-extrabold px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-full shadow-xl shadow-[#f27d26]/20 transition-all hover:scale-105 active:scale-95 border border-[#f27d26]/60 uppercase tracking-wide text-xs"
          id="floating-mentor-trigger"
          title="Abrir Mentor Maker IA"
        >
          <div className="relative">
            <Bot className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-emerald-400" />
          </div>
          <span className="font-extrabold pr-0.5 hidden xs:inline sm:inline">
            Mentor IA
          </span>
        </button>
      </div>

      {/* Mobile Bottom Quick Navigation Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#09090b]/95 backdrop-blur-lg border-t border-[#27272a] px-2 py-1.5 flex items-center justify-around text-[10px] font-medium text-[#a1a1aa]">
        <button
          onClick={() => handleTabChange('hardware')}
          className={`flex flex-col items-center gap-1 py-1 px-2 rounded-lg transition-colors ${
            activeTab === 'hardware' && !selectedProjectPage ? 'text-[#f27d26] font-bold' : 'hover:text-white'
          }`}
        >
          <Cpu className="w-4 h-4" />
          <span>Placas</span>
        </button>
        <button
          onClick={() => handleTabChange('electronics')}
          className={`flex flex-col items-center gap-1 py-1 px-2 rounded-lg transition-colors ${
            activeTab === 'electronics' && !selectedProjectPage ? 'text-[#f27d26] font-bold' : 'hover:text-white'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Silício</span>
        </button>
        <button
          onClick={() => handleTabChange('projects')}
          className={`flex flex-col items-center gap-1 py-1 px-2 rounded-lg transition-colors ${
            activeTab === 'projects' || selectedProjectPage ? 'text-[#f27d26] font-bold' : 'hover:text-white'
          }`}
        >
          <FolderGit2 className="w-4 h-4" />
          <span>Projetos</span>
        </button>
        <button
          onClick={() => handleTabChange('components')}
          className={`flex flex-col items-center gap-1 py-1 px-2 rounded-lg transition-colors ${
            activeTab === 'components' && !selectedProjectPage ? 'text-[#f27d26] font-bold' : 'hover:text-white'
          }`}
        >
          <Wrench className="w-4 h-4" />
          <span>Sensores</span>
        </button>
        <button
          onClick={() => {
            setMentorContext('');
            setMentorMode('chat');
            setIsMentorOpen(true);
          }}
          className="flex flex-col items-center gap-1 py-1 px-2 rounded-lg text-[#f27d26] font-bold hover:text-[#ff8c3a]"
        >
          <Bot className="w-4 h-4" />
          <span>IA</span>
        </button>
      </div>

      {/* AI Mentor Interactive Modal */}
      <AiMentorModal
        isOpen={isMentorOpen}
        onClose={() => setIsMentorOpen(false)}
        initialContext={mentorContext}
        initialMode={mentorMode}
        onOpenProjectDetail={(customProj) => {
          setSelectedProjectPage({
            id: customProj.id,
            type: customProj.type,
            customProject: customProj
          });
        }}
      />

      {/* Global Interactive Protoboard Modal */}
      {isProtoboardOpen && (
        <CircuitSchematicModal
          isOpen={isProtoboardOpen}
          onClose={() => setIsProtoboardOpen(false)}
          initialPresetId={protoboardPresetId}
          project={protoboardCustomProject}
          openMentorWithContext={openMentorWithContext}
        />
      )}

      {/* Clean Minimalist Dark Footer */}
      <footer className="mt-12 sm:mt-16 bg-[#0c0c0e] border-t border-[#27272a] py-8 sm:py-10 text-[#71717a] text-xs w-full max-w-full overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          
          <div className="space-y-2.5">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-[#f27d26] flex items-center justify-center text-black font-black text-sm">
                M
              </div>
              <span className="font-bold text-white text-sm tracking-tight uppercase italic">MUNDO MAKER PRO</span>
            </div>
            <p className="text-[#a1a1aa] text-xs leading-relaxed">
              A plataforma definitiva de engenharia de prototipagem, microcontroladores, esquemáticos e inovação IoT.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-[#f27d26] uppercase tracking-wider text-[11px] mb-2.5">
              Módulos Principais
            </h4>
            <ul className="space-y-1.5 text-xs">
              <li>
                <button onClick={() => handleTabChange('hardware')} className="hover:text-white transition-colors text-left">
                  Hardware & Placas
                </button>
              </li>
              <li>
                <button onClick={() => handleTabChange('electronics')} className="hover:text-white transition-colors text-left">
                  Eletrônica & Silício
                </button>
              </li>
              <li>
                <button onClick={() => handleTabChange('components')} className="hover:text-white transition-colors text-left">
                  Sensores & Bancada
                </button>
              </li>
              <li>
                <button onClick={() => handleTabChange('projects')} className="hover:text-white transition-colors text-left">
                  Projetos Práticos
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-[#f27d26] uppercase tracking-wider text-[11px] mb-2.5">
              Ferramentas & Diagnóstico
            </h4>
            <ul className="space-y-1.5 text-xs">
              <li>
                <button onClick={() => handleTabChange('troubleshooting')} className="hover:text-white transition-colors text-left">
                  Troubleshooting & Erros
                </button>
              </li>
              <li>
                <button onClick={() => handleTabChange('calculators')} className="hover:text-white transition-colors text-left">
                  Calculadoras Maker
                </button>
              </li>
              <li>
                <button onClick={() => handleTabChange('quizzes')} className="hover:text-white transition-colors text-left">
                  Quizzes & Desafios
                </button>
              </li>
              <li>
                <button onClick={() => handleTabChange('kits')} className="hover:text-white transition-colors text-left">
                  Guia de Compras
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-[#f27d26] uppercase tracking-wider text-[11px] mb-2.5">
              Inteligência Artificial Maker
            </h4>
            <p className="text-[11px] text-[#a1a1aa] leading-relaxed mb-3">
              Assistente inteligente para depuração de código C++, diagramas elétricos e criação de firmware.
            </p>
            <button
              onClick={() => {
                setMentorContext('');
                setMentorMode('chat');
                setIsMentorOpen(true);
              }}
              className="w-full bg-[#18181b] hover:bg-[#202024] text-[#f27d26] font-bold py-2 rounded-lg border border-[#27272a] text-xs flex items-center justify-center gap-2 transition-all hover:border-[#f27d26]"
            >
              <Bot className="w-3.5 h-3.5" />
              <span className="uppercase tracking-wider font-semibold text-[11px]">Abrir Mentor Maker IA</span>
            </button>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 pt-5 border-t border-[#27272a]/60 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#71717a] font-mono gap-2 text-center sm:text-left">
          <span>MUNDO MAKER PRO • SERIAL BAUD: 115200</span>
          <span className="flex items-center justify-center gap-1 text-[#f27d26]">
            <Zap className="w-3 h-3" /> TRANSFORMANDO CÓDIGO EM CIRCUITOS
          </span>
        </div>
      </footer>

    </div>
  );
}

