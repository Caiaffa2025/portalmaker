import { ShoppingListItem, FavoritesState, BoardSpec, ComponentItem, ProjectItem } from '../types';

export const FAVORITES_STORAGE_KEY = 'mundo_maker_favorites_v1';
export const SHOPPING_LIST_STORAGE_KEY = 'mundo_maker_shopping_list_v1';

/**
 * Extracts average, min, and max numeric values from Brazilian currency strings like:
 * "R$ 45 - R$ 90" -> { avg: 67.5, min: 45, max: 90, display: "R$ 45 - R$ 90" }
 * "R$ 25,00" -> { avg: 25, min: 25, max: 25, display: "R$ 25,00" }
 * "R$ 15.50" -> { avg: 15.5, min: 15.5, max: 15.5, display: "R$ 15,50" }
 */
export function parsePriceToNumber(priceStr: string | undefined): {
  avg: number;
  min: number;
  max: number;
  display: string;
} {
  if (!priceStr || typeof priceStr !== 'string') {
    return { avg: 0, min: 0, max: 0, display: 'R$ 0,00' };
  }

  // Find all numbers in the string (handles 45, 45.50, 45,00)
  const cleanStr = priceStr.replace(/\./g, '').replace(/,/g, '.');
  const matches = cleanStr.match(/\d+(?:\.\d+)?/g);

  if (!matches || matches.length === 0) {
    return { avg: 0, min: 0, max: 0, display: priceStr };
  }

  const numbers = matches.map(Number).filter(n => !isNaN(n));
  if (numbers.length === 0) {
    return { avg: 0, min: 0, max: 0, display: priceStr };
  }

  if (numbers.length === 1) {
    const val = numbers[0];
    return { avg: val, min: val, max: val, display: priceStr };
  }

  const min = Math.min(...numbers);
  const max = Math.max(...numbers);
  const avg = (min + max) / 2;

  return { avg, min, max, display: priceStr };
}

export function formatCurrencyBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

// Default initial state
export const DEFAULT_FAVORITES: FavoritesState = {
  boardIds: ['esp32-wroom', 'arduino-uno-r3'],
  componentIds: ['sensor-dht22', 'sensor-bmp280', 'display-oled-096'],
  projectIds: ['esp32-clima-oled'],
};

export const DEFAULT_SHOPPING_LIST: ShoppingListItem[] = [
  {
    id: 'shop-init-1',
    itemId: 'esp32-wroom',
    itemType: 'board',
    name: 'ESP32 DevKit V1 (30 pinos)',
    category: 'Placas & MCU',
    unitPrice: 42.50,
    unitPriceMin: 35,
    unitPriceMax: 50,
    priceDisplay: 'R$ 35 - R$ 50',
    quantity: 1,
    purchased: false,
    notes: 'Microcontrolador principal com Wi-Fi + Bluetooth',
    addedAt: new Date().toISOString(),
  },
  {
    id: 'shop-init-2',
    itemId: 'sensor-dht22',
    itemType: 'component',
    name: 'Sensor DHT22 / AM2302',
    category: 'Sensores Ambientais',
    unitPrice: 35.00,
    unitPriceMin: 25,
    unitPriceMax: 45,
    priceDisplay: 'R$ 25 - R$ 45',
    quantity: 1,
    purchased: false,
    notes: 'Temperatura e umidade com precisão',
    addedAt: new Date().toISOString(),
  },
  {
    id: 'shop-init-3',
    itemId: 'display-oled-096',
    itemType: 'component',
    name: 'Display OLED 0.96" I2C (SSD1306)',
    category: 'Displays & Visualizadores',
    unitPrice: 24.00,
    unitPriceMin: 18,
    unitPriceMax: 30,
    priceDisplay: 'R$ 18 - R$ 30',
    quantity: 1,
    purchased: true,
    notes: 'Display 128x64 azul/amarelo',
    addedAt: new Date().toISOString(),
  },
  {
    id: 'shop-init-4',
    itemId: 'custom-jumpers',
    itemType: 'custom',
    name: 'Kit Jumpers Macho-Macho (65 pcs) + Protoboard 830P',
    category: 'Bancada & Consumíveis',
    unitPrice: 28.00,
    unitPriceMin: 20,
    unitPriceMax: 36,
    priceDisplay: 'R$ 20 - R$ 36',
    quantity: 1,
    purchased: false,
    notes: 'Fios flexíveis para montagem na protoboard',
    addedAt: new Date().toISOString(),
  },
];

