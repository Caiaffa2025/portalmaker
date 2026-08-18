import React, { useState, useMemo } from 'react';
import { 
  ShoppingListItem, 
  FavoritesState, 
  BoardSpec, 
  ComponentItem, 
  ProjectItem,
  TabType
} from '../types';
import { 
  BOARDS_DATA 
} from '../data/hardwareData';
import { 
  COMPONENTS_DATA 
} from '../data/componentsData';
import { 
  PROJECTS_DATA 
} from '../data/projectsData';
import { 
  ESP32_PROJECTS_GALLERY 
} from '../data/esp32ProjectsData';
import { 
  formatCurrencyBRL, 
  parsePriceToNumber,
  createShoppingItemFromBoard,
  createShoppingItemFromComponent
} from '../utils/favoritesManager';
import { 
  ShoppingCart, 
  Heart, 
  Trash2, 
  Plus, 
  Minus, 
  CheckCircle2, 
  Circle, 
  Copy, 
  Check, 
  Sparkles, 
  DollarSign, 
  Tag, 
  Layers, 
  Cpu, 
  Wrench, 
  FolderGit2, 
  ArrowRight, 
  Download, 
  Share2, 
  AlertCircle, 
  Bot, 
  RotateCcw,
  SlidersHorizontal,
  PackageCheck,
  TrendingDown,
  Info,
  ExternalLink
} from 'lucide-react';

interface FavoritesShoppingHubProps {
  favorites: FavoritesState;
  onToggleFavoriteBoard: (boardId: string) => void;
  onToggleFavoriteComponent: (componentId: string) => void;
  onToggleFavoriteProject: (projectId: string) => void;
  shoppingList: ShoppingListItem[];
  onUpdateQuantity: (id: string, newQty: number) => void;
  onTogglePurchased: (id: string) => void;
  onRemoveShoppingItem: (id: string) => void;
  onAddCustomShoppingItem: (item: Omit<ShoppingListItem, 'id' | 'addedAt'>) => void;
  onClearShoppingList: () => void;
  onClearPurchasedItems: () => void;
  onAddBoardToShopping: (board: BoardSpec, qty?: number) => void;
  onAddComponentToShopping: (comp: ComponentItem, qty?: number) => void;
  onAddProjectBomToShopping: (projectTitle: string, bom: Array<{ item: string; quantity: number; approxCost: string; purpose: string }>) => void;
  onNavigateTab: (tab: TabType) => void;
  openMentorWithContext: (context: string) => void;
}

