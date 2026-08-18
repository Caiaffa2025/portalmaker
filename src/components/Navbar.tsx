import React, { useState, useRef, useEffect } from 'react';
import { TabType } from '../types';
import { 
  Cpu, 
  Layers,
  Wrench, 
  FolderGit2, 
  Sparkles, 
  AlertTriangle, 
  Calculator, 
  HelpCircle, 
  ShoppingBag, 
  Bot,
  Search,
  CheckCircle,
  Menu,
  X,
  ChevronRight,
  Grid,
  Sun,
  Moon
} from 'lucide-react';

interface NavbarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  openMentorModal: () => void;
  openProtoboardModal?: (presetId?: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  score: number;
  theme?: 'light' | 'dark';
  toggleTheme?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  openMentorModal,
  openProtoboardModal,
  searchQuery,
  setSearchQuery,
  score,
  theme = 'light',
  toggleTheme,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const navTabsRef = useRef<HTMLDivElement>(null);

  const tabs: Array<{ id: TabType; label: string; icon: React.ReactNode }> = [
    { id: 'hardware', label: 'Hardware & Placas', icon: <Cpu className="w-4 h-4 shrink-0" /> },
    { id: 'electronics', label: 'Eletrônica & Silício', icon: <Layers className="w-4 h-4 shrink-0" /> },
    { id: 'components', label: 'Sensores & Bancada', icon: <Wrench className="w-4 h-4 shrink-0" /> },
    { id: 'projects', label: 'Projetos Práticos', icon: <FolderGit2 className="w-4 h-4 shrink-0" /> },
    { id: 'trends', label: 'Inovações & TinyML', icon: <Sparkles className="w-4 h-4 shrink-0" /> },
    { id: 'troubleshooting', label: 'Troubleshooting', icon: <AlertTriangle className="w-4 h-4 shrink-0" /> },
    { id: 'calculators', label: 'Calculadoras', icon: <Calculator className="w-4 h-4 shrink-0" /> },
    { id: 'quizzes', label: 'Quizzes & Badges', icon: <HelpCircle className="w-4 h-4 shrink-0" /> },
    { id: 'kits', label: 'Guia de Compras', icon: <ShoppingBag className="w-4 h-4 shrink-0" /> },
  ];

  const handleSelectTab = (tabId: TabType) => {
    setActiveTab(tabId);
    setIsMobileMenuOpen(false);
    setIsMobileSearchOpen(false);
  };

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 bg-[#09090b]/95 backdrop-blur-md border-b border-[#27272a] text-[#f4f4f5] w-full transition-all">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 w-full">
        
        {/* Main Header Bar */}
        <div className="flex items-center justify-between h-14 sm:h-16 gap-2 sm:gap-4">
          
          {/* Brand & Logo */}
          <div 
            onClick={() => handleSelectTab('hardware')}
            className="flex items-center gap-2.5 cursor-pointer group select-none shrink-0"
            id="nav-logo-btn"
          >
            <div className="w-7 h-7 sm:w-8 sm:h-8 bg-[#f27d26] rounded-lg flex items-center justify-center shadow-md shadow-[#f27d26]/20 group-hover:scale-105 transition-transform">
              <span className="text-black font-black text-sm sm:text-base">M</span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-sm sm:text-lg font-bold tracking-tight text-white uppercase italic">
                  Mundo Maker
                </span>
                <span className="text-[8px] sm:text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.2 rounded bg-[#18181b] text-[#f27d26] border border-[#f27d26]/30">
                  PRO
                </span>
              </div>
              <p className="text-[10px] text-[#71717a] font-normal hidden lg:block leading-none">
                Guia Definitivo de Microcontroladores & IoT
              </p>
            </div>
          </div>

          {/* Desktop Quick Search */}
          <div className="flex-1 max-w-sm hidden md:block">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#71717a]" />
              <input
                id="main-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar placas, sensores, códigos, erros..."
                className="w-full bg-[#18181b] hover:bg-[#202024] focus:bg-[#18181b] text-xs text-[#f4f4f5] placeholder-[#71717a] pl-9 pr-7 py-1.5 rounded-lg border border-[#27272a] focus:border-[#f27d26] focus:outline-none transition-all"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-[#71717a] hover:text-white"
                  aria-label="Limpar busca"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            
            {/* Mobile Search Toggle */}
            <button
              onClick={() => setIsMobileSearchOpen(!isMobileSearchOpen)}
              className="md:hidden p-2 rounded-lg bg-[#18181b] border border-[#27272a] text-[#a1a1aa] hover:text-white"
              aria-label="Buscar"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Theme Toggle Button (Claro / Escuro) */}
            {toggleTheme && (
              <button
                id="theme-toggle-btn"
                onClick={toggleTheme}
                className="flex items-center gap-1.5 p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg bg-[#18181b] hover:bg-[#202024] border border-[#27272a] hover:border-[#f27d26]/60 text-xs font-semibold transition-all shrink-0"
                title={theme === 'dark' ? 'Alternar para Modo Claro (Melhor Visualização)' : 'Alternar para Modo Escuro'}
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="w-3.5 h-3.5 text-amber-400" />
                    <span className="hidden lg:inline text-[#f4f4f5]">Claro</span>
                  </>
                ) : (
                  <>
                    <Sun className="w-3.5 h-3.5 text-[#ea580c]" />
                    <span className="hidden lg:inline text-[#0f172a]">Claro</span>
                  </>
                )}
              </button>
            )}

            {/* Score Pill */}
            <div className="flex items-center gap-1.5 bg-[#18181b] px-2.5 py-1 rounded-lg border border-[#27272a] text-xs font-semibold text-[#f27d26]">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span className="font-mono font-bold text-[11px] sm:text-xs">{score} XP</span>
            </div>

            {/* Protoboard Quick Trigger Button */}
            {openProtoboardModal && (
              <button
                id="open-protoboard-btn"
                onClick={() => openProtoboardModal()}
                className="hidden sm:flex items-center gap-1.5 bg-[#18181b] hover:bg-[#202024] border border-[#27272a] hover:border-[#f27d26] text-white hover:text-[#f27d26] font-semibold px-2.5 py-1.5 rounded-lg text-xs transition-all tracking-wide shrink-0 shadow-sm"
                title="Abrir Bancada Protoboard 830 Pontos Completa"
              >
                <Grid className="w-3.5 h-3.5 text-[#f27d26]" />
                <span className="text-xs">Protoboard</span>
              </button>
            )}

            {/* AI Mentor Trigger Button */}
            <button
              id="open-ai-mentor-btn"
              onClick={openMentorModal}
              className="flex items-center gap-1.5 bg-[#f27d26] hover:bg-[#ff8c3a] text-black font-extrabold px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-lg text-xs transition-all hover:scale-105 active:scale-95 uppercase tracking-wide shrink-0 shadow-sm"
            >
              <Bot className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">Mentor IA</span>
              <span className="sm:hidden text-[11px]">IA</span>
            </button>

            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg bg-[#18181b] border border-[#27272a] text-[#a1a1aa] hover:text-white"
              aria-label="Menu"
            >
              {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>

        </div>

        {/* Mobile Search Dropdown */}
        {isMobileSearchOpen && (
          <div className="md:hidden pb-3 pt-1 border-t border-[#27272a] animate-fadeIn">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#71717a]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar placas, sensores, códigos..."
                className="w-full bg-[#18181b] text-xs text-[#f4f4f5] placeholder-[#71717a] pl-9 pr-7 py-2 rounded-lg border border-[#27272a] focus:border-[#f27d26] focus:outline-none"
                autoFocus
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-[#71717a] hover:text-white"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        )}

        {/* Horizontal Navigation Tabs Bar */}
        <nav 
          ref={navTabsRef}
          className="flex space-x-1 overflow-x-auto scrollbar-none py-1.5 border-t border-[#27272a]/60 text-xs w-full scroll-smooth"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`tab-btn-${tab.id}`}
                onClick={() => handleSelectTab(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium whitespace-nowrap text-xs transition-all shrink-0 select-none ${
                  isActive
                    ? 'bg-[#18181b] text-[#f27d26] border border-[#f27d26]/60 font-semibold shadow-sm'
                    : 'text-[#a1a1aa] hover:text-[#f4f4f5] hover:bg-[#18181b]/50'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Mobile Drawer Menu Modal */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-14 z-50 bg-[#09090b]/95 backdrop-blur-lg p-4 animate-fadeIn overflow-y-auto">
          <div className="space-y-2 max-w-lg mx-auto">
            <div className="text-[10px] uppercase font-bold text-[#f27d26] tracking-widest px-2 mb-3">
              Módulos e Ferramentas Maker
            </div>

            {openProtoboardModal && (
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  openProtoboardModal();
                }}
                className="w-full flex items-center justify-between p-3 rounded-xl border border-[#f27d26]/40 bg-[#18181b] text-[#f27d26] text-xs font-semibold shadow-sm mb-2"
              >
                <div className="flex items-center gap-3">
                  <Grid className="w-4 h-4 text-[#f27d26]" />
                  <span>Bancada Protoboard 830 Pontos</span>
                </div>
                <span className="text-[10px] uppercase font-bold bg-[#f27d26] text-black px-2 py-0.5 rounded">100% Interativa</span>
              </button>
            )}

            {toggleTheme && (
              <button
                onClick={() => {
                  toggleTheme();
                }}
                className="w-full flex items-center justify-between p-3 rounded-xl border border-[#27272a] bg-[#18181b] text-xs font-semibold shadow-sm mb-2"
              >
                <div className="flex items-center gap-3">
                  {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Sun className="w-4 h-4 text-[#ea580c]" />}
                  <span className="text-white">Tema Visual</span>
                </div>
                <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-[#27272a] text-[#f27d26]">
                  {theme === 'dark' ? 'Modo Escuro' : 'Modo Claro'}
                </span>
              </button>
            )}

            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleSelectTab(tab.id)}
                  className={`w-full flex items-center justify-between p-3 rounded-xl border text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-[#18181b] border-[#f27d26] text-[#f27d26]'
                      : 'bg-[#121215] border-[#27272a] text-[#d4d4d8] hover:bg-[#18181b]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={isActive ? 'text-[#f27d26]' : 'text-[#71717a]'}>
                      {tab.icon}
                    </span>
                    <span>{tab.label}</span>
                  </div>
                  {isActive ? (
                    <span className="w-2 h-2 rounded-full bg-[#f27d26]" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-[#52525b]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};


