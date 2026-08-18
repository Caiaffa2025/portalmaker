export type TabType = 
  | 'hardware'
  | 'electronics'
  | 'components'
  | 'projects'
  | 'trends'
  | 'troubleshooting'
  | 'calculators'
  | 'quizzes'
  | 'kits'
  | 'favorites'
  | 'mentor';

export interface ShoppingListItem {
  id: string;
  itemId: string;
  itemType: 'board' | 'component' | 'project' | 'custom';
  name: string;
  category: string;
  unitPrice: number;
  unitPriceMin?: number;
  unitPriceMax?: number;
  priceDisplay: string;
  quantity: number;
  purchased: boolean;
  notes?: string;
  sourceProjectTitle?: string;
  addedAt: string;
}

export interface FavoritesState {
  boardIds: string[];
  componentIds: string[];
  projectIds: string[];
}

export interface BoardSpec {
  id: string;
  name: string;
  family: 'arduino' | 'esp' | 'raspberry' | 'stm32' | 'pico';
  categoryTitle: string;
  tagline: string;
  badge?: string;
  mcu: string;
  architecture: string;
  clockSpeed: string;
  flashMemory: string;
  sram: string;
  operatingVoltage: string;
  inputVoltage: string;
  digitalPins: number;
  analogPins: number;
  pwmPins: number;
  wireless: string;
  strengths: string[];
  weaknesses: string[];
  whenToChoose: string;
  priceRange: string;
  pinoutSummary: {
    powerPins: string[];
    i2cPins: string;
    spiPins: string;
    uartPins: string;
    specialNotes: string;
  };
  sampleCode: string;
  iconName: string;
  difficulty: 'Iniciante' | 'Intermediário' | 'Avançado';
}

export interface ComponentItem {
  id: string;
  name: string;
  type: 'sensor' | 'actuator' | 'fabrication' | 'workbench';
  category: string;
  shortDesc: string;
  specs: Record<string, string>;
  pinout?: string[];
  wiringTip: string;
  safetyWarning?: string;
  codeSnippet?: string;
  exampleUse: string;
  priceEstimate: string;
  difficulty: 'Fácil' | 'Médio' | 'Avançado';
}

export interface ProjectStep {
  title: string;
  desc: string;
  tips?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  level: 'Iniciante' | 'Intermediário' | 'Avançado';
  tag: string;
  duration: string;
  cost: string;
  overview: string;
  boardRequired: string;
  bom: Array<{ item: string; quantity: number; purpose: string; approxCost: string }>;
  wiringTable: Array<{ componentPin: string; targetPin: string; wireColor?: string; note?: string }>;
  code: string;
  codeLanguage: 'cpp' | 'python';
  libraries: string[];
  steps: ProjectStep[];
  nextChallenges: string[];
}

export interface TroubleshootingIssue {
  id: string;
  title: string;
  boardOrTopic: string;
  severity: 'Crítico' | 'Moderado' | 'Dica';
  symptom: string;
  rootCauses: string[];
  solutions: Array<{ step: string; detail: string; warning?: string }>;
  codeSnippet?: string;
}

export interface QuizQuestion {
  id: number;
  category: 'identificacao' | 'logica' | 'eletronica' | 'iot';
  question: string;
  codeSnippet?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface BadgeItem {
  id: string;
  name: string;
  icon: string;
  description: string;
  requirement: string;
  unlocked: boolean;
}

export interface KitItem {
  id: string;
  name: string;
  category: 'Placas' | 'Sensores' | 'Atuadores' | 'Bancada' | 'Consumíveis';
  approxPriceBRL: number;
  priority: 'Essencial' | 'Recomendado' | 'Opcional';
  reason: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string | Date;
}