export const FavoritesShoppingHub: React.FC<FavoritesShoppingHubProps> = ({
  favorites,
  onToggleFavoriteBoard,
  onToggleFavoriteComponent,
  onToggleFavoriteProject,
  shoppingList,
  onUpdateQuantity,
  onTogglePurchased,
  onRemoveShoppingItem,
  onAddCustomShoppingItem,
  onClearShoppingList,
  onClearPurchasedItems,
  onAddBoardToShopping,
  onAddComponentToShopping,
  onAddProjectBomToShopping,
  onNavigateTab,
  openMentorWithContext,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'cart' | 'boards' | 'components' | 'projects'>('cart');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'purchased'>('all');
  const [copiedList, setCopiedList] = useState(false);
  const [showAddCustomModal, setShowAddCustomModal] = useState(false);

  // Custom Item Form state
  const [customName, setCustomName] = useState('');
  const [customCategory, setCustomCategory] = useState('Bancada & Consumíveis');
  const [customPrice, setCustomPrice] = useState('25.00');
  const [customQty, setCustomQty] = useState(1);
  const [customNotes, setCustomNotes] = useState('');

  // Resolved entities
  const favoriteBoards = useMemo(() => {
    return BOARDS_DATA.filter(b => favorites.boardIds.includes(b.id));
  }, [favorites.boardIds]);

  const favoriteComponents = useMemo(() => {
    return COMPONENTS_DATA.filter(c => favorites.componentIds.includes(c.id));
  }, [favorites.componentIds]);

  const allProjects = useMemo(() => {
    return [...PROJECTS_DATA, ...ESP32_PROJECTS_GALLERY];
  }, []);

  const favoriteProjects = useMemo(() => {
    return allProjects.filter(p => favorites.projectIds.includes(p.id));
  }, [allProjects, favorites.projectIds]);

  // Calculations for Shopping List
  const calculations = useMemo(() => {
    let totalEstimated = 0;
    let totalMin = 0;
    let totalMax = 0;
    let purchasedTotal = 0;
    let pendingTotal = 0;
    let purchasedCount = 0;
    let totalUnits = 0;

    shoppingList.forEach(item => {
      const itemSubtotal = item.unitPrice * item.quantity;
      const minSubtotal = (item.unitPriceMin ?? item.unitPrice) * item.quantity;
      const maxSubtotal = (item.unitPriceMax ?? item.unitPrice) * item.quantity;

      totalEstimated += itemSubtotal;
      totalMin += minSubtotal;
      totalMax += maxSubtotal;
      totalUnits += item.quantity;

      if (item.purchased) {
        purchasedTotal += itemSubtotal;
        purchasedCount += 1;
      } else {
        pendingTotal += itemSubtotal;
      }
    });

    const percentPurchased = shoppingList.length > 0 ? Math.round((purchasedCount / shoppingList.length) * 100) : 0;

    return {
      totalEstimated,
      totalMin,
      totalMax,
      purchasedTotal,
      pendingTotal,
      purchasedCount,
      totalUnits,
      percentPurchased,
      itemCount: shoppingList.length,
    };
  }, [shoppingList]);

  // Filtered shopping list items
  const filteredShoppingList = useMemo(() => {
    return shoppingList.filter(item => {
      const matchStatus = 
        filterStatus === 'all' ||
        (filterStatus === 'pending' && !item.purchased) ||
        (filterStatus === 'purchased' && item.purchased);

      const matchCategory = filterCategory === 'all' || item.category.toLowerCase().includes(filterCategory.toLowerCase());

      return matchStatus && matchCategory;
    });
  }, [shoppingList, filterStatus, filterCategory]);

  const handleAddCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim()) return;

    const priceNum = parseFloat(customPrice.replace(',', '.')) || 0;

    onAddCustomShoppingItem({
      itemId: `custom-${Date.now()}`,
      itemType: 'custom',
      name: customName.trim(),
      category: customCategory,
      unitPrice: priceNum,
      unitPriceMin: priceNum * 0.85,
      unitPriceMax: priceNum * 1.15,
      priceDisplay: formatCurrencyBRL(priceNum),
      quantity: Math.max(1, customQty),
      purchased: false,
      notes: customNotes.trim(),
    });

    setCustomName('');
    setCustomPrice('25.00');
    setCustomQty(1);
    setCustomNotes('');
    setShowAddCustomModal(false);
  };

  const handleCopyFormattedList = () => {
    if (shoppingList.length === 0) return;

    let text = `🛒 *LISTA DE COMPRAS MAKER & ORÇAMENTO ESTIMADO*\n`;
    text += `*Plataforma Mundo Maker PRO*\n`;
    text += `📅 Data: ${new Date().toLocaleDateString('pt-BR')}\n`;
    text += `--------------------------------------------------\n\n`;

    shoppingList.forEach((item, idx) => {
      const statusIcon = item.purchased ? '✅ [COMPRADO]' : '⏳ [PENDENTE]';
      const subtotal = formatCurrencyBRL(item.unitPrice * item.quantity);
      text += `${idx + 1}. ${statusIcon} *${item.name}*\n`;
      text += `   • Qtd: ${item.quantity}x | Preço Un.: ${item.priceDisplay} | Subtotal: ${subtotal}\n`;
      text += `   • Categoria: ${item.category}\n`;
      if (item.notes) text += `   • Detalhe: ${item.notes}\n`;
      text += `\n`;
    });

    text += `--------------------------------------------------\n`;
    text += `💰 *Custo Total Estimado:* ${formatCurrencyBRL(calculations.totalEstimated)} (Faixa: ${formatCurrencyBRL(calculations.totalMin)} a ${formatCurrencyBRL(calculations.totalMax)})\n`;
    text += `✅ *Já Adquirido:* ${formatCurrencyBRL(calculations.purchasedTotal)} (${calculations.purchasedCount}/${calculations.itemCount} itens)\n`;
    text += `⏳ *Restante a Comprar:* ${formatCurrencyBRL(calculations.pendingTotal)}\n`;
    text += `📦 Total de Unidades: ${calculations.totalUnits} peças\n`;

    navigator.clipboard.writeText(text);
    setCopiedList(true);
    setTimeout(() => setCopiedList(false), 2500);
  };

  const handleExportCSV = () => {
    if (shoppingList.length === 0) return;
    
    const headers = ['Status', 'Item', 'Categoria', 'Quantidade', 'Preco_Unitario_Estimado_BRL', 'Subtotal_BRL', 'Faixa_Preco', 'Notas'];
    const rows = shoppingList.map(item => [
      item.purchased ? 'Comprado' : 'Pendente',
      `"${item.name.replace(/"/g, '""')}"`,
      `"${item.category.replace(/"/g, '""')}"`,
      item.quantity,
      item.unitPrice.toFixed(2),
      (item.unitPrice * item.quantity).toFixed(2),
      `"${item.priceDisplay}"`,
      `"${(item.notes || '').replace(/"/g, '""')}"`
    ]);

    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `mundo_maker_lista_compras_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleConsultMentorAboutBudget = () => {
    const itemsSummary = shoppingList
      .map(i => `- ${i.quantity}x ${i.name} (${i.priceDisplay}) [${i.purchased ? 'Comprado' : 'Pendente'}]`)
      .join('\n');

    const prompt = `Gostaria de uma análise detalhada e otimização de custo para a minha lista de compras de componentes de eletrônica e IoT:\n\n${itemsSummary}\n\nCusto Total Estimado: ${formatCurrencyBRL(calculations.totalEstimated)}.\n\nPor favor avalie:\n1. Esses componentes são compatíveis entre si em tensão e protocolo (3.3V vs 5V)?\n2. Existem alternativas mais baratas ou substitutos equivalentes para economizar?\n3. Faltou algum componente passivo essencial (resistores pull-up, capacitores de desacoplamento, jumpers, protoboard ou regulador)?`;

    openMentorWithContext(prompt);
  };

  return (
    <div className="space-y-6 sm:space-y-8 animate-fadeIn w-full max-w-full overflow-hidden min-w-0">
      
      {/* Top Hero Banner */}
      <div className="rounded-xl bg-[#121215] border border-[#27272a] p-5 sm:p-7 transition-all flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="max-w-3xl space-y-2.5">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#18181b] border border-[#27272a] text-[#f27d26] text-[11px] font-semibold uppercase tracking-wider">
            <ShoppingCart className="w-3.5 h-3.5" />
            <span>Gestor de Aquisição & Orçamento Maker</span>
          </div>

          <h1 className="text-xl sm:text-3xl font-semibold text-white tracking-tight">
            Favoritos & <span className="font-bold text-[#f27d26]">Lista de Compras de Hardware</span>
          </h1>

          <p className="text-xs sm:text-sm text-[#a1a1aa] leading-relaxed">
            Salve suas placas, sensores e circuitos prediletos, monte a lista de compras para seus projetos e calcule o custo total estimado com base nas cotações médias do mercado nacional.
          </p>
        </div>

        {/* Quick KPI Stat Box */}
        <div className="w-full lg:w-auto p-4 rounded-xl bg-[#18181b] border border-[#27272a] flex items-center gap-4 shrink-0 shadow-lg justify-between sm:justify-start">
          <div>
            <span className="text-[10px] text-[#71717a] uppercase font-bold tracking-wider block">Orçamento Total</span>
            <div className="text-lg sm:text-2xl font-bold font-mono text-[#f27d26]">
              {formatCurrencyBRL(calculations.totalEstimated)}
            </div>
            <span className="text-[10px] text-[#a1a1aa] font-mono block">
              {calculations.totalUnits} un. em {calculations.itemCount} itens
            </span>
          </div>

          <div className="h-10 w-[1px] bg-[#27272a] hidden sm:block" />

          <button
            onClick={handleConsultMentorAboutBudget}
            className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-[#f27d26] hover:bg-[#ff8c3a] text-black font-extrabold text-xs uppercase tracking-wider transition-all shadow-md shrink-0"
            title="Pedir ao Mentor IA para avaliar compatibilidade e economias"
          >
            <Bot className="w-4 h-4" />
            <span className="hidden sm:inline">Analisar com IA</span>
            <span className="sm:hidden">IA</span>
          </button>
        </div>
      </div>

      {/* Main Tab Navigation */}
      <div className="flex items-center justify-between flex-wrap gap-2 border-b border-[#27272a] pb-2">
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none max-w-full">
          <button
            onClick={() => setActiveSubTab('cart')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium uppercase tracking-wider transition-all whitespace-nowrap shrink-0 ${
              activeSubTab === 'cart'
                ? 'bg-[#18181b] text-[#f27d26] border border-[#f27d26]/70 font-bold'
                : 'bg-[#121215] text-[#a1a1aa] hover:text-white hover:bg-[#18181b] border border-[#27272a]'
            }`}
          >
            <ShoppingCart className="w-3.5 h-3.5 text-[#f27d26]" />
            <span>Lista de Compras ({shoppingList.length})</span>
          </button>

          <button
            onClick={() => setActiveSubTab('boards')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium uppercase tracking-wider transition-all whitespace-nowrap shrink-0 ${
              activeSubTab === 'boards'
                ? 'bg-[#18181b] text-[#f27d26] border border-[#f27d26]/70 font-bold'
                : 'bg-[#121215] text-[#a1a1aa] hover:text-white hover:bg-[#18181b] border border-[#27272a]'
            }`}
          >
            <Cpu className="w-3.5 h-3.5 text-cyan-400" />
            <span>Placas Favoritas ({favorites.boardIds.length})</span>
          </button>

          <button
            onClick={() => setActiveSubTab('components')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium uppercase tracking-wider transition-all whitespace-nowrap shrink-0 ${
              activeSubTab === 'components'
                ? 'bg-[#18181b] text-[#f27d26] border border-[#f27d26]/70 font-bold'
                : 'bg-[#121215] text-[#a1a1aa] hover:text-white hover:bg-[#18181b] border border-[#27272a]'
            }`}
          >
            <Wrench className="w-3.5 h-3.5 text-amber-400" />
            <span>Componentes & Sensores ({favorites.componentIds.length})</span>
          </button>

          <button
            onClick={() => setActiveSubTab('projects')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium uppercase tracking-wider transition-all whitespace-nowrap shrink-0 ${
              activeSubTab === 'projects'
                ? 'bg-[#18181b] text-[#f27d26] border border-[#f27d26]/70 font-bold'
                : 'bg-[#121215] text-[#a1a1aa] hover:text-white hover:bg-[#18181b] border border-[#27272a]'
            }`}
          >
            <FolderGit2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Projetos Salvos ({favorites.projectIds.length})</span>
          </button>
        </div>

        {activeSubTab === 'cart' && (
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowAddCustomModal(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#18181b] hover:bg-[#202024] border border-[#27272a] hover:border-[#f27d26]/60 text-xs font-semibold text-white transition-all shadow-sm"
            >
              <Plus className="w-3.5 h-3.5 text-[#f27d26]" />
              <span>+ Item Manual</span>
            </button>
          </div>
        )}
      </div>

      {/* ======================================================== */}
      {/* SUB-TAB 1: SHOPPING LIST & COST CALCULATOR */}
      {/* ======================================================== */}
      {activeSubTab === 'cart' && (
        <div className="space-y-6 animate-fadeIn">
          
          {/* Detailed Budget Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            
            {/* Total Estimated */}
            <div className="p-4 rounded-xl bg-[#121215] border border-[#27272a] space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-bold text-[#71717a] tracking-wider">Custo Estimado Médio</span>
                <DollarSign className="w-4 h-4 text-[#f27d26]" />
              </div>
              <div className="text-xl sm:text-2xl font-black font-mono text-white">
                {formatCurrencyBRL(calculations.totalEstimated)}
              </div>
              <p className="text-[10px] text-[#71717a] font-mono">
                Faixa: {formatCurrencyBRL(calculations.totalMin)} a {formatCurrencyBRL(calculations.totalMax)}
              </p>
            </div>

            {/* Pending to buy */}
            <div className="p-4 rounded-xl bg-[#121215] border border-amber-900/30 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-bold text-amber-400 tracking-wider">Pendente a Comprar</span>
                <PackageCheck className="w-4 h-4 text-amber-400" />
              </div>
              <div className="text-xl sm:text-2xl font-black font-mono text-amber-400">
                {formatCurrencyBRL(calculations.pendingTotal)}
              </div>
              <p className="text-[10px] text-[#71717a]">
                {calculations.itemCount - calculations.purchasedCount} itens restantes
              </p>
            </div>

            {/* Already Purchased */}
            <div className="p-4 rounded-xl bg-[#121215] border border-emerald-900/30 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-bold text-emerald-400 tracking-wider">Já Adquirido</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="text-xl sm:text-2xl font-black font-mono text-emerald-400">
                {formatCurrencyBRL(calculations.purchasedTotal)}
              </div>
              <p className="text-[10px] text-[#71717a]">
                {calculations.purchasedCount} de {calculations.itemCount} itens ({calculations.percentPurchased}%)
              </p>
            </div>

            {/* Progress Bar & Actions */}
            <div className="p-4 rounded-xl bg-[#121215] border border-[#27272a] space-y-2 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-[10px] uppercase font-bold text-[#71717a]">Progresso do Projeto</span>
                  <span className="font-mono font-bold text-white text-xs">{calculations.percentPurchased}%</span>
                </div>
                <div className="w-full h-2 bg-[#09090b] rounded-full overflow-hidden border border-[#27272a]">
                  <div 
                    className="h-full bg-[#f27d26] transition-all duration-500 rounded-full"
                    style={{ width: `${calculations.percentPurchased}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center gap-1.5 pt-1">
                <button
                  onClick={handleCopyFormattedList}
                  disabled={shoppingList.length === 0}
                  className="flex-1 flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg bg-[#18181b] hover:bg-[#202024] border border-[#27272a] text-[#a1a1aa] hover:text-white text-[11px] font-semibold transition-all disabled:opacity-50"
                  title="Copiar lista formatada para WhatsApp"
                >
                  {copiedList ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-[#f27d26]" />}
                  <span>{copiedList ? 'Copiado!' : 'Copiar'}</span>
                </button>

                <button
                  onClick={handleExportCSV}
                  disabled={shoppingList.length === 0}
                  className="flex items-center justify-center p-1.5 rounded-lg bg-[#18181b] hover:bg-[#202024] border border-[#27272a] text-[#a1a1aa] hover:text-white transition-all disabled:opacity-50"
                  title="Exportar como arquivo CSV/Excel"
                >
                  <Download className="w-3.5 h-3.5 text-cyan-400" />
                </button>
              </div>
            </div>

          </div>

          {/* Controls & Filter Toolbar */}
          <div className="p-3.5 sm:p-4 rounded-xl bg-[#121215] border border-[#27272a] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[11px] text-[#71717a] uppercase font-bold mr-1">Filtrar:</span>
              
              <button
                onClick={() => setFilterStatus('all')}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold uppercase tracking-wider transition-all ${
                  filterStatus === 'all'
                    ? 'bg-[#18181b] text-[#f27d26] border border-[#f27d26]/50'
                    : 'bg-[#09090b] text-[#a1a1aa] hover:text-white border border-[#27272a]'
                }`}
              >
                Todos ({shoppingList.length})
              </button>

              <button
                onClick={() => setFilterStatus('pending')}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold uppercase tracking-wider transition-all ${
                  filterStatus === 'pending'
                    ? 'bg-[#18181b] text-amber-400 border border-amber-500/50'
                    : 'bg-[#09090b] text-[#a1a1aa] hover:text-white border border-[#27272a]'
                }`}
              >
                Pendentes ({calculations.itemCount - calculations.purchasedCount})
              </button>

              <button
                onClick={() => setFilterStatus('purchased')}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold uppercase tracking-wider transition-all ${
                  filterStatus === 'purchased'
                    ? 'bg-[#18181b] text-emerald-400 border border-emerald-500/50'
                    : 'bg-[#09090b] text-[#a1a1aa] hover:text-white border border-[#27272a]'
                }`}
              >
                Comprados ({calculations.purchasedCount})
              </button>
            </div>

            {shoppingList.length > 0 && (
              <div className="flex items-center gap-2 self-end sm:self-auto">
                {calculations.purchasedCount > 0 && (
                  <button
                    onClick={onClearPurchasedItems}
                    className="text-[11px] text-[#a1a1aa] hover:text-rose-400 transition-colors"
                  >
                    Remover comprados
                  </button>
                )}
                <button
                  onClick={() => {
                    if (window.confirm('Deseja limpar todos os itens da lista de compras?')) {
                      onClearShoppingList();
                    }
                  }}
                  className="text-[11px] text-[#71717a] hover:text-rose-400 transition-colors"
                >
                  Limpar tudo
                </button>
              </div>
            )}
          </div>

          {/* Items List Table / Cards */}
          {filteredShoppingList.length === 0 ? (
            <div className="p-8 sm:p-12 text-center rounded-2xl bg-[#121215] border border-[#27272a] space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#18181b] border border-[#27272a] flex items-center justify-center mx-auto text-[#71717a]">
                <ShoppingCart className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-white">Sua Lista de Compras está vazia</h3>
              <p className="text-xs text-[#a1a1aa] max-w-md mx-auto leading-relaxed">
                Navegue pelas abas de <strong>Placas</strong>, <strong>Sensores</strong> ou <strong>Projetos</strong> e clique no ícone de favoritos ou botão "+ Adicionar à Lista" para montar seu orçamento.
              </p>
              <div className="pt-2 flex items-center justify-center gap-2 flex-wrap">
                <button
                  onClick={() => onNavigateTab('hardware')}
                  className="px-3.5 py-2 rounded-lg bg-[#18181b] hover:bg-[#202024] text-xs font-semibold text-[#f27d26] border border-[#f27d26]/40 transition-all"
                >
                  Explorar Placas
                </button>
                <button
                  onClick={() => onNavigateTab('components')}
                  className="px-3.5 py-2 rounded-lg bg-[#18181b] hover:bg-[#202024] text-xs font-semibold text-white border border-[#27272a] transition-all"
                >
                  Explorar Sensores
                </button>
                <button
                  onClick={() => setShowAddCustomModal(true)}
                  className="px-3.5 py-2 rounded-lg bg-[#f27d26] hover:bg-[#ff8c3a] text-xs font-extrabold text-black transition-all"
                >
                  + Adicionar Manualmente
                </button>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl bg-[#121215] border border-[#27272a] overflow-hidden shadow-xl">
              
              {/* Desktop Table View */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left text-xs text-[#d4d4d8] border-collapse">
                  <thead>
                    <tr className="border-b border-[#27272a] bg-[#18181b]/60 text-[10px] uppercase font-bold text-[#71717a] tracking-wider">
                      <th className="p-3.5 w-10 text-center">Status</th>
                      <th className="p-3.5">Item / Descrição</th>
                      <th className="p-3.5">Categoria</th>
                      <th className="p-3.5 text-center w-28">Quantidade</th>
                      <th className="p-3.5 text-right">Preço Un. Estimado</th>
                      <th className="p-3.5 text-right">Subtotal</th>
                      <th className="p-3.5 text-center w-14">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#27272a]">
                    {filteredShoppingList.map((item) => {
                      const subtotal = item.unitPrice * item.quantity;
                      return (
                        <tr 
                          key={item.id}
                          className={`transition-colors ${
                            item.purchased ? 'bg-[#09090b]/60 opacity-70' : 'hover:bg-[#18181b]/50'
                          }`}
                        >
                          {/* Checkbox status */}
                          <td className="p-3.5 text-center">
                            <button
                              onClick={() => onTogglePurchased(item.id)}
                              className="text-[#a1a1aa] hover:text-[#f27d26] transition-colors"
                              title={item.purchased ? 'Marcar como pendente' : 'Marcar como comprado'}
                            >
                              {item.purchased ? (
                                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                              ) : (
                                <Circle className="w-5 h-5 text-[#52525b]" />
                              )}
                            </button>
                          </td>

                          {/* Item Name & Notes */}
                          <td className="p-3.5">
                            <div className="font-bold text-white text-xs flex items-center gap-2">
                              <span className={item.purchased ? 'line-through text-[#71717a]' : ''}>
                                {item.name}
                              </span>
                              {item.itemType === 'board' && (
                                <span className="px-1.5 py-0.2 rounded text-[9px] font-mono bg-cyan-950/60 text-cyan-400 border border-cyan-500/30">
                                  MCU
                                </span>
                              )}
                            </div>
                            {item.notes && (
                              <p className="text-[11px] text-[#71717a] mt-0.5 line-clamp-1">
                                {item.notes}
                              </p>
                            )}
                          </td>

                          {/* Category */}
                          <td className="p-3.5">
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#18181b] border border-[#27272a] text-[#a1a1aa]">
                              {item.category}
                            </span>
                          </td>

                          {/* Quantity Controls */}
                          <td className="p-3.5 text-center">
                            <div className="inline-flex items-center bg-[#09090b] rounded-lg border border-[#27272a] p-0.5">
                              <button
                                onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                                className="p-1 text-[#a1a1aa] hover:text-white rounded hover:bg-[#18181b] transition-colors"
                                title="Diminuir"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-8 text-center font-mono font-bold text-xs text-white">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                                className="p-1 text-[#a1a1aa] hover:text-white rounded hover:bg-[#18181b] transition-colors"
                                title="Aumentar"
                              >
                                <Plus className="w-3 h-3 text-[#f27d26]" />
                              </button>
                            </div>
                          </td>

                          {/* Unit Price */}
                          <td className="p-3.5 text-right font-mono text-xs">
                            <div className="text-[#a1a1aa]">{formatCurrencyBRL(item.unitPrice)}</div>
                            <span className="text-[9px] text-[#52525b]">{item.priceDisplay}</span>
                          </td>

                          {/* Subtotal */}
                          <td className="p-3.5 text-right font-mono font-bold text-sm text-[#f27d26]">
                            {formatCurrencyBRL(subtotal)}
                          </td>

                          {/* Delete Action */}
                          <td className="p-3.5 text-center">
                            <button
                              onClick={() => onRemoveShoppingItem(item.id)}
                              className="p-1.5 rounded-lg text-[#71717a] hover:text-rose-400 hover:bg-rose-950/40 transition-colors"
                              title="Remover item da lista"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Mobile Cards View */}
              <div className="md:hidden divide-y divide-[#27272a]">
                {filteredShoppingList.map((item) => {
                  const subtotal = item.unitPrice * item.quantity;
                  return (
                    <div 
                      key={item.id}
                      className={`p-4 space-y-3 transition-colors ${
                        item.purchased ? 'bg-[#09090b]/60 opacity-70' : ''
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-2.5">
                          <button
                            onClick={() => onTogglePurchased(item.id)}
                            className="mt-0.5 text-[#a1a1aa] hover:text-[#f27d26]"
                          >
                            {item.purchased ? (
                              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                            ) : (
                              <Circle className="w-5 h-5 text-[#52525b] shrink-0" />
                            )}
                          </button>

                          <div>
                            <h4 className={`font-bold text-sm ${item.purchased ? 'line-through text-[#71717a]' : 'text-white'}`}>
                              {item.name}
                            </h4>
                            <span className="text-[10px] font-mono text-[#a1a1aa]">
                              {item.category}
                            </span>
                          </div>
                        </div>

                        <button
                          onClick={() => onRemoveShoppingItem(item.id)}
                          className="p-1 text-[#71717a] hover:text-rose-400"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {item.notes && (
                        <p className="text-xs text-[#71717a] pl-7">
                          {item.notes}
                        </p>
                      )}

                      <div className="flex items-center justify-between pt-2 border-t border-[#27272a]/60 pl-7">
                        <div className="flex items-center bg-[#09090b] rounded-lg border border-[#27272a] p-0.5">
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                            className="p-1 text-[#a1a1aa] hover:text-white"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-7 text-center font-mono font-bold text-xs text-white">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            className="p-1 text-[#f27d26]"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="text-right">
                          <span className="text-[10px] text-[#71717a] block">{item.priceDisplay} un.</span>
                          <span className="font-mono font-bold text-sm text-[#f27d26]">
                            {formatCurrencyBRL(subtotal)}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>
          )}

        </div>
      )}

      {/* ======================================================== */}
      {/* SUB-TAB 2: FAVORITE BOARDS */}
      {/* ======================================================== */}
      {activeSubTab === 'boards' && (
        <div className="space-y-6 animate-fadeIn">
          {favoriteBoards.length === 0 ? (
            <div className="p-8 sm:p-12 text-center rounded-2xl bg-[#121215] border border-[#27272a] space-y-3">
              <Heart className="w-10 h-10 text-[#71717a] mx-auto" />
              <h3 className="text-base font-bold text-white">Nenhuma placa favoritada</h3>
              <p className="text-xs text-[#a1a1aa] max-w-md mx-auto">
                No módulo de Placas & Microcontroladores, clique no ícone de coração de qualquer placa para salvá-la aqui.
              </p>
              <button
                onClick={() => onNavigateTab('hardware')}
                className="px-4 py-2 rounded-lg bg-[#f27d26] text-black font-extrabold text-xs uppercase tracking-wider shadow-md"
              >
                Ir para Módulo de Placas
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {favoriteBoards.map((board) => (
                <div
                  key={board.id}
                  className="rounded-xl bg-[#121215] border border-[#27272a] hover:border-[#f27d26]/60 p-4 sm:p-5 flex flex-col justify-between transition-all"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded bg-[#18181b] text-[#a1a1aa] border border-[#27272a]">
                        {board.family}
                      </span>
                      <button
                        onClick={() => onToggleFavoriteBoard(board.id)}
                        className="p-1 text-rose-400 hover:scale-110 transition-transform"
                        title="Remover dos favoritos"
                      >
                        <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
                      </button>
                    </div>

                    <h3 className="font-bold text-white text-base">{board.name}</h3>
                    <p className="text-xs text-[#a1a1aa] line-clamp-2">{board.tagline}</p>

                    <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                      <div className="p-2 rounded bg-[#09090b] border border-[#27272a]">
                        <span className="text-[9px] text-[#71717a] uppercase block">Clock</span>
                        <span className="font-mono text-white text-[11px] font-semibold">{board.clockSpeed}</span>
                      </div>
                      <div className="p-2 rounded bg-[#09090b] border border-[#27272a]">
                        <span className="text-[9px] text-[#71717a] uppercase block">Preço Médio</span>
                        <span className="font-mono text-emerald-400 text-[11px] font-semibold">{board.priceRange}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#27272a] flex items-center justify-between gap-2">
                    <button
                      onClick={() => onAddBoardToShopping(board)}
                      className="flex-1 flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg bg-[#18181b] hover:bg-[#f27d26] hover:text-black text-[#f27d26] border border-[#f27d26]/40 text-xs font-bold transition-all uppercase tracking-wider"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Adicionar às Compras</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ======================================================== */}
      {/* SUB-TAB 3: FAVORITE SENSORS & COMPONENTS */}
      {/* ======================================================== */}
      {activeSubTab === 'components' && (
        <div className="space-y-6 animate-fadeIn">
          {favoriteComponents.length === 0 ? (
            <div className="p-8 sm:p-12 text-center rounded-2xl bg-[#121215] border border-[#27272a] space-y-3">
              <Heart className="w-10 h-10 text-[#71717a] mx-auto" />
              <h3 className="text-base font-bold text-white">Nenhum componente favoritado</h3>
              <p className="text-xs text-[#a1a1aa] max-w-md mx-auto">
                No módulo de Sensores & Atuadores, salve sensores de temperatura, displays OLED, módulos relés e ferramentas de bancada para compor sua lista.
              </p>
              <button
                onClick={() => onNavigateTab('components')}
                className="px-4 py-2 rounded-lg bg-[#f27d26] text-black font-extrabold text-xs uppercase tracking-wider shadow-md"
              >
                Ir para Módulo de Sensores
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {favoriteComponents.map((comp) => (
                <div
                  key={comp.id}
                  className="rounded-xl bg-[#121215] border border-[#27272a] hover:border-[#f27d26]/60 p-4 sm:p-5 flex flex-col justify-between transition-all"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded bg-[#18181b] text-amber-400 border border-amber-500/30 font-mono">
                        {comp.category}
                      </span>
                      <button
                        onClick={() => onToggleFavoriteComponent(comp.id)}
                        className="p-1 text-rose-400 hover:scale-110 transition-transform"
                        title="Remover dos favoritos"
                      >
                        <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
                      </button>
                    </div>

                    <h3 className="font-bold text-white text-base">{comp.name}</h3>
                    <p className="text-xs text-[#a1a1aa] line-clamp-2">{comp.shortDesc}</p>

                    <div className="p-2.5 rounded bg-[#09090b] border border-[#27272a] flex items-center justify-between text-xs font-mono">
                      <span className="text-[#71717a]">Estimativa Custo:</span>
                      <span className="text-emerald-400 font-bold">{comp.priceEstimate}</span>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#27272a] flex items-center justify-between gap-2">
                    <button
                      onClick={() => onAddComponentToShopping(comp)}
                      className="flex-1 flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg bg-[#18181b] hover:bg-[#f27d26] hover:text-black text-[#f27d26] border border-[#f27d26]/40 text-xs font-bold transition-all uppercase tracking-wider"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Adicionar às Compras</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ======================================================== */}
      {/* SUB-TAB 4: FAVORITE PROJECTS & BOM IMPORTER */}
      {/* ======================================================== */}
      {activeSubTab === 'projects' && (
        <div className="space-y-6 animate-fadeIn">
          {favoriteProjects.length === 0 ? (
            <div className="p-8 sm:p-12 text-center rounded-2xl bg-[#121215] border border-[#27272a] space-y-3">
              <FolderGit2 className="w-10 h-10 text-[#71717a] mx-auto" />
              <h3 className="text-base font-bold text-white">Nenhum projeto salvo como favorito</h3>
              <p className="text-xs text-[#a1a1aa] max-w-md mx-auto">
                Favorite projetos completos para importar instantaneamente toda a lista de materiais (BOM) para o seu orçamento de compras!
              </p>
              <button
                onClick={() => onNavigateTab('projects')}
                className="px-4 py-2 rounded-lg bg-[#f27d26] text-black font-extrabold text-xs uppercase tracking-wider shadow-md"
              >
                Explorar Projetos Práticos
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {favoriteProjects.map((proj) => (
                <div
                  key={proj.id}
                  className="rounded-2xl bg-[#121215] border border-[#27272a] p-5 space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-[#18181b] text-emerald-400 border border-emerald-500/30">
                        {proj.level}
                      </span>
                      <button
                        onClick={() => onToggleFavoriteProject(proj.id)}
                        className="p-1 text-rose-400 hover:scale-110 transition-transform"
                      >
                        <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
                      </button>
                    </div>

                    <div>
                      <h3 className="text-base font-bold text-white">{proj.title}</h3>
                      <p className="text-xs text-[#a1a1aa] mt-1 line-clamp-2">{proj.overview}</p>
                    </div>

                    {/* BOM Preview */}
                    <div className="p-3 rounded-xl bg-[#09090b] border border-[#27272a] space-y-2 text-xs">
                      <div className="flex items-center justify-between text-[11px] font-semibold text-[#f27d26]">
                        <span>Lista de Materiais ({proj.bom.length} componentes):</span>
                        <span className="font-mono text-emerald-400">{proj.cost}</span>
                      </div>
                      <div className="space-y-1">
                        {proj.bom.slice(0, 3).map((b, idx) => (
                          <div key={idx} className="flex items-center justify-between text-[11px] text-[#a1a1aa]">
                            <span>• {b.quantity}x {b.item}</span>
                            <span className="font-mono text-[#71717a]">{b.approxCost}</span>
                          </div>
                        ))}
                        {proj.bom.length > 3 && (
                          <span className="text-[10px] text-[#71717a] block">
                            + {proj.bom.length - 3} outros itens no circuito...
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 flex items-center justify-between gap-2">
                    <button
                      onClick={() => onAddProjectBomToShopping(proj.title, proj.bom)}
                      className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-xl bg-[#f27d26] hover:bg-[#ff8c3a] text-black font-extrabold text-xs uppercase tracking-wider transition-all shadow-md"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      <span>Importar Todo o BOM para Compras</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL: ADD CUSTOM SHOPPING ITEM */}
      {/* ======================================================== */}
      {showAddCustomModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-md bg-[#121215] border border-[#27272a] rounded-2xl p-6 shadow-2xl space-y-4">
            
            <div className="flex items-center justify-between border-b border-[#27272a] pb-3">
              <div className="flex items-center gap-2">
                <Plus className="w-4 h-4 text-[#f27d26]" />
                <h3 className="font-bold text-white text-base">Adicionar Item Manual</h3>
              </div>
              <button
                onClick={() => setShowAddCustomModal(false)}
                className="text-[#71717a] hover:text-white text-sm"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddCustomSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="text-[11px] uppercase font-bold text-[#71717a] block mb-1">Nome do Item *</label>
                <input
                  type="text"
                  required
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  placeholder="Ex: Kit Resistores 1/4W 600pcs, Bateria 18650..."
                  className="w-full bg-[#18181b] border border-[#27272a] focus:border-[#f27d26] rounded-lg p-2.5 text-white text-xs focus:outline-none"
                  autoFocus
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] uppercase font-bold text-[#71717a] block mb-1">Preço Un. Estimado (R$)</label>
                  <input
                    type="number"
                    step="0.50"
                    min="0"
                    value={customPrice}
                    onChange={(e) => setCustomPrice(e.target.value)}
                    className="w-full bg-[#18181b] border border-[#27272a] focus:border-[#f27d26] rounded-lg p-2.5 text-white font-mono text-xs focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-[11px] uppercase font-bold text-[#71717a] block mb-1">Quantidade</label>
                  <input
                    type="number"
                    min="1"
                    value={customQty}
                    onChange={(e) => setCustomQty(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-full bg-[#18181b] border border-[#27272a] focus:border-[#f27d26] rounded-lg p-2.5 text-white font-mono text-xs focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] uppercase font-bold text-[#71717a] block mb-1">Categoria</label>
                <select
                  value={customCategory}
                  onChange={(e) => setCustomCategory(e.target.value)}
                  className="w-full bg-[#18181b] border border-[#27272a] focus:border-[#f27d26] rounded-lg p-2.5 text-white text-xs focus:outline-none cursor-pointer"
                >
                  <option value="Placas & MCU">Placas & Microcontroladores</option>
                  <option value="Sensores">Sensores & Módulos</option>
                  <option value="Atuadores & Motores">Atuadores, Servos & Relés</option>
                  <option value="Displays & LEDs">Displays & Sinalização</option>
                  <option value="Fontes & Baterias">Alimentação & Baterias</option>
                  <option value="Bancada & Consumíveis">Bancada, Jumpers & Fios</option>
                  <option value="Ferramentas">Ferramentas & Solda</option>
                  <option value="Outros">Outros</option>
                </select>
              </div>

              <div>
                <label className="text-[11px] uppercase font-bold text-[#71717a] block mb-1">Notas / Finalidade (Opcional)</label>
                <input
                  type="text"
                  value={customNotes}
                  onChange={(e) => setCustomNotes(e.target.value)}
                  placeholder="Ex: Comprar no MercadoLivre / AliExpress com frete grátis"
                  className="w-full bg-[#18181b] border border-[#27272a] focus:border-[#f27d26] rounded-lg p-2.5 text-white text-xs focus:outline-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddCustomModal(false)}
                  className="px-4 py-2 rounded-lg bg-[#18181b] hover:bg-[#202024] text-xs font-semibold text-[#a1a1aa]"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#f27d26] hover:bg-[#ff8c3a] text-black font-extrabold text-xs uppercase tracking-wider shadow-md"
                >
                  Adicionar ao Orçamento
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
};
