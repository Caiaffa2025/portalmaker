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
  ChevronDown, 
  Grid, 
  Sun, 
  Moon, 
  Compass, 
  ArrowRight, 
  Zap, 
  SlidersHorizontal,
  Heart,
  ShoppingCart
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
  favoritesCount?: number;
  shoppingListCount?: number;
}

export interface NavGroup {
  id: string;
  name: string;
  icon: React.ReactNode;
  description: string;
  items: Array<{
    id: TabType;
    label: string;
    shortLabel: string;
    description: string;
    icon: React.ReactNode;
    badge?: string;
  }>;
}

export const NAV_GROUPS: NavGroup[] = [
  {
    id: 'hardware-group',
    name: 'Hardware & Circuitos',
    icon: <Cpu className="w-3.5 h-3.5" />,
    description: 'Placas, anatomia do silício e sensores',
    items: [
      { 
        id: 'hardware', 
        label: 'Hardware & Placas', 
        shortLabel: 'Placas',
        description: 'ESP32, Arduino, STM32, RP2040 e comparador',
        icon: <Cpu className="w-4 h-4 shrink-0" />,
        badge: 'Comparador'
      },
      { 
        id: 'electronics', 
        label: 'Eletrônica & Silício', 
        shortLabel: 'Eletrônica',
        description: 'Anatomia dos microcontroladores e conceitos',
        icon: <Layers className="w-4 h-4 shrink-0" />,
        badge: 'Guia'
      },
      { 
        id: 'components', 
        label: 'Sensores & Bancada', 
        shortLabel: 'Sensores',
        description: 'Pinagem, comunicação I2C, SPI e atuadores',
        icon: <Wrench className="w-4 h-4 shrink-0" />
      },
    ]
  },
  {
    id: 'projects-group',
    name: 'Projetos & Prática',
    icon: <FolderGit2 className="w-3.5 h-3.5" />,
    description: 'Projetos com código, schematics e IA',
    items: [
      { 
        id: 'projects', 
        label: 'Projetos Práticos', 
        shortLabel: 'Projetos',
        description: 'Firmware C++, esquemáticos e simulação',
        icon: <FolderGit2 className="w-4 h-4 shrink-0" />,
        badge: 'C++ & Schematics'
      },
      { 
        id: 'trends', 
        label: 'Inovações & TinyML', 
        shortLabel: 'TinyML & IA',
        description: 'IA na borda, ESP-NOW, LoRa e visão computacional',
        icon: <Sparkles className="w-4 h-4 shrink-0" />,
        badge: 'Tendências'
      },
      { 
        id: 'troubleshooting', 
        label: 'Troubleshooting', 
        shortLabel: 'Diagnóstico',
        description: 'Soluções para erros de compilação e brownout',
        icon: <AlertTriangle className="w-4 h-4 shrink-0" />
      },
    ]
  },
  {
    id: 'tools-group',
    name: 'Ferramentas & Aprendizado',
    icon: <Calculator className="w-3.5 h-3.5" />,
    description: 'Calculadoras, desafios e planejamento de kits',
    items: [
      { 
        id: 'calculators', 
        label: 'Calculadoras Maker', 
        shortLabel: 'Calculadoras',
        description: 'Lei de Ohm, resistores LED, bateria e divisores',
        icon: <Calculator className="w-4 h-4 shrink-0" />,
        badge: '6 em 1'
      },
      { 
        id: 'quizzes', 
        label: 'Quizzes & Badges', 
        shortLabel: 'Desafios & XP',
        description: 'Teste seu conhecimento e ganhe conquistas',
        icon: <HelpCircle className="w-4 h-4 shrink-0" />,
        badge: 'XP'
      },
      { 
        id: 'kits', 
        label: 'Guia de Compras', 
        shortLabel: 'Orçamento',
        description: 'Planejador de kit e orçamento de bancada',
        icon: <ShoppingBag className="w-4 h-4 shrink-0" />
      },
      { 
        id: 'favorites', 
        label: 'Favoritos & Compras', 
        shortLabel: 'Favoritos',
        description: 'Componentes e placas salvos, lista de compras e cálculo de custo',
        icon: <Heart className="w-4 h-4 shrink-0" />,
        badge: 'Custo R$'
      },
    ]
  }
];