export function loadFavoritesFromStorage(): FavoritesState {
  try {
    const saved = localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        boardIds: Array.isArray(parsed.boardIds) ? parsed.boardIds : (Array.isArray(parsed.boards) ? parsed.boards : []),
        componentIds: Array.isArray(parsed.componentIds) ? parsed.componentIds : (Array.isArray(parsed.components) ? parsed.components : []),
        projectIds: Array.isArray(parsed.projectIds) ? parsed.projectIds : (Array.isArray(parsed.projects) ? parsed.projects : []),
      };
    }
  } catch (e) {
    console.warn('Erro ao carregar favoritos:', e);
  }
  return DEFAULT_FAVORITES;
}

export function saveFavoritesToStorage(favs: FavoritesState): void {
  try {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favs));
  } catch (e) {
    console.warn('Erro ao salvar favoritos:', e);
  }
}

export const getStoredFavorites = loadFavoritesFromStorage;
export const saveFavorites = saveFavoritesToStorage;

export function loadShoppingListFromStorage(): ShoppingListItem[] {
  try {
    const saved = localStorage.getItem(SHOPPING_LIST_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch (e) {
    console.warn('Erro ao carregar lista de compras:', e);
  }
  return DEFAULT_SHOPPING_LIST;
}

export function saveShoppingListToStorage(items: ShoppingListItem[]): void {
  try {
    localStorage.setItem(SHOPPING_LIST_STORAGE_KEY, JSON.stringify(items));
  } catch (e) {
    console.warn('Erro ao salvar lista de compras:', e);
  }
}

export const getStoredShoppingList = loadShoppingListFromStorage;
export const saveShoppingList = saveShoppingListToStorage;

/**
 * Creates a ShoppingListItem from a BoardSpec
 */
export function createShoppingItemFromBoard(board: BoardSpec, quantity = 1): ShoppingListItem {
  const parsed = parsePriceToNumber(board.priceRange);
  return {
    id: `board-${board.id}-${Date.now()}`,
    itemId: board.id,
    itemType: 'board',
    name: board.name,
    category: `Placa (${board.family.toUpperCase()})`,
    unitPrice: parsed.avg,
    unitPriceMin: parsed.min,
    unitPriceMax: parsed.max,
    priceDisplay: board.priceRange,
    quantity: Math.max(1, quantity),
    purchased: false,
    notes: `${board.mcu} • ${board.clockSpeed} • ${board.operatingVoltage}`,
    addedAt: new Date().toISOString(),
  };
}

/**
 * Creates a ShoppingListItem from a ComponentItem
 */
export function createShoppingItemFromComponent(comp: ComponentItem, quantity = 1): ShoppingListItem {
  const parsed = parsePriceToNumber(comp.priceEstimate);
  return {
    id: `comp-${comp.id}-${Date.now()}`,
    itemId: comp.id,
    itemType: 'component',
    name: comp.name,
    category: comp.category,
    unitPrice: parsed.avg,
    unitPriceMin: parsed.min,
    unitPriceMax: parsed.max,
    priceDisplay: comp.priceEstimate,
    quantity: Math.max(1, quantity),
    purchased: false,
    notes: comp.shortDesc,
    addedAt: new Date().toISOString(),
  };
}

/**
 * Creates an array of ShoppingListItem from project BOM
 */
export function createShoppingItemFromBom(
  projectTitle: string,
  bom: Array<{ item: string; quantity: number; approxCost: string; purpose: string }>
): ShoppingListItem[] {
  return bom.map((b, idx) => {
    const parsed = parsePriceToNumber(b.approxCost);
    return {
      id: `bom-${projectTitle.substring(0, 10).toLowerCase().replace(/[^a-z0-9]/g, '')}-${idx}-${Date.now()}`,
      itemId: `bom-item-${idx}`,
      itemType: 'project',
      name: b.item,
      category: 'BOM do Projeto',
      unitPrice: parsed.avg,
      unitPriceMin: parsed.min,
      unitPriceMax: parsed.max,
      priceDisplay: b.approxCost,
      quantity: Math.max(1, b.quantity),
      purchased: false,
      notes: `${b.purpose} (Projeto: ${projectTitle})`,
      sourceProjectTitle: projectTitle,
      addedAt: new Date().toISOString(),
    };
  });
}

/**
 * Creates a custom ShoppingListItem
 */
export function createCustomShoppingItem(
  name: string,
  category: string,
  unitPrice: number,
  quantity = 1,
  notes?: string
): ShoppingListItem {
  return {
    id: `custom-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    itemId: `custom-${Date.now()}`,
    itemType: 'custom',
    name,
    category: category || 'Geral Maker',
    unitPrice: Math.max(0, unitPrice),
    priceDisplay: formatCurrencyBRL(unitPrice),
    quantity: Math.max(1, quantity),
    purchased: false,
    notes,
    addedAt: new Date().toISOString(),
  };
}