export const ALL_NAV_ITEMS = NAV_GROUPS.flatMap(g => g.items);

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
  favoritesCount = 0,
  shoppingListCount = 0,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const [isMenuDropdownOpen, setIsMenuDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navTabsRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsMenuDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectTab = (tabId: TabType) => {
    setActiveTab(tabId);
    setIsMobileMenuOpen(false);
    setIsMobileSearchOpen(false);
    setIsMenuDropdownOpen(false);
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

  // Find active group for contextual pill highlight
  const activeGroup = NAV_GROUPS.find(g => g.items.some(i => i.id === activeTab)) || NAV_GROUPS[0];
  const activeItem = ALL_NAV_ITEMS.find(i => i.id === activeTab);

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#09090b]/95 backdrop-blur-md border-b border-[#27272a] text-[#f4f4f5] w-full transition-all">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 w-full">
          
          {/* Main Top Header Bar */}
          <div className="flex items-center justify-between h-14 sm:h-16 gap-2 sm:gap-4">
            
            {/* Brand & Logo */}
            <div 
              onClick={() => handleSelectTab('hardware')}
              className="flex items-center gap-2 sm:gap-2.5 cursor-pointer group select-none shrink-0"
              id="nav-logo-btn"
            >
              <div className="w-7 h-7 sm:w-8 sm:h-8 bg-[#f27d26] rounded-xl flex items-center justify-center shadow-md shadow-[#f27d26]/20 group-hover:scale-105 transition-transform">
                <span className="text-black font-black text-sm sm:text-base">M</span>
              </div>
              <div>
                <div className="flex items-center gap-1 sm:gap-1.5">
                  <span className="text-xs sm:text-base font-bold tracking-tight text-white uppercase italic truncate">
                    Mundo Maker
                  </span>
                  <span className="text-[8px] sm:text-[9px] uppercase font-bold tracking-wider px-1 sm:px-1.5 py-0.5 rounded bg-[#18181b] text-[#f27d26] border border-[#f27d26]/30">
                    PRO
                  </span>
                </div>
                <p className="text-[10px] text-[#71717a] font-normal hidden lg:block leading-none">
                  Plataforma de Prototipagem & IoT
                </p>
              </div>
            </div>

            {/* Desktop Quick Search */}
            <div className="flex-1 max-w-xs lg:max-w-sm hidden md:block">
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
            <div className="flex items-center gap-1 sm:gap-2">
              
              {/* Mobile Search Toggle */}
              <button
                onClick={() => setIsMobileSearchOpen(!isMobileSearchOpen)}
                className="md:hidden p-1.5 sm:p-2 rounded-lg bg-[#18181b] border border-[#27272a] text-[#a1a1aa] hover:text-white"
                aria-label="Buscar"
              >
                <Search className="w-4 h-4" />
              </button>

              {/* Mega Menu / All Modules Quick Explorer Dropdown */}
              <div className="relative" ref={dropdownRef}>
                <button
                  id="all-modules-dropdown-btn"
                  onClick={() => setIsMenuDropdownOpen(!isMenuDropdownOpen)}
                  className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition-all ${
                    isMenuDropdownOpen 
                      ? 'bg-[#18181b] text-[#f27d26] border-[#f27d26]' 
                      : 'bg-[#18181b] hover:bg-[#202024] border-[#27272a] text-[#f4f4f5] hover:border-[#3f3f46]'
                  }`}
                  title="Ver todos os módulos em grade organizada"
                >
                  <Grid className="w-3.5 h-3.5 text-[#f27d26]" />
                  <span className="hidden md:inline">Todos os Módulos</span>
                  <span className="md:hidden">Módulos</span>
                  <ChevronDown className={`w-3 h-3 text-[#71717a] transition-transform ${isMenuDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Popover Grid Dropdown */}
                {isMenuDropdownOpen && (
                  <div className="absolute right-0 top-full mt-2 w-[480px] lg:w-[560px] bg-[#121215] border border-[#27272a] rounded-2xl shadow-2xl p-4 z-50 animate-fadeIn">
                    <div className="flex items-center justify-between pb-3 border-b border-[#27272a] mb-3">
                      <div className="flex items-center gap-2">
                        <Compass className="w-4 h-4 text-[#f27d26]" />
                        <h4 className="text-xs font-bold uppercase tracking-wider text-white">Mapa de Módulos da Plataforma</h4>
                      </div>
                      <span className="text-[10px] text-[#71717a] font-mono">{ALL_NAV_ITEMS.length} Módulos Integrados</span>
                    </div>

                    <div className="space-y-4 max-h-[70vh] overflow-y-auto scrollbar-thin pr-1">
                      {NAV_GROUPS.map((group) => (
                        <div key={group.id} className="space-y-1.5">
                          <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#f27d26] uppercase tracking-wider px-1">
                            {group.icon}
                            <span>{group.name}</span>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                            {group.items.map((item) => {
                              const isCurActive = activeTab === item.id;
                              return (
                                <button
                                  key={item.id}
                                  onClick={() => handleSelectTab(item.id)}
                                  className={`p-2.5 rounded-xl border text-left transition-all flex flex-col justify-between ${
                                    isCurActive
                                      ? 'bg-[#18181b] border-[#f27d26] text-white shadow-sm'
                                      : 'bg-[#18181b]/50 border-[#27272a] text-[#a1a1aa] hover:border-[#3f3f46] hover:text-white hover:bg-[#18181b]'
                                  }`}
                                >
                                  <div className="flex items-center justify-between w-full mb-1">
                                    <div className={`p-1 rounded-md ${isCurActive ? 'bg-[#f27d26]/20 text-[#f27d26]' : 'bg-[#27272a] text-[#a1a1aa]'}`}>
                                      {item.icon}
                                    </div>
                                    {item.badge && (
                                      <span className="text-[9px] font-mono font-bold text-[#f27d26] bg-[#f27d26]/10 px-1 py-0.2 rounded border border-[#f27d26]/20">
                                        {item.badge}
                                      </span>
                                    )}
                                  </div>
                                  <div>
                                    <div className="text-xs font-bold truncate">{item.label}</div>
                                    <div className="text-[10px] text-[#71717a] line-clamp-1 leading-tight">{item.description}</div>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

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
              <div className="flex items-center gap-1 sm:gap-1.5 bg-[#18181b] px-2 sm:px-2.5 py-1 rounded-lg border border-[#27272a] text-xs font-semibold text-[#f27d26] shrink-0">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span className="font-mono font-bold text-[10px] sm:text-xs">{score} XP</span>
              </div>

              {/* Favorites & Shopping List Quick Trigger */}
              <button
                id="open-favorites-btn"
                onClick={() => handleSelectTab('favorites')}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition-all shrink-0 ${
                  activeTab === 'favorites'
                    ? 'bg-[#18181b] border-[#f27d26] text-[#f27d26]'
                    : 'bg-[#18181b] hover:bg-[#202024] border-[#27272a] text-[#f4f4f5] hover:border-[#3f3f46]'
                }`}
                title="Favoritos e Lista de Compras Maker"
              >
                <Heart className={`w-3.5 h-3.5 ${favoritesCount > 0 ? 'text-rose-500 fill-rose-500' : 'text-[#f27d26]'}`} />
                <span className="hidden sm:inline">Favoritos</span>
                {(favoritesCount > 0 || shoppingListCount > 0) && (
                  <span className="bg-[#f27d26] text-black text-[10px] font-black px-1.5 py-0.2 rounded-full font-mono">
                    {shoppingListCount > 0 ? shoppingListCount : favoritesCount}
                  </span>
                )}
              </button>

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
                className="flex items-center gap-1.5 bg-[#f27d26] hover:bg-[#ff8c3a] text-black font-extrabold px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-lg text-xs transition-all hover:scale-105 active:scale-95 uppercase tracking-wide shrink-0 shadow-sm"
              >
                <Bot className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span className="hidden sm:inline">Mentor IA</span>
                <span className="sm:hidden text-[10px] font-black">IA</span>
              </button>

              {/* Mobile Menu Hamburger */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-1.5 sm:p-2 rounded-lg bg-[#18181b] border border-[#27272a] text-[#a1a1aa] hover:text-white"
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

          {/* ======================================================== */}
          {/* CATEGORIZED & REFINED TAB NAVIGATION BAR */}
          {/* ======================================================== */}
          <div className="border-t border-[#27272a]/80 py-2 relative">
            <nav 
              ref={navTabsRef}
              className="flex items-center gap-1.5 overflow-x-auto scrollbar-none text-xs w-full scroll-smooth pb-0.5"
            >
              {NAV_GROUPS.map((group, gIdx) => (
                <div key={group.id} className="flex items-center gap-1 shrink-0">
                  {/* Category separator badge */}
                  {gIdx > 0 && (
                    <div className="w-[1px] h-4 bg-[#27272a] mx-1 shrink-0" />
                  )}
                  
                  {/* Tabs in this group */}
                  {group.items.map((tab) => {
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        id={`tab-btn-${tab.id}`}
                        onClick={() => handleSelectTab(tab.id)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium whitespace-nowrap text-xs transition-all shrink-0 select-none ${
                          isActive
                            ? 'bg-[#18181b] text-[#f27d26] border border-[#f27d26]/80 font-bold shadow-sm'
                            : 'text-[#a1a1aa] hover:text-[#f4f4f5] hover:bg-[#18181b]/70 border border-transparent'
                        }`}
                      >
                        <span className={isActive ? 'text-[#f27d26]' : 'text-[#71717a]'}>
                          {tab.icon}
                        </span>
                        <span>{tab.label}</span>
                        {tab.badge && (
                          <span className={`text-[9px] font-mono px-1 py-0.2 rounded font-bold uppercase ${
                            isActive ? 'bg-[#f27d26]/20 text-[#f27d26]' : 'bg-[#27272a] text-[#71717a]'
                          }`}>
                            {tab.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              ))}
            </nav>
          </div>

        </div>

        {/* Mobile Drawer Menu Modal */}
        {isMobileMenuOpen && (
          <div className="md:hidden fixed inset-0 top-14 z-50 bg-[#09090b]/95 backdrop-blur-lg p-4 animate-fadeIn overflow-y-auto">
            <div className="space-y-4 max-w-lg mx-auto pb-24">
              
              {/* Quick Actions in Mobile Drawer */}
              <div className="grid grid-cols-2 gap-2">
                {openProtoboardModal && (
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      openProtoboardModal();
                    }}
                    className="flex flex-col items-center justify-center p-3 rounded-xl border border-[#f27d26]/40 bg-[#18181b] text-[#f27d26] text-xs font-semibold shadow-sm"
                  >
                    <Grid className="w-5 h-5 mb-1 text-[#f27d26]" />
                    <span>Protoboard 830P</span>
                  </button>
                )}

                {toggleTheme && (
                  <button
                    onClick={() => {
                      toggleTheme();
                    }}
                    className="flex flex-col items-center justify-center p-3 rounded-xl border border-[#27272a] bg-[#18181b] text-xs font-semibold shadow-sm"
                  >
                    {theme === 'dark' ? <Sun className="w-5 h-5 mb-1 text-amber-400" /> : <Sun className="w-5 h-5 mb-1 text-[#ea580c]" />}
                    <span className="text-white">{theme === 'dark' ? 'Modo Escuro' : 'Modo Claro'}</span>
                  </button>
                )}
              </div>

              {/* Grouped Categorized Nav in Mobile Drawer */}
              {NAV_GROUPS.map((group) => (
                <div key={group.id} className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-[10px] uppercase font-bold text-[#f27d26] tracking-widest px-1">
                    {group.icon}
                    <span>{group.name}</span>
                  </div>

                  <div className="space-y-1">
                    {group.items.map((tab) => {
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
                            <div className="text-left">
                              <div>{tab.label}</div>
                              <div className="text-[10px] text-[#71717a] font-normal">{tab.description}</div>
                            </div>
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
              ))}

            </div>
          </div>
        )}
      </header>

      {/* ======================================================== */}
      {/* PERSISTENT MOBILE BOTTOM QUICK NAV BAR (SMARTPHONES) */}
      {/* ======================================================== */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#09090b]/95 backdrop-blur-md border-t border-[#27272a] px-2 py-1.5 pb-[calc(0.375rem+env(safe-area-inset-bottom,0px))] flex items-center justify-around">
        <button
          onClick={() => handleSelectTab('hardware')}
          className={`flex flex-col items-center justify-center py-1 px-2 rounded-lg text-[10px] font-medium transition-all ${
            activeTab === 'hardware' ? 'text-[#f27d26] font-bold' : 'text-[#a1a1aa] hover:text-white'
          }`}
        >
          <Cpu className="w-4 h-4 mb-0.5" />
          <span>Placas</span>
        </button>

        <button
          onClick={() => handleSelectTab('electronics')}
          className={`flex flex-col items-center justify-center py-1 px-2 rounded-lg text-[10px] font-medium transition-all ${
            activeTab === 'electronics' ? 'text-[#f27d26] font-bold' : 'text-[#a1a1aa] hover:text-white'
          }`}
        >
          <Layers className="w-4 h-4 mb-0.5" />
          <span>Silício</span>
        </button>

        <button
          onClick={() => handleSelectTab('projects')}
          className={`flex flex-col items-center justify-center py-1 px-2 rounded-lg text-[10px] font-medium transition-all ${
            activeTab === 'projects' ? 'text-[#f27d26] font-bold' : 'text-[#a1a1aa] hover:text-white'
          }`}
        >
          <FolderGit2 className="w-4 h-4 mb-0.5" />
          <span>Projetos</span>
        </button>

        {openProtoboardModal ? (
          <button
            onClick={() => openProtoboardModal()}
            className="flex flex-col items-center justify-center py-1 px-2 rounded-lg text-[10px] font-medium text-[#f27d26] hover:text-[#ff8c3a] transition-all"
          >
            <Grid className="w-4 h-4 mb-0.5" />
            <span>Protoboard</span>
          </button>
        ) : (
          <button
            onClick={() => handleSelectTab('calculators')}
            className={`flex flex-col items-center justify-center py-1 px-2 rounded-lg text-[10px] font-medium transition-all ${
              activeTab === 'calculators' ? 'text-[#f27d26] font-bold' : 'text-[#a1a1aa] hover:text-white'
            }`}
          >
            <Calculator className="w-4 h-4 mb-0.5" />
            <span>Cálculo</span>
          </button>
        )}

        <button
          onClick={openMentorModal}
          className="flex flex-col items-center justify-center py-1 px-2 rounded-lg text-[10px] font-bold text-[#f27d26] hover:text-[#ff8c3a] transition-all"
        >
          <Bot className="w-4 h-4 mb-0.5" />
          <span>Mentor IA</span>
        </button>
      </div>
    </>
  );
};
