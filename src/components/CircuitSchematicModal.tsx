import React, { useState, useRef, useEffect, useCallback } from 'react';
import { 
  X, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  Maximize2, 
  Minimize2, 
  Layers, 
  Zap, 
  Cpu, 
  CheckCircle2, 
  Circle, 
  AlertTriangle, 
  Printer, 
  Copy, 
  Check, 
  Bot, 
  Sparkles, 
  Move,
  Grid,
  ListOrdered,
  ChevronRight,
  ChevronLeft,
  ShieldAlert,
  HelpCircle,
  Eye,
  Activity,
  Sliders,
  CheckCircle,
  Scan,
  Compass,
  Keyboard,
  Crosshair,
  MapPin,
  Plus,
  Minus,
  PanelRightClose,
  PanelRightOpen
} from 'lucide-react';
import { UnifiedProject } from './ProjectDetailPage';

export interface CircuitSchematicModalProps {
  isOpen: boolean;
  onClose: () => void;
  project?: UnifiedProject;
  initialPresetId?: string;
  openMentorWithContext?: (context: string) => void;
}

interface ComponentNode {
  id: string;
  name: string;
  type: 'board' | 'display' | 'sensor' | 'actuator' | 'relay' | 'servo' | 'resistor' | 'led' | 'button' | 'other';
  x: number;
  y: number;
  width: number;
  height: number;
  pins: Array<{
    name: string;
    label: string;
    side: 'left' | 'right' | 'top' | 'bottom';
    offset: number;
    type: 'power' | 'ground' | 'i2c' | 'spi' | 'digital' | 'analog' | 'pwm';
    holeCoordinate?: string;
  }>;
}

// Built-in famous presets for quick breadboard exploration
export const PROTOBOARD_CIRCUIT_PRESETS: Array<{
  id: string;
  title: string;
  boardName: string;
  description: string;
  project: UnifiedProject;
}> = [
  {
    id: 'esp32-clima-oled',
    title: 'Estação Clima OLED & DHT22',
    boardName: 'ESP32 DevKit V1 (30 pinos)',
    description: 'Leitura digital de temperatura e umidade com DHT22 e gráficos em tempo real no display OLED 0.96" SSD1306 via barramento I2C.',
    project: {
      id: 'esp32-clima-oled',
      type: 'esp32',
      title: 'Estação Meteorológica com Display OLED e DHT22',
      level: 'Iniciante',
      category: 'Sensores & I2C',
      duration: '45 min',
      cost: 'R$ 75,00',
      boardRequired: 'ESP32 DevKit V1 (30 pinos)',
      overview: 'Montagem completa na protoboard 830 pontos conectando sensor DHT22 e display OLED SSD1306.',
      codeLanguage: 'cpp',
      code: '// Exemplo Arduino C++ para ESP32 + OLED + DHT22',
      libraries: ['Adafruit_SSD1306', 'DHT sensor library', 'Wire'],
      bom: [
        { item: 'ESP32 DevKit V1 30 pinos', quantity: 1, approxCost: 'R$ 38,00', purpose: 'Microcontrolador principal' },
        { item: 'Display OLED 0.96" SSD1306 I2C', quantity: 1, approxCost: 'R$ 22,00', purpose: 'Exibição de dados' },
        { item: 'Sensor DHT22 / AM2302', quantity: 1, approxCost: 'R$ 15,00', purpose: 'Temperatura e Umidade' },
        { item: 'Protoboard 830 pontos', quantity: 1, approxCost: 'R$ 18,00', purpose: 'Bancada de montagem' },
        { item: 'Jumpers Macho-Macho', quantity: 8, approxCost: 'R$ 5,00', purpose: 'Conexões elétricas' },
      ],
      wiring: [
        { pin: '3V3', target: 'Display OLED VCC', wireColor: 'Laranja', voltage: '3.3V', function: 'Alimentação positiva do display' },
        { pin: 'GND', target: 'Display OLED GND', wireColor: 'Preto', voltage: 'GND', function: 'Terra comum' },
        { pin: 'GPIO 21 (SDA)', target: 'Display OLED SDA', wireColor: 'Azul', voltage: '3.3V', function: 'Linha de dados I2C' },
        { pin: 'GPIO 22 (SCL)', target: 'Display OLED SCL', wireColor: 'Amarelo', voltage: '3.3V', function: 'Linha de clock I2C' },
        { pin: 'VIN (5V)', target: 'Sensor DHT22 VCC', wireColor: 'Vermelho', voltage: '5V', function: 'Alimentação do sensor' },
        { pin: 'GND', target: 'Sensor DHT22 GND', wireColor: 'Preto', voltage: 'GND', function: 'Terra do sensor' },
        { pin: 'GPIO 4', target: 'Sensor DHT22 DATA', wireColor: 'Verde', voltage: '3.3V', function: 'Leitura de dados digitais do DHT22' },
      ],
      steps: [
        { title: 'Encaixe do ESP32 na Protoboard', desc: 'Posicione o ESP32 sobre o canal central divisor da protoboard.' },
        { title: 'Alimentação dos Barramentos', desc: 'Ligue 3.3V ao barramento (+) e GND ao barramento (-).' },
        { title: 'Conexão do OLED SSD1306', desc: 'Conecte SDA ao GPIO 21 e SCL ao GPIO 22.' },
        { title: 'Conexão do Sensor DHT22', desc: 'Conecte o pino DATA ao GPIO 4 com resistor pull-up.' },
      ]
    }
  },
  {
    id: 'arduino-sonar-lcd',
    title: 'Sonar Ultrassônico com LCD 16x2',
    boardName: 'Arduino Uno R3 (ATmega328P)',
    description: 'Radar medidor de distância com sensor ultrassônico HC-SR04 e exibição de centímetros no display LCD 16x2 I2C.',
    project: {
      id: 'arduino-sonar-lcd',
      type: 'general',
      title: 'Trena Ultrassônica com Arduino e LCD 16x2 I2C',
      level: 'Iniciante',
      category: 'Ultrassônico & Displays',
      duration: '40 min',
      cost: 'R$ 60,00',
      boardRequired: 'Arduino Uno R3',
      overview: 'Circuito com sensor HC-SR04 e módulo I2C PCF8574 para LCD 16x2.',
      codeLanguage: 'cpp',
      code: '// Exemplo Arduino C++ para Ultrassônico + LCD',
      libraries: ['LiquidCrystal_I2C', 'Wire'],
      bom: [
        { item: 'Arduino Uno R3', quantity: 1, approxCost: 'R$ 45,00', purpose: 'Placa controladora' },
        { item: 'Sensor HC-SR04', quantity: 1, approxCost: 'R$ 12,00', purpose: 'Medição de distância' },
        { item: 'Display LCD 16x2 com I2C', quantity: 1, approxCost: 'R$ 24,00', purpose: 'Visualização' },
      ],
      wiring: [
        { pin: '5V', target: 'Barramento VCC (+)', wireColor: 'Vermelho', voltage: '5V', function: 'Alimentação 5V' },
        { pin: 'GND', target: 'Barramento GND (-)', wireColor: 'Preto', voltage: 'GND', function: 'Terra comum' },
        { pin: 'D9', target: 'Sensor HC-SR04 TRIG', wireColor: 'Verde', voltage: '5V', function: 'Pulso de disparo ultrassônico' },
        { pin: 'D10', target: 'Sensor HC-SR04 ECHO', wireColor: 'Amarelo', voltage: '5V', function: 'Retorno do eco ultrassônico' },
        { pin: 'A4 (SDA)', target: 'Display LCD SDA', wireColor: 'Azul', voltage: '5V', function: 'Dados I2C' },
        { pin: 'A5 (SCL)', target: 'Display LCD SCL', wireColor: 'Amarelo', voltage: '5V', function: 'Clock I2C' },
      ],
      steps: [
        { title: 'Alimentação 5V e GND', desc: 'Ligue os pinos 5V e GND do Arduino na protoboard.' },
        { title: 'Conexão do Sensor HC-SR04', desc: 'Ligue TRIG ao pino 9 e ECHO ao pino 10.' },
        { title: 'Conexão do Display LCD I2C', desc: 'Ligue SDA ao A4 e SCL ao A5.' },
      ]
    }
  },
  {
    id: 'esp32-rele-solo',
    title: 'Irrigação IoT: Solo & Relé 5V',
    boardName: 'ESP32 DevKit V1 (30 pinos)',
    description: 'Sistema automático de controle de bomba d\'água via sensor de umidade de solo capacitivo e acionamento por relé optoacoplado.',
    project: {
      id: 'esp32-rele-solo',
      type: 'esp32',
      title: 'Sistema de Irrigação Inteligente com Relé e Sensor de Solo',
      level: 'Intermediário',
      category: 'Automação & IoT',
      duration: '1h 10min',
      cost: 'R$ 85,00',
      boardRequired: 'ESP32 DevKit V1',
      overview: 'Acionamento seguro de cargas elétricas com módulo relé 5V e leitura analógica ADC.',
      codeLanguage: 'cpp',
      code: '// Exemplo C++ para Irrigação IoT',
      libraries: ['WiFi', 'WebServer'],
      bom: [
        { item: 'ESP32 DevKit V1', quantity: 1, approxCost: 'R$ 38,00', purpose: 'Controle e Wi-Fi' },
        { item: 'Módulo Relé 5V 1 Canal', quantity: 1, approxCost: 'R$ 10,00', purpose: 'Acionamento de bomba/válvula' },
        { item: 'Sensor Capacitivo de Solo v1.2', quantity: 1, approxCost: 'R$ 14,00', purpose: 'Leitura de umidade' },
      ],
      wiring: [
        { pin: 'VIN (5V)', target: 'Módulo Relé VCC', wireColor: 'Vermelho', voltage: '5V', function: 'Alimentação da bobina do relé' },
        { pin: 'GND', target: 'Módulo Relé GND', wireColor: 'Preto', voltage: 'GND', function: 'Terra comum' },
        { pin: 'GPIO 26', target: 'Módulo Relé IN', wireColor: 'Verde', voltage: '3.3V', function: 'Sinal digital de acionamento' },
        { pin: '3V3', target: 'Sensor de Solo VCC', wireColor: 'Laranja', voltage: '3.3V', function: 'Alimentação do sensor de solo' },
        { pin: 'GND', target: 'Sensor de Solo GND', wireColor: 'Preto', voltage: 'GND', function: 'Terra do sensor' },
        { pin: 'GPIO 34 (ADC1_CH6)', target: 'Sensor de Solo AOUT', wireColor: 'Amarelo', voltage: 'ADC', function: 'Leitura analógica da umidade' },
      ],
      steps: [
        { title: 'Conexão do Relé', desc: 'Ligue VCC a 5V, GND a GND e IN ao GPIO 26.' },
        { title: 'Conexão do Sensor de Solo', desc: 'Alimente com 3.3V e ligue a saída AOUT ao pino analógico GPIO 34.' },
      ]
    }
  },
  {
    id: 'esp32-servo-pot',
    title: 'Controle de Servo Motor & Potenciômetro',
    boardName: 'ESP32 DevKit V1 (30 pinos)',
    description: 'Ajuste de ângulo de 0° a 180° no micro servomotor SG90 com sinal PWM responsivo lido a partir de um potenciômetro linear de 10kΩ.',
    project: {
      id: 'esp32-servo-pot',
      type: 'esp32',
      title: 'Controle de Posição de Servo SG90 com Potenciômetro 10k',
      level: 'Iniciante',
      category: 'Motores & PWM',
      duration: '35 min',
      cost: 'R$ 55,00',
      boardRequired: 'ESP32 DevKit V1',
      overview: 'Circuito prático demonstrando geração de pulsos PWM com o periférico LEDC do ESP32.',
      codeLanguage: 'cpp',
      code: '// Exemplo Servo + Potenciômetro',
      libraries: ['ESP32Servo'],
      bom: [
        { item: 'ESP32 DevKit V1', quantity: 1, approxCost: 'R$ 38,00', purpose: 'Microcontrolador' },
        { item: 'Micro Servo SG90 9g', quantity: 1, approxCost: 'R$ 15,00', purpose: 'Atuador rotativo' },
        { item: 'Potenciômetro Linear 10k', quantity: 1, approxCost: 'R$ 4,00', purpose: 'Entrada analógica' },
      ],
      wiring: [
        { pin: 'VIN (5V)', target: 'Servo SG90 VCC (Vermelho)', wireColor: 'Vermelho', voltage: '5V', function: 'Alimentação do motor' },
        { pin: 'GND', target: 'Servo SG90 GND (Marrom)', wireColor: 'Preto', voltage: 'GND', function: 'Terra comum' },
        { pin: 'GPIO 18', target: 'Servo SG90 Sinal (Laranja)', wireColor: 'Laranja', voltage: 'PWM', function: 'Pulsos PWM 50Hz' },
        { pin: '3V3', target: 'Potenciômetro Pino 1', wireColor: 'Laranja', voltage: '3.3V', function: 'Referência positiva' },
        { pin: 'GND', target: 'Potenciômetro Pino 3', wireColor: 'Preto', voltage: 'GND', function: 'Referência terra' },
        { pin: 'GPIO 32 (ADC1_CH4)', target: 'Potenciômetro Pino 2 (Cursor)', wireColor: 'Amarelo', voltage: 'ADC', function: 'Leitura de tensão analógica' },
      ],
      steps: [
        { title: 'Conexão do Potenciômetro', desc: 'Ligue as extremidades em 3.3V e GND, e o pino central ao GPIO 32.' },
        { title: 'Conexão do Servo Motor', desc: 'Ligue o fio marrom ao GND, vermelho ao VIN (5V) e laranja ao GPIO 18.' },
      ]
    }
  }
];

export const CircuitSchematicModal: React.FC<CircuitSchematicModalProps> = ({
  isOpen,
  onClose,
  project: initialProject,
  initialPresetId,
  openMentorWithContext,
}) => {
  // Current active project
  const [selectedPresetId, setSelectedPresetId] = useState<string>(initialPresetId || (initialProject ? 'current-project' : 'esp32-clima-oled'));
  
  const currentProject: UnifiedProject = (() => {
    if (selectedPresetId === 'current-project' && initialProject) {
      return initialProject;
    }
    const foundPreset = PROTOBOARD_CIRCUIT_PRESETS.find(p => p.id === selectedPresetId);
    if (foundPreset) return foundPreset.project;
    return initialProject || PROTOBOARD_CIRCUIT_PRESETS[0].project;
  })();

  // Zoom & Pan state
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(true);
  const [showMiniMap, setShowMiniMap] = useState<boolean>(true);
  const [showKeyboardHelp, setShowKeyboardHelp] = useState<boolean>(false);
  const [zoomToast, setZoomToast] = useState<{ text: string; visible: boolean }>({ text: '', visible: false });
  const toastTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const modalContainerRef = useRef<HTMLDivElement>(null);

  // View modes: 'breadboard' (Realistic Proto), 'schematic' (CAD Schematic), 'stages' (Step-by-step Assembly)
  const [viewMode, setViewMode] = useState<'breadboard' | 'schematic' | 'stages'>('breadboard');
  const [currentStage, setCurrentStage] = useState<number>(1);
  const [highlightedPin, setHighlightedPin] = useState<string | null>(null);
  const [hoveredHole, setHoveredHole] = useState<{ row: number; col: string; rail?: string } | null>(null);
  const [selectedRailProbe, setSelectedRailProbe] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<'all' | 'power' | 'i2c' | 'digital' | 'analog'>('all');
  const [showParticles, setShowParticles] = useState<boolean>(true);
  const [copiedWireTable, setCopiedWireTable] = useState<boolean>(false);

  // Touch pinch-to-zoom state
  const touchStateRef = useRef<{
    distance: number;
    initialZoom: number;
    initialPan: { x: number; y: number };
  } | null>(null);

  // Wire assembly checklist saved in localStorage
  const [assembledWires, setAssembledWires] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(`assembled_wires_${currentProject.id}`);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const svgContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(`assembled_wires_${currentProject.id}`, JSON.stringify(assembledWires));
    } catch (e) {
      console.error(e);
    }
  }, [assembledWires, currentProject.id]);

  // Display temporary zoom toast notification
  const triggerZoomToast = useCallback((val: number, label?: string) => {
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    const pct = Math.round(val * 100);
    const tag = label || (pct < 75 ? 'Visão Geral' : pct > 250 ? 'Modo Macro / Detalhes' : 'Escala Padrão');
    setZoomToast({ text: `${pct}% • ${tag}`, visible: true });
    toastTimeoutRef.current = setTimeout(() => {
      setZoomToast((prev) => ({ ...prev, visible: false }));
    }, 1100);
  }, []);

  // Zoom handlers
  const handleZoomIn = useCallback((step = 0.25) => {
    setZoom((prev) => {
      const next = Math.min(Number((prev + step).toFixed(2)), 5.0);
      triggerZoomToast(next);
      return next;
    });
  }, [triggerZoomToast]);

  const handleZoomOut = useCallback((step = 0.25) => {
    setZoom((prev) => {
      const next = Math.max(Number((prev - step).toFixed(2)), 0.35);
      triggerZoomToast(next);
      return next;
    });
  }, [triggerZoomToast]);

  const handleSetDirectZoom = useCallback((targetZoom: number, label?: string) => {
    const clamped = Math.min(Math.max(Number(targetZoom.toFixed(2)), 0.35), 5.0);
    setZoom(clamped);
    triggerZoomToast(clamped, label);
  }, [triggerZoomToast]);

  const handleResetZoom = useCallback(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setSelectedRailProbe(null);
    triggerZoomToast(1, 'Escala 1:1 (Centro)');
  }, [triggerZoomToast]);

  const handleFitToScreen = useCallback(() => {
    if (!svgContainerRef.current) {
      handleResetZoom();
      return;
    }
    const rect = svgContainerRef.current.getBoundingClientRect();
    // SVG standard viewBox is 1080 x 780
    const scaleX = (rect.width * 0.94) / 1080;
    const scaleY = (rect.height * 0.94) / 780;
    const fitScale = Math.min(Math.max(Number(Math.min(scaleX, scaleY).toFixed(2)), 0.45), 2.2);
    setZoom(fitScale);
    setPan({ x: 0, y: 0 });
    triggerZoomToast(fitScale, 'Ajustado à Tela');
  }, [handleResetZoom, triggerZoomToast]);

  // Fullscreen toggle with Fullscreen API + Fallback and auto-fit
  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        if (modalContainerRef.current && modalContainerRef.current.requestFullscreen) {
          await modalContainerRef.current.requestFullscreen().catch(() => {});
        }
        setIsFullscreen(true);
        triggerZoomToast(zoom, 'Modo Tela Cheia (100% Imersivo)');
      } else {
        if (document.exitFullscreen) {
          await document.exitFullscreen().catch(() => {});
        }
        setIsFullscreen(false);
        triggerZoomToast(zoom, 'Janela Restaurada');
      }
    } catch {
      setIsFullscreen((prev) => {
        const next = !prev;
        triggerZoomToast(zoom, next ? 'Modo Tela Cheia (Expandido)' : 'Janela Restaurada');
        return next;
      });
    }

    setTimeout(() => {
      handleFitToScreen();
    }, 180);
  }, [handleFitToScreen, triggerZoomToast, zoom]);

  // Listen to browser native fullscreen change
  useEffect(() => {
    const handleFullscreenChange = () => {
      const isNowFullscreen = Boolean(document.fullscreenElement);
      setIsFullscreen(isNowFullscreen);
      if (isNowFullscreen) {
        setTimeout(() => handleFitToScreen(), 180);
      }
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, [handleFitToScreen]);

  // Reset zoom & pan when opening or changing project
  useEffect(() => {
    if (isOpen) {
      setZoom(1);
      setPan({ x: 0, y: 0 });
      setHighlightedPin(null);
      setSelectedRailProbe(null);
      setCurrentStage(1);
    }
  }, [isOpen, selectedPresetId, currentProject.id]);

  // Global Keyboard Shortcuts
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement)?.tagName)) return;

      if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        handleZoomIn(0.25);
      } else if (e.key === '-' || e.key === '_') {
        e.preventDefault();
        handleZoomOut(0.25);
      } else if (e.key === '0') {
        e.preventDefault();
        handleResetZoom();
      } else if (e.key.toLowerCase() === 'f') {
        e.preventDefault();
        handleFitToScreen();
      } else if (e.key.toLowerCase() === 't' || e.key === 'F11') {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.key.toLowerCase() === 'm') {
        e.preventDefault();
        setShowMiniMap((prev) => !prev);
      } else if (e.key.toLowerCase() === 'h' || e.key === '?') {
        e.preventDefault();
        setShowKeyboardHelp((prev) => !prev);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setPan((prev) => ({ ...prev, x: prev.x + 45 }));
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setPan((prev) => ({ ...prev, x: prev.x - 45 }));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setPan((prev) => ({ ...prev, y: prev.y + 45 }));
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setPan((prev) => ({ ...prev, y: prev.y - 45 }));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleZoomIn, handleZoomOut, handleResetZoom, handleFitToScreen, toggleFullscreen]);

  if (!isOpen) return null;

  const toggleAssembledWire = (wireId: string) => {
    setAssembledWires((prev) => ({ ...prev, [wireId]: !prev[wireId] }));
  };

  // Mouse pan handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    setIsDragging(true);
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setPan({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  };

  const handleMouseUp = () => setIsDragging(false);

  // Touch pan & pinch-to-zoom handlers for mobile / tablet
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      setIsDragging(true);
      setDragStart({ x: e.touches[0].clientX - pan.x, y: e.touches[0].clientY - pan.y });
      touchStateRef.current = null;
    } else if (e.touches.length === 2) {
      setIsDragging(false);
      const t1 = e.touches[0];
      const t2 = e.touches[1];
      const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
      touchStateRef.current = {
        distance: dist,
        initialZoom: zoom,
        initialPan: { ...pan },
      };
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 1 && isDragging) {
      setPan({
        x: e.touches[0].clientX - dragStart.x,
        y: e.touches[0].clientY - dragStart.y,
      });
    } else if (e.touches.length === 2 && touchStateRef.current) {
      const t1 = e.touches[0];
      const t2 = e.touches[1];
      const currentDist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
      const scaleFactor = currentDist / touchStateRef.current.distance;
      const newZoom = Math.min(Math.max(Number((touchStateRef.current.initialZoom * scaleFactor).toFixed(2)), 0.35), 5.0);
      setZoom(newZoom);
      triggerZoomToast(newZoom);
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
    touchStateRef.current = null;
  };

  // Cursor-centered Wheel Zoom
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (!svgContainerRef.current) return;

    const rect = svgContainerRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left - rect.width / 2;
    const mouseY = e.clientY - rect.top - rect.height / 2;

    const zoomDelta = e.deltaY < 0 ? 1.15 : 0.87;
    const newZoom = Math.min(Math.max(Number((zoom * zoomDelta).toFixed(2)), 0.35), 5.0);

    if (newZoom === zoom) return;

    // Calculate world coordinates so the point under cursor remains steady
    const worldX = (mouseX - pan.x) / zoom;
    const worldY = (mouseY - pan.y) / zoom;

    const newPanX = mouseX - worldX * newZoom;
    const newPanY = mouseY - worldY * newZoom;

    setZoom(newZoom);
    setPan({ x: Math.round(newPanX), y: Math.round(newPanY) });
    triggerZoomToast(newZoom);
  };

  // Double click to focus and zoom in or out
  const handleDoubleClick = (e: React.MouseEvent) => {
    if (!svgContainerRef.current) return;
    const rect = svgContainerRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left - rect.width / 2;
    const mouseY = e.clientY - rect.top - rect.height / 2;

    if (zoom < 1.9) {
      const targetZoom = 2.4;
      const worldX = (mouseX - pan.x) / zoom;
      const worldY = (mouseY - pan.y) / zoom;
      const newPanX = -worldX * targetZoom;
      const newPanY = -worldY * targetZoom;
      setZoom(targetZoom);
      setPan({ x: Math.round(newPanX), y: Math.round(newPanY) });
      triggerZoomToast(targetZoom, 'Foco Detalhado (240%)');
    } else {
      handleFitToScreen();
    }
  };

  const handleCopyWiringTable = () => {
    const text = currentProject.wiring
      .map((w, idx) => `${idx + 1}. [${w.pin}] ---> [${w.target}] | Cor: ${w.wireColor} | Nível: ${w.voltage} | Função: ${w.function}`)
      .join('\n');
    navigator.clipboard.writeText(`ESQUEMA DE MONTAGEM NA PROTOBOARD - ${currentProject.title}\nPlaca: ${currentProject.boardRequired}\n\n${text}`);
    setCopiedWireTable(true);
    setTimeout(() => setCopiedWireTable(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  // Determine board type
  const isEsp32 = currentProject.boardRequired.toLowerCase().includes('esp32');
  const isArduino = currentProject.boardRequired.toLowerCase().includes('arduino');
  const isPico = currentProject.boardRequired.toLowerCase().includes('pico') || currentProject.boardRequired.toLowerCase().includes('rp2040');
  const isStm32 = currentProject.boardRequired.toLowerCase().includes('stm32');

  const boardName = isEsp32 
    ? 'ESP32 DevKit V1 (30 Pinos)' 
    : isPico 
    ? 'Raspberry Pi Pico (RP2040)' 
    : isStm32 
    ? 'STM32 Blue Pill' 
    : 'Arduino Uno R3 (ATmega328P)';

  // Central Breadboard & MCU Node geometry
  const protoWidth = 920;
  const protoHeight = 310;
  const protoX = 50;
  const protoY = 190;

  // Central MCU Position (Plugged across the central divider of the breadboard)
  const boardNode: ComponentNode = {
    id: 'board-main',
    name: boardName,
    type: 'board',
    x: protoX + 310,
    y: protoY + 45,
    width: 280,
    height: 220,
    pins: isEsp32 ? [
      { name: '3V3', label: '3.3V', side: 'left', offset: 0.12, type: 'power', holeCoordinate: '1a' },
      { name: 'EN', label: 'EN', side: 'left', offset: 0.18, type: 'digital', holeCoordinate: '2a' },
      { name: 'VP / GPIO 36', label: 'GPIO 36 (VP)', side: 'left', offset: 0.24, type: 'analog', holeCoordinate: '3a' },
      { name: 'VN / GPIO 39', label: 'GPIO 39 (VN)', side: 'left', offset: 0.30, type: 'analog', holeCoordinate: '4a' },
      { name: 'GPIO 34', label: 'GPIO 34', side: 'left', offset: 0.36, type: 'analog', holeCoordinate: '5a' },
      { name: 'GPIO 35', label: 'GPIO 35', side: 'left', offset: 0.42, type: 'analog', holeCoordinate: '6a' },
      { name: 'GPIO 32', label: 'GPIO 32', side: 'left', offset: 0.48, type: 'analog', holeCoordinate: '7a' },
      { name: 'GPIO 33', label: 'GPIO 33', side: 'left', offset: 0.54, type: 'analog', holeCoordinate: '8a' },
      { name: 'GPIO 25', label: 'GPIO 25 (DAC)', side: 'left', offset: 0.60, type: 'analog', holeCoordinate: '9a' },
      { name: 'GPIO 26', label: 'GPIO 26 (DAC)', side: 'left', offset: 0.66, type: 'analog', holeCoordinate: '10a' },
      { name: 'GPIO 27', label: 'GPIO 27', side: 'left', offset: 0.72, type: 'digital', holeCoordinate: '11a' },
      { name: 'GPIO 14', label: 'GPIO 14', side: 'left', offset: 0.78, type: 'digital', holeCoordinate: '12a' },
      { name: 'GPIO 12', label: 'GPIO 12', side: 'left', offset: 0.84, type: 'digital', holeCoordinate: '13a' },
      { name: 'GND', label: 'GND', side: 'left', offset: 0.90, type: 'ground', holeCoordinate: '14a' },

      { name: 'VIN / 5V', label: 'VIN (5V)', side: 'right', offset: 0.12, type: 'power', holeCoordinate: '1j' },
      { name: 'GND_2', label: 'GND', side: 'right', offset: 0.18, type: 'ground', holeCoordinate: '2j' },
      { name: 'GPIO 13', label: 'GPIO 13', side: 'right', offset: 0.24, type: 'digital', holeCoordinate: '3j' },
      { name: 'GPIO 23', label: 'GPIO 23 (MOSI)', side: 'right', offset: 0.30, type: 'spi', holeCoordinate: '4j' },
      { name: 'GPIO 22', label: 'GPIO 22 (SCL)', side: 'right', offset: 0.36, type: 'i2c', holeCoordinate: '5j' },
      { name: 'GPIO 1', label: 'TX0 (GPIO 1)', side: 'right', offset: 0.42, type: 'digital', holeCoordinate: '6j' },
      { name: 'GPIO 3', label: 'RX0 (GPIO 3)', side: 'right', offset: 0.48, type: 'digital', holeCoordinate: '7j' },
      { name: 'GPIO 21', label: 'GPIO 21 (SDA)', side: 'right', offset: 0.54, type: 'i2c', holeCoordinate: '8j' },
      { name: 'GPIO 19', label: 'GPIO 19 (MISO)', side: 'right', offset: 0.60, type: 'spi', holeCoordinate: '9j' },
      { name: 'GPIO 18', label: 'GPIO 18 (SCK)', side: 'right', offset: 0.66, type: 'spi', holeCoordinate: '10j' },
      { name: 'GPIO 5', label: 'GPIO 5 (CS)', side: 'right', offset: 0.72, type: 'spi', holeCoordinate: '11j' },
      { name: 'GPIO 4', label: 'GPIO 4', side: 'right', offset: 0.78, type: 'digital', holeCoordinate: '12j' },
      { name: 'GPIO 2', label: 'GPIO 2 (LED)', side: 'right', offset: 0.84, type: 'digital', holeCoordinate: '13j' },
      { name: 'GPIO 15', label: 'GPIO 15', side: 'right', offset: 0.90, type: 'digital', holeCoordinate: '14j' },
    ] : [
      { name: '5V', label: '5V Power', side: 'left', offset: 0.15, type: 'power', holeCoordinate: '1a' },
      { name: '3.3V', label: '3.3V', side: 'left', offset: 0.25, type: 'power', holeCoordinate: '2a' },
      { name: 'GND', label: 'GND 1', side: 'left', offset: 0.35, type: 'ground', holeCoordinate: '3a' },
      { name: 'GND_2', label: 'GND 2', side: 'left', offset: 0.45, type: 'ground', holeCoordinate: '4a' },
      { name: 'VIN', label: 'VIN (7-12V)', side: 'left', offset: 0.55, type: 'power', holeCoordinate: '5a' },
      { name: 'A0', label: 'A0 (Analog)', side: 'left', offset: 0.65, type: 'analog', holeCoordinate: '6a' },
      { name: 'A1', label: 'A1 (Analog)', side: 'left', offset: 0.73, type: 'analog', holeCoordinate: '7a' },
      { name: 'A2', label: 'A2 (Analog)', side: 'left', offset: 0.81, type: 'analog', holeCoordinate: '8a' },
      { name: 'A4', label: 'A4 (SDA)', side: 'left', offset: 0.89, type: 'i2c', holeCoordinate: '9a' },
      { name: 'A5', label: 'A5 (SCL)', side: 'left', offset: 0.95, type: 'i2c', holeCoordinate: '10a' },

      { name: 'D13', label: 'D13 (SCK)', side: 'right', offset: 0.15, type: 'spi', holeCoordinate: '1j' },
      { name: 'D12', label: 'D12 (MISO)', side: 'right', offset: 0.23, type: 'spi', holeCoordinate: '2j' },
      { name: 'D11', label: 'D11 (MOSI/PWM)', side: 'right', offset: 0.31, type: 'pwm', holeCoordinate: '3j' },
      { name: 'D10', label: 'D10 (SS/PWM)', side: 'right', offset: 0.39, type: 'pwm', holeCoordinate: '4j' },
      { name: 'D9', label: 'D9 (PWM)', side: 'right', offset: 0.47, type: 'pwm', holeCoordinate: '5j' },
      { name: 'D8', label: 'D8', side: 'right', offset: 0.55, type: 'digital', holeCoordinate: '6j' },
      { name: 'D7', label: 'D7', side: 'right', offset: 0.63, type: 'digital', holeCoordinate: '7j' },
      { name: 'D6', label: 'D6 (PWM)', side: 'right', offset: 0.71, type: 'pwm', holeCoordinate: '8j' },
      { name: 'D5', label: 'D5 (PWM)', side: 'right', offset: 0.79, type: 'pwm', holeCoordinate: '9j' },
      { name: 'D4', label: 'D4', side: 'right', offset: 0.85, type: 'digital', holeCoordinate: '10j' },
      { name: 'D3', label: 'D3 (INT/PWM)', side: 'right', offset: 0.91, type: 'pwm', holeCoordinate: '11j' },
      { name: 'D2', label: 'D2 (INT0)', side: 'right', offset: 0.96, type: 'digital', holeCoordinate: '12j' },
    ],
  };

  // Group unique target modules
  const rawWiring = currentProject.wiring;
  const targetGroups: Record<string, typeof rawWiring> = {};
  rawWiring.forEach((w) => {
    let moduleName = 'Módulo';
    const targetLower = (w.target + ' ' + w.pin).toLowerCase();
    
    if (targetLower.includes('lcd') || targetLower.includes('16x2')) {
      moduleName = 'Display LCD 16x2 I2C (PCF8574)';
    } else if (targetLower.includes('oled') || targetLower.includes('ssd1306')) {
      moduleName = 'Display OLED 0.96" SSD1306 (I2C)';
    } else if (targetLower.includes('dht') || targetLower.includes('temperatura')) {
      moduleName = 'Sensor DHT22 / DHT11';
    } else if (targetLower.includes('ultrassonico') || targetLower.includes('hc-sr04') || targetLower.includes('trig') || targetLower.includes('echo')) {
      moduleName = 'Sensor Ultrassônico HC-SR04';
    } else if (targetLower.includes('pir') || targetLower.includes('presença') || targetLower.includes('movimento')) {
      moduleName = 'Sensor de Presença PIR HC-SR501';
    } else if (targetLower.includes('servo') || targetLower.includes('sg90')) {
      moduleName = 'Micro Servo Motor SG90';
    } else if (targetLower.includes('rele') || targetLower.includes('relé')) {
      moduleName = 'Módulo Relé 5V com Optoacoplador';
    } else if (targetLower.includes('solo') || targetLower.includes('umidade')) {
      moduleName = 'Sensor Capacitivo de Solo v1.2';
    } else if (targetLower.includes('led') || targetLower.includes('rgb') || targetLower.includes('ws2812')) {
      moduleName = 'Módulo LED RGB / 5mm';
    } else if (targetLower.includes('buzzer') || targetLower.includes('som')) {
      moduleName = 'Buzzer Piezoelétrico 5V';
    } else if (targetLower.includes('potenciometro') || targetLower.includes('potenciômetro')) {
      moduleName = 'Potenciômetro Linear 10kΩ';
    } else if (targetLower.includes('barramento')) {
      return; // Handled directly on power rails
    } else {
      moduleName = w.target.split(' ')[0] || 'Módulo Periférico';
    }

    if (!targetGroups[moduleName]) {
      targetGroups[moduleName] = [];
    }
    targetGroups[moduleName].push(w);
  });

  const externalComponents: ComponentNode[] = [];
  const groupKeys = Object.keys(targetGroups);
  
  // Placement positions surrounding the central breadboard
  const positions = [
    { x: 60, y: -20, width: 230, height: 160 },    // Top-Left
    { x: 730, y: -20, width: 230, height: 160 },   // Top-Right
    { x: 60, y: 530, width: 230, height: 160 },    // Bottom-Left
    { x: 730, y: 530, width: 230, height: 160 },   // Bottom-Right
    { x: 400, y: 530, width: 220, height: 150 },   // Bottom-Center
    { x: 400, y: -40, width: 220, height: 140 },   // Top-Center
  ];

  groupKeys.forEach((groupName, idx) => {
    const pos = positions[idx % positions.length];
    const groupWires = targetGroups[groupName];

    const pins = groupWires.map((w, pIdx) => {
      const pCount = Math.max(groupWires.length, 1);
      const isPower = w.voltage === '5V' || w.voltage === '3.3V' || w.wireColor.toLowerCase().includes('vermelho');
      const isGnd = w.voltage === 'GND' || w.wireColor.toLowerCase().includes('preto');
      const isI2c = w.function.toLowerCase().includes('i2c') || w.pin.includes('SDA') || w.pin.includes('SCL') || w.target.includes('SDA') || w.target.includes('SCL');
      const isAnalog = w.voltage === 'ADC' || w.pin.startsWith('A') || w.target.startsWith('A');

      return {
        name: w.target,
        label: w.target.split(' ').slice(-1)[0] || w.pin,
        side: (pos.y > 300 ? 'top' : 'bottom') as 'top' | 'bottom',
        offset: (pIdx + 1) / (pCount + 1),
        type: (isPower ? 'power' : isGnd ? 'ground' : isI2c ? 'i2c' : isAnalog ? 'analog' : 'digital') as any,
      };
    });

    const isDisplay = groupName.toLowerCase().includes('display') || groupName.toLowerCase().includes('oled') || groupName.toLowerCase().includes('lcd');
    const isServo = groupName.toLowerCase().includes('servo');
    const isRelay = groupName.toLowerCase().includes('relé') || groupName.toLowerCase().includes('rele');

    externalComponents.push({
      id: `comp-${idx}`,
      name: groupName,
      type: isDisplay ? 'display' : isServo ? 'servo' : isRelay ? 'relay' : 'sensor',
      x: pos.x,
      y: pos.y,
      width: pos.width,
      height: Math.max(pos.height, pins.length * 28 + 70),
      pins,
    });
  });

  // Calculate dynamic wire bezier paths connecting breadboard and components
  const wiresList: Array<{
    id: string;
    path: string;
    colorHex: string;
    rawColor: string;
    fromLabel: string;
    toLabel: string;
    voltage: string;
    function: string;
    note?: string;
    isHighlighted: boolean;
    isAssembled: boolean;
    type: 'power' | 'ground' | 'i2c' | 'digital' | 'analog';
    stage: number;
  }> = [];

  currentProject.wiring.forEach((w, wIdx) => {
    const wireId = `wire-${wIdx}`;
    const rawColor = w.wireColor.toLowerCase();
    
    let colorHex = '#eab308'; // yellow default
    let wireType: 'power' | 'ground' | 'i2c' | 'digital' | 'analog' = 'digital';
    let wireStage = 3;

    if (rawColor.includes('vermelho') || w.voltage === '5V') {
      colorHex = '#ef4444'; // Red 5V
      wireType = 'power';
      wireStage = 1;
    } else if (w.voltage === '3.3V' || rawColor.includes('laranja')) {
      colorHex = '#f97316'; // Orange 3.3V
      wireType = 'power';
      wireStage = 1;
    } else if (rawColor.includes('preto') || w.voltage === 'GND') {
      colorHex = '#27272a'; // Zinc/Black GND
      wireType = 'ground';
      wireStage = 1;
    } else if (rawColor.includes('azul') || w.function.toLowerCase().includes('i2c') || w.pin.includes('SDA') || w.target.includes('SDA')) {
      colorHex = '#38bdf8'; // Sky Blue I2C SDA
      wireType = 'i2c';
      wireStage = 3;
    } else if (rawColor.includes('amarelo') || w.pin.includes('SCL') || w.target.includes('SCL')) {
      colorHex = '#facc15'; // Yellow I2C SCL
      wireType = 'i2c';
      wireStage = 3;
    } else if (w.voltage === 'ADC' || w.pin.startsWith('A') || w.target.startsWith('A')) {
      colorHex = '#f59e0b'; // Amber Analog
      wireType = 'analog';
      wireStage = 3;
    } else if (rawColor.includes('verde')) {
      colorHex = '#22c55e'; // Green GPIO
      wireType = 'digital';
      wireStage = 2;
    } else if (rawColor.includes('roxo') || rawColor.includes('violeta')) {
      colorHex = '#a855f7'; // Purple PWM
      wireType = 'digital';
      wireStage = 2;
    }

    // Filter check
    if (activeFilter === 'power' && wireType !== 'power' && wireType !== 'ground') return;
    if (activeFilter === 'i2c' && wireType !== 'i2c') return;
    if (activeFilter === 'digital' && wireType !== 'digital') return;
    if (activeFilter === 'analog' && wireType !== 'analog') return;

    // Filter by stage if in stages mode
    const isVisibleInStage = viewMode !== 'stages' || wireStage <= currentStage;

    // Source coordinate on MCU / Breadboard
    let boardPinX = boardNode.x + 30 + (wIdx * 18) % (boardNode.width - 60);
    let boardPinY = boardNode.y + (wIdx % 2 === 0 ? 0 : boardNode.height);
    let compX = 200;
    let compY = 100;

    // Handle direct power rail wire connections
    if (w.target.toLowerCase().includes('barramento vcc') || (w.target.includes('VCC') && !w.target.includes('Sensor') && !w.target.includes('Display'))) {
      compX = protoX + 180 + wIdx * 20;
      compY = protoY + 18; // Top positive power rail
    } else if (w.target.toLowerCase().includes('barramento gnd') || (w.target.includes('GND') && !w.target.includes('Sensor') && !w.target.includes('Display'))) {
      compX = protoX + 180 + wIdx * 20;
      compY = protoY + 30; // Top negative power rail
    } else {
      // Match component node
      const matchedComp = externalComponents.find((c) => 
        w.target.toLowerCase().includes(c.name.toLowerCase().split(' ')[0]) ||
        c.pins.some((p) => p.name === w.target)
      ) || externalComponents[wIdx % Math.max(externalComponents.length, 1)];

      if (matchedComp) {
        compX = matchedComp.x + matchedComp.width / 2;
        compY = matchedComp.y + (matchedComp.y > protoY ? 0 : matchedComp.height);
      }
    }

    // Generate smooth, natural flexible jumper wire bezier curve
    const dx = (compX - boardPinX) * 0.4;
    const dy = (compY - boardPinY) * 0.55;
    const path = `M ${boardPinX} ${boardPinY} C ${boardPinX + dx} ${boardPinY + (compY < boardPinY ? -60 : 60)}, ${compX - dx} ${compY + (compY < boardPinY ? 60 : -60)}, ${compX} ${compY}`;

    const isHighlighted = highlightedPin === w.pin || highlightedPin === w.target;
    const isAssembled = !!assembledWires[wireId];

    if (isVisibleInStage) {
      wiresList.push({
        id: wireId,
        path,
        colorHex,
        rawColor: w.wireColor,
        fromLabel: w.target,
        toLabel: w.pin,
        voltage: w.voltage,
        function: w.function,
        note: w.note,
        isHighlighted,
        isAssembled,
        type: wireType,
        stage: wireStage,
      });
    }
  });

  const assembledCount = wiresList.filter((w) => !!assembledWires[w.id]).length;
  const assemblyPercent = Math.round((assembledCount / Math.max(wiresList.length, 1)) * 100);

  // Guided stage details definitions
  const stagesData = [
    {
      step: 1,
      title: 'Fixação da Placa & Distribuição de Alimentação (3.3V/5V & GND)',
      desc: 'Encaixe o microcontrolador central sobre a fenda isoladora da protoboard 830 pontos. Alimente os barramentos vermelhos (+) e azuis (-) com o GND comum.',
      tip: 'Conecte sempre o GND primeiro para evitar que potenciais estáticos danifiquem as portas GPIO sensíveis.'
    },
    {
      step: 2,
      title: 'Inserção dos Sensores, Módulos e Atuadores na Bancada',
      desc: 'Posicione os módulos (Displays OLED/LCD, Sensores DHT22/Ultrassônico, Relés, Servos) na protoboard e alimente suas linhas de VCC e GND nos barramentos.',
      tip: 'Certifique-se de que módulos 5V não enviem sinais superiores a 3.3V diretamente aos pinos do ESP32.'
    },
    {
      step: 3,
      title: 'Roteamento dos Fios de Sinal (I2C, SPI, GPIO e PWM)',
      desc: 'Passe os jumpers de dados (SDA, SCL, GPIOs de interrupção e analógicos ADC) ligando as portas do MCU aos terminais de sinal correspondentes.',
      tip: 'Mantenha os fios de sinal curtos para minimizar ruídos eletromagnéticos de alta frequência.'
    },
    {
      step: 4,
      title: 'Inspeção de Continuidade, Energização & Gravação do Firmware',
      desc: 'Revise todas as conexões no diagrama, conecte o cabo USB de dados ao computador, abra a Arduino IDE / PlatformIO e faça o upload do código!',
      tip: 'Se a placa não responder no upload USB, pressione brevemente o botão BOOT (GPIO 0) durante a conexão serial.'
    }
  ];

  // Number of breadboard columns (63 rows standard for 830 tie-point breadboard)
  const TOTAL_PROTO_ROWS = 63;
  const colSpacing = (protoWidth - 70) / TOTAL_PROTO_ROWS;

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md animate-fadeIn ${
      isFullscreen ? 'p-0' : 'p-1 sm:p-4'
    }`}>
      <div 
        ref={modalContainerRef}
        id="circuit-schematic-modal-root"
        className={`relative w-full bg-[#0e0e11] border-[#27272a] shadow-2xl flex flex-col overflow-hidden transition-all duration-300 ${
          isFullscreen ? 'w-screen h-screen max-w-none max-h-none rounded-none border-none' : 'max-w-7xl h-[96vh] sm:h-[92vh] rounded-xl border'
        }`}
      >
        
        {/* ======================================================== */}
        {/* MODAL TOP HEADER */}
        {/* ======================================================== */}
        <div className="bg-[#18181b] p-3 sm:p-4 border-b border-[#27272a] flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#f27d26] flex items-center justify-center text-black font-black shrink-0">
              <Grid className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-bold text-white text-xs sm:text-base tracking-tight truncate">
                  Bancada Protoboard 830 Pontos & Esquema Interativo
                </h3>
                <span className="text-[10px] bg-[#121215] text-[#f27d26] border border-[#27272a] px-2 py-0.5 rounded font-mono font-semibold uppercase tracking-wider">
                  {currentProject.boardRequired}
                </span>
                {isFullscreen && (
                  <span className="text-[10px] bg-[#f27d26]/15 text-[#f27d26] border border-[#f27d26]/30 px-2 py-0.5 rounded font-mono font-bold uppercase tracking-wider hidden sm:inline-flex items-center gap-1">
                    <Maximize2 className="w-2.5 h-2.5" />
                    Tela Cheia
                  </span>
                )}
              </div>
              <p className="text-[11px] text-[#a1a1aa] truncate hidden xs:block">
                Visualização completa em alta resolução com barramentos de energia, fiação colorida e pinagem.
              </p>
            </div>
          </div>

          {/* Quick Header Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            
            {/* Circuit Preset Dropdown */}
            <div className="hidden md:flex items-center gap-1 bg-[#121215] px-2 py-1 rounded-lg border border-[#27272a]">
              <span className="text-[10px] text-[#71717a] uppercase font-semibold">Circuito:</span>
              <select
                value={selectedPresetId}
                onChange={(e) => setSelectedPresetId(e.target.value)}
                className="bg-transparent text-xs text-white focus:outline-none font-semibold cursor-pointer max-w-[200px] truncate"
              >
                {initialProject && (
                  <option value="current-project" className="bg-[#18181b] text-white">
                    {initialProject.title.split(':')[0]} (Atual)
                  </option>
                )}
                {PROTOBOARD_CIRCUIT_PRESETS.map((p) => (
                  <option key={p.id} value={p.id} className="bg-[#18181b] text-white">
                    {p.title}
                  </option>
                ))}
              </select>
            </div>

            {openMentorWithContext && (
              <button
                onClick={() => openMentorWithContext(`Como montar o circuito e fiação do projeto "${currentProject.title}" na protoboard com a placa ${currentProject.boardRequired}?`)}
                className="p-1.5 sm:px-3 sm:py-1.5 rounded-lg bg-[#f27d26] hover:bg-[#ff8c3a] text-black font-bold text-xs transition-all flex items-center gap-1.5 shrink-0"
                title="Perguntar ao Mentor IA sobre este circuito"
              >
                <Bot className="w-3.5 h-3.5" />
                <span className="hidden lg:inline uppercase text-[10px] font-semibold">Dúvida IA</span>
              </button>
            )}

            <button
              onClick={handleCopyWiringTable}
              className="p-1.5 sm:p-2 rounded-lg bg-[#121215] hover:bg-[#202024] border border-[#27272a] text-[#a1a1aa] hover:text-white transition-all text-xs flex items-center gap-1"
              title="Copiar lista de fiação"
            >
              {copiedWireTable ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="hidden xl:inline text-[10px] font-semibold text-emerald-400">Copiado</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span className="hidden xl:inline text-[10px]">Copiar Pinout</span>
                </>
              )}
            </button>

            <button
              onClick={handlePrint}
              className="p-1.5 sm:p-2 rounded-lg bg-[#121215] hover:bg-[#202024] border border-[#27272a] text-[#a1a1aa] hover:text-white transition-all text-xs hidden sm:flex items-center gap-1"
              title="Imprimir Guia de Montagem"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden xl:inline text-[10px]">Imprimir</span>
            </button>

            {/* Prominent Fullscreen Toggle Button */}
            <button
              id="schematic-fullscreen-toggle-btn"
              onClick={toggleFullscreen}
              className={`p-1.5 sm:px-3 sm:py-1.5 rounded-lg border transition-all text-xs flex items-center gap-1.5 font-bold ${
                isFullscreen
                  ? 'bg-[#f27d26] hover:bg-[#ff8c3a] text-black border-[#f27d26] shadow-lg ring-1 ring-[#f27d26]'
                  : 'bg-[#121215] hover:bg-[#202024] border-[#27272a] text-[#a1a1aa] hover:text-white'
              }`}
              title={isFullscreen ? 'Sair da tela cheia (Tecla T ou Esc)' : 'Expandir para Tela Cheia do Navegador (Tecla T)'}
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Restaurar</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5 text-[#f27d26]" />
                  <span className="hidden sm:inline">Tela Cheia</span>
                </>
              )}
            </button>

            <button
              onClick={onClose}
              className="p-1.5 sm:p-2 rounded-lg bg-[#121215] hover:bg-rose-950/60 hover:text-rose-400 border border-[#27272a] text-[#a1a1aa] transition-all"
              title="Fechar Janela"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* ======================================================== */}
        {/* SUB-TOOLBAR: VIEW MODES, FILTERS & ZOOM */}
        {/* ======================================================== */}
        <div className="bg-[#121215] border-b border-[#27272a] px-3 sm:px-4 py-2 flex flex-wrap items-center justify-between gap-2 shrink-0 text-xs">
          
          {/* View Mode Switcher */}
          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
            <div className="flex items-center bg-[#09090b] p-0.5 rounded-lg border border-[#27272a]">
              <button
                onClick={() => setViewMode('breadboard')}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                  viewMode === 'breadboard'
                    ? 'bg-[#18181b] text-[#f27d26] border border-[#f27d26]/50'
                    : 'text-[#a1a1aa] hover:text-white border border-transparent'
                }`}
              >
                <Grid className="w-3 h-3" />
                <span>Bancada Protoboard (830P)</span>
              </button>

              <button
                onClick={() => setViewMode('stages')}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                  viewMode === 'stages'
                    ? 'bg-[#18181b] text-[#f27d26] border border-[#f27d26]/50'
                    : 'text-[#a1a1aa] hover:text-white border border-transparent'
                }`}
              >
                <ListOrdered className="w-3 h-3" />
                <span>Montagem em 4 Etapas</span>
              </button>

              <button
                onClick={() => setViewMode('schematic')}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                  viewMode === 'schematic'
                    ? 'bg-[#18181b] text-[#f27d26] border border-[#f27d26]/50'
                    : 'text-[#a1a1aa] hover:text-white border border-transparent'
                }`}
              >
                <Layers className="w-3 h-3" />
                <span>Esquema CAD</span>
              </button>
            </div>

            {/* Quick Filters */}
            <div className="hidden lg:flex items-center gap-1 pl-2 border-l border-[#27272a]">
              <span className="text-[10px] text-[#71717a] font-semibold uppercase">Filtro:</span>
              {[
                { id: 'all', label: 'Todos' },
                { id: 'power', label: 'Alimentação' },
                { id: 'i2c', label: 'I2C' },
                { id: 'digital', label: 'Digitais' },
              ].map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id as any)}
                  className={`px-2 py-0.5 rounded text-[11px] font-medium transition-all ${
                    activeFilter === filter.id
                      ? 'bg-[#18181b] text-[#f27d26] border border-[#f27d26]/50 font-semibold'
                      : 'text-[#a1a1aa] hover:text-white border border-transparent'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          {/* Zoom, Electron Flow & Navigation Controls */}
          <div className="flex items-center gap-1.5 ml-auto">
            <button
              onClick={() => setShowParticles(!showParticles)}
              className={`p-1.5 rounded-lg border text-[11px] font-mono flex items-center gap-1 transition-all ${
                showParticles
                  ? 'bg-[#18181b] text-[#f27d26] border-[#f27d26]/40'
                  : 'bg-[#09090b] text-[#71717a] border-[#27272a]'
              }`}
              title="Ativar/desativar animação do fluxo de elétrons nos jumpers"
            >
              <Sparkles className="w-3 h-3 text-[#f27d26]" />
              <span className="hidden sm:inline">Fluxo Ativo</span>
            </button>

            {/* Toggle Sidebar Guide Button */}
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className={`p-1.5 rounded-lg border text-[11px] font-mono hidden sm:flex items-center gap-1 transition-all ${
                isSidebarOpen
                  ? 'bg-[#09090b] text-[#a1a1aa] border-[#27272a] hover:text-white'
                  : 'bg-[#18181b] text-[#f27d26] border-[#f27d26]/40 font-semibold'
              }`}
              title={isSidebarOpen ? 'Ocultar Guia Lateral de Fiação (Expandir Canvas)' : 'Mostrar Guia Lateral de Fiação'}
            >
              {isSidebarOpen ? <PanelRightClose className="w-3 h-3 text-[#a1a1aa]" /> : <PanelRightOpen className="w-3 h-3 text-[#f27d26]" />}
              <span className="hidden xl:inline">{isSidebarOpen ? 'Ocultar Guia' : 'Mostrar Guia'}</span>
            </button>

            {/* Quick Fit Button */}
            <button
              onClick={handleFitToScreen}
              className="p-1.5 rounded-lg bg-[#09090b] hover:bg-[#18181b] border border-[#27272a] text-[#a1a1aa] hover:text-white transition-all text-xs hidden md:flex items-center gap-1"
              title="Ajustar Protoboard à Tela (Tecla F)"
            >
              <Scan className="w-3 h-3 text-[#f27d26]" />
              <span className="text-[11px] font-medium">Ajustar</span>
            </button>

            {/* Mini-map Toggle Button */}
            <button
              onClick={() => setShowMiniMap(!showMiniMap)}
              className={`p-1.5 rounded-lg border text-[11px] font-mono hidden md:flex items-center gap-1 transition-all ${
                showMiniMap
                  ? 'bg-[#18181b] text-[#f27d26] border-[#f27d26]/40'
                  : 'bg-[#09090b] text-[#71717a] border-[#27272a]'
              }`}
              title="Alternar Mini-Mapa de Navegação (Tecla M)"
            >
              <Compass className="w-3 h-3" />
              <span>Mini-Mapa</span>
            </button>

            {/* Keyboard Shortcuts Trigger */}
            <button
              onClick={() => setShowKeyboardHelp(true)}
              className="p-1.5 rounded-lg bg-[#09090b] hover:bg-[#18181b] border border-[#27272a] text-[#a1a1aa] hover:text-white transition-all text-xs hidden lg:flex items-center gap-1"
              title="Ver Teclas de Atalho de Zoom & Navegação"
            >
              <Keyboard className="w-3.5 h-3.5 text-[#a1a1aa]" />
            </button>

            {/* Top Compact Zoom Stepper */}
            <div className="flex items-center gap-1 bg-[#09090b] p-1 rounded-lg border border-[#27272a]">
              <button
                onClick={() => handleZoomOut(0.25)}
                className="p-1 text-[#a1a1aa] hover:text-white rounded hover:bg-[#18181b] transition-colors"
                title="Reduzir Zoom (- ou _)"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => handleSetDirectZoom(1.0, 'Escala 1:1')}
                className="text-[11px] font-mono font-semibold text-white hover:text-[#f27d26] px-1.5 min-w-[48px] text-center transition-colors cursor-pointer"
                title="Clique para redefinir para 100%"
              >
                {Math.round(zoom * 100)}%
              </button>

              <button
                onClick={() => handleZoomIn(0.25)}
                className="p-1 text-[#a1a1aa] hover:text-white rounded hover:bg-[#18181b] transition-colors"
                title="Aumentar Zoom (+ ou =)"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={handleResetZoom}
                className="p-1 text-[#a1a1aa] hover:text-white rounded hover:bg-[#18181b] transition-colors border-l border-[#27272a] pl-1.5 ml-0.5"
                title="Centralizar e Redefinir (Tecla 0)"
              >
                <RotateCcw className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>

        {/* GUIDED STAGES STEP BAR (If viewMode === 'stages') */}
        {viewMode === 'stages' && (
          <div className="bg-[#121215] border-b border-[#27272a] px-4 py-2.5 flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2.5">
              <span className="w-6 h-6 rounded-md bg-[#f27d26] text-black font-bold text-xs flex items-center justify-center shrink-0">
                {currentStage}
              </span>
              <div>
                <h4 className="font-semibold text-white text-xs sm:text-sm">
                  {stagesData[currentStage - 1].title}
                </h4>
                <p className="text-xs text-[#a1a1aa] hidden sm:block">
                  {stagesData[currentStage - 1].desc}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                onClick={() => setCurrentStage((prev) => Math.max(prev - 1, 1))}
                disabled={currentStage === 1}
                className="p-1.5 rounded-lg bg-[#18181b] hover:bg-[#202024] disabled:opacity-40 text-[#a1a1aa] transition-all flex items-center gap-1 text-xs border border-[#27272a]"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Anterior</span>
              </button>

              <div className="flex items-center gap-1 px-1">
                {[1, 2, 3, 4].map((st) => (
                  <button
                    key={st}
                    onClick={() => setCurrentStage(st)}
                    className={`w-6 h-6 rounded-md text-xs font-semibold transition-all ${
                      currentStage === st
                        ? 'bg-[#f27d26] text-black'
                        : 'bg-[#18181b] text-[#a1a1aa] hover:text-white border border-[#27272a]'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setCurrentStage((prev) => Math.min(prev + 1, 4))}
                disabled={currentStage === 4}
                className="p-1.5 rounded-lg bg-[#f27d26] hover:bg-[#ff8c3a] disabled:opacity-40 text-black font-bold transition-all flex items-center gap-1 text-xs"
              >
                <span className="hidden md:inline">Próxima</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* MAIN BODY: PROTOBOARD SVG CANVAS + WIRING CHECKLIST */}
        {/* ======================================================== */}
        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden relative bg-[#09090b]">
          
          {/* INTERACTIVE ZOOMABLE PROTOBOARD SVG CANVAS */}
          <div
            ref={svgContainerRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onWheel={handleWheel}
            onDoubleClick={handleDoubleClick}
            className={`flex-1 relative overflow-hidden select-none bg-[#09090b] ${
              isDragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
          >
            {/* Grid Pattern Background */}
            <div 
              className="absolute inset-0 pointer-events-none opacity-15"
              style={{
                backgroundImage: `radial-gradient(circle, #3f3f46 1px, transparent 1px)`,
                backgroundSize: '24px 24px',
              }}
            />

            {/* Floating Zoom Toast Notification */}
            {zoomToast.visible && (
              <div className="absolute top-3 left-1/2 -translate-x-1/2 z-30 pointer-events-none bg-[#121215]/95 border border-[#f27d26]/50 text-white px-3.5 py-1.5 rounded-full shadow-2xl text-xs font-mono font-bold flex items-center gap-2 backdrop-blur-md animate-fadeIn">
                <ZoomIn className="w-3.5 h-3.5 text-[#f27d26]" />
                <span>{zoomToast.text}</span>
              </div>
            )}

            {/* Hovered Breadboard Hole Tooltip Overlay */}
            {hoveredHole && (
              <div className="absolute top-3 left-3 pointer-events-none z-20 bg-[#121215]/95 border border-[#27272a] px-3 py-1.5 rounded-lg shadow-xl text-xs backdrop-blur-md">
                <span className="text-[#f27d26] font-mono font-bold">
                  {hoveredHole.rail ? `Barramento ${hoveredHole.rail}` : `Furo ${hoveredHole.row}${hoveredHole.col}`}
                </span>
                <span className="text-[#a1a1aa] ml-2 font-mono text-[11px]">
                  {hoveredHole.rail?.includes('+') ? 'Alimentação Positiva (VCC)' :
                   hoveredHole.rail?.includes('-') ? 'Terra Comum (GND)' :
                   'Terminal de Continuidade Vertical 5 Furos'}
                </span>
              </div>
            )}

            {/* Draggable & Scalable Workspace */}
            <div
              className="w-full h-full flex items-center justify-center transition-transform duration-75 origin-center"
              style={{
                transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              }}
            >
              <svg
                viewBox="-30 -60 1080 780"
                className="w-[1080px] h-[780px] max-w-none overflow-visible"
              >
                {/* SVG Definitions for Glows & Gradients */}
                <defs>
                  <filter id="proto-wire-glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                  <filter id="proto-wire-selected" x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="5" result="blur2" />
                    <feComposite in="SourceGraphic" in2="blur2" operator="over" />
                  </filter>
                  <linearGradient id="board-pcb-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1c1c1f" />
                    <stop offset="50%" stopColor="#121215" />
                    <stop offset="100%" stopColor="#09090b" />
                  </linearGradient>
                  <linearGradient id="chip-metal-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#3f3f46" />
                    <stop offset="100%" stopColor="#18181b" />
                  </linearGradient>
                  <linearGradient id="proto-plastic-base" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f4f4f5" />
                    <stop offset="50%" stopColor="#e4e4e7" />
                    <stop offset="100%" stopColor="#d4d4d8" />
                  </linearGradient>
                  <linearGradient id="oled-screen-bg" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#082f49" />
                    <stop offset="100%" stopColor="#020617" />
                  </linearGradient>
                </defs>

                {/* ======================================================== */}
                {/* 1. REALISTIC PROTOBOARD 830 TIE-POINTS BASE */}
                {/* ======================================================== */}
                {viewMode === 'breadboard' && (
                  <g id="full-breadboard-830">
                    
                    {/* Main Breadboard Plastic Body with Rounded Corners & Subtle Shadow */}
                    <rect
                      x={protoX}
                      y={protoY}
                      width={protoWidth}
                      height={protoHeight}
                      rx="14"
                      fill="url(#proto-plastic-base)"
                      stroke="#a1a1aa"
                      strokeWidth="2"
                    />

                    {/* Interlocking tabs on left/right/top of the breadboard body */}
                    <rect x={protoX - 8} y={protoY + 60} width="8" height="24" rx="2" fill="#d4d4d8" stroke="#a1a1aa" strokeWidth="1" />
                    <rect x={protoX - 8} y={protoY + 180} width="8" height="24" rx="2" fill="#d4d4d8" stroke="#a1a1aa" strokeWidth="1" />
                    <rect x={protoX + protoWidth} y={protoY + 60} width="8" height="24" rx="2" fill="#d4d4d8" stroke="#a1a1aa" strokeWidth="1" />
                    <rect x={protoX + protoWidth} y={protoY + 180} width="8" height="24" rx="2" fill="#d4d4d8" stroke="#a1a1aa" strokeWidth="1" />

                    {/* TOP POWER BUS (Red + Line & Blue - Line) */}
                    <rect x={protoX + 15} y={protoY + 10} width={protoWidth - 30} height="32" rx="4" fill="#e4e4e7" stroke="#cbd5e1" strokeWidth="1" />
                    {/* + Line (Red) */}
                    <line x1={protoX + 35} y1={protoY + 18} x2={protoX + protoWidth - 35} y2={protoY + 18} stroke="#ef4444" strokeWidth="2.5" />
                    <text x={protoX + 22} y={protoY + 21} fill="#ef4444" fontSize="12" fontWeight="bold" fontFamily="sans-serif">+</text>
                    <text x={protoX + protoWidth - 26} y={protoY + 21} fill="#ef4444" fontSize="12" fontWeight="bold" fontFamily="sans-serif">+</text>

                    {/* - Line (Blue) */}
                    <line x1={protoX + 35} y1={protoY + 34} x2={protoX + protoWidth - 35} y2={protoY + 34} stroke="#3b82f6" strokeWidth="2.5" />
                    <text x={protoX + 24} y={protoY + 36} fill="#3b82f6" fontSize="14" fontWeight="bold" fontFamily="sans-serif">-</text>
                    <text x={protoX + protoWidth - 24} y={protoY + 36} fill="#3b82f6" fontSize="14" fontWeight="bold" fontFamily="sans-serif">-</text>

                    {/* Top Bus Tie Holes */}
                    {Array.from({ length: TOTAL_PROTO_ROWS }).map((_, r) => {
                      const hx = protoX + 35 + r * colSpacing;
                      return (
                        <g key={`top-rail-${r}`}>
                          <rect 
                            x={hx - 2.5} 
                            y={protoY + 15.5} 
                            width="5" 
                            height="5" 
                            rx="1" 
                            fill={selectedRailProbe === 'top-pos' ? '#f59e0b' : '#27272a'} 
                            className="cursor-pointer hover:fill-[#f27d26]"
                            onMouseEnter={() => setHoveredHole({ row: r + 1, col: '+', rail: '+ Top' })}
                            onMouseLeave={() => setHoveredHole(null)}
                            onClick={() => setSelectedRailProbe(selectedRailProbe === 'top-pos' ? null : 'top-pos')}
                          />
                          <rect 
                            x={hx - 2.5} 
                            y={protoY + 31.5} 
                            width="5" 
                            height="5" 
                            rx="1" 
                            fill={selectedRailProbe === 'top-neg' ? '#38bdf8' : '#27272a'} 
                            className="cursor-pointer hover:fill-[#f27d26]"
                            onMouseEnter={() => setHoveredHole({ row: r + 1, col: '-', rail: '- Top (GND)' })}
                            onMouseLeave={() => setHoveredHole(null)}
                            onClick={() => setSelectedRailProbe(selectedRailProbe === 'top-neg' ? null : 'top-neg')}
                          />
                        </g>
                      );
                    })}

                    {/* TOP TERMINAL STRIPS (Columns a, b, c, d, e) */}
                    <g id="top-terminal-strips">
                      {/* Column letters a-e */}
                      {['a', 'b', 'c', 'd', 'e'].map((letter, lIdx) => (
                        <text
                          key={letter}
                          x={protoX + 22}
                          y={protoY + 62 + lIdx * 14}
                          fill="#71717a"
                          fontSize="9"
                          fontFamily="monospace"
                          fontWeight="bold"
                        >
                          {letter}
                        </text>
                      ))}

                      {/* Row numbers top (1, 5, 10, 15, 20... 60, 63) */}
                      {Array.from({ length: TOTAL_PROTO_ROWS }).map((_, r) => {
                        const hx = protoX + 35 + r * colSpacing;
                        const showNum = (r + 1) === 1 || (r + 1) % 5 === 0 || (r + 1) === 63;
                        return (
                          <g key={`top-col-${r}`}>
                            {showNum && (
                              <text
                                x={hx}
                                y={protoY + 50}
                                textAnchor="middle"
                                fill="#71717a"
                                fontSize="7.5"
                                fontFamily="monospace"
                                fontWeight="bold"
                              >
                                {r + 1}
                              </text>
                            )}

                            {/* 5 holes per vertical terminal strip (a, b, c, d, e) */}
                            {['a', 'b', 'c', 'd', 'e'].map((colLetter, cIdx) => (
                              <rect
                                key={colLetter}
                                x={hx - 2.5}
                                y={protoY + 56 + cIdx * 14}
                                width="5"
                                height="5"
                                rx="1"
                                fill="#27272a"
                                className="cursor-pointer hover:fill-[#f27d26]"
                                onMouseEnter={() => setHoveredHole({ row: r + 1, col: colLetter })}
                                onMouseLeave={() => setHoveredHole(null)}
                              />
                            ))}
                          </g>
                        );
                      })}
                    </g>

                    {/* CENTRAL DIVIDER CHANNEL (DIP Ravine) */}
                    <rect
                      x={protoX + 15}
                      y={protoY + 132}
                      width={protoWidth - 30}
                      height="20"
                      fill="#d4d4d8"
                      stroke="#a1a1aa"
                      strokeWidth="1"
                    />
                    <text
                      x={protoX + protoWidth / 2}
                      y={protoY + 145}
                      textAnchor="middle"
                      fill="#71717a"
                      fontSize="9"
                      fontFamily="monospace"
                      fontWeight="bold"
                      letterSpacing="2"
                    >
                      BANCADA PROTOBOARD 830 PONTOS • ISOLAÇÃO CENTRAL DIP
                    </text>

                    {/* BOTTOM TERMINAL STRIPS (Columns f, g, h, i, j) */}
                    <g id="bottom-terminal-strips">
                      {/* Column letters f-j */}
                      {['f', 'g', 'h', 'i', 'j'].map((letter, lIdx) => (
                        <text
                          key={letter}
                          x={protoX + 22}
                          y={protoY + 168 + lIdx * 14}
                          fill="#71717a"
                          fontSize="9"
                          fontFamily="monospace"
                          fontWeight="bold"
                        >
                          {letter}
                        </text>
                      ))}

                      {/* Row holes and numbers */}
                      {Array.from({ length: TOTAL_PROTO_ROWS }).map((_, r) => {
                        const hx = protoX + 35 + r * colSpacing;
                        const showNum = (r + 1) === 1 || (r + 1) % 5 === 0 || (r + 1) === 63;
                        return (
                          <g key={`bot-col-${r}`}>
                            {/* 5 holes per vertical terminal strip (f, g, h, i, j) */}
                            {['f', 'g', 'h', 'i', 'j'].map((colLetter, cIdx) => (
                              <rect
                                key={colLetter}
                                x={hx - 2.5}
                                y={protoY + 162 + cIdx * 14}
                                width="5"
                                height="5"
                                rx="1"
                                fill="#27272a"
                                className="cursor-pointer hover:fill-[#f27d26]"
                                onMouseEnter={() => setHoveredHole({ row: r + 1, col: colLetter })}
                                onMouseLeave={() => setHoveredHole(null)}
                              />
                            ))}

                            {showNum && (
                              <text
                                x={hx}
                                y={protoY + 240}
                                textAnchor="middle"
                                fill="#71717a"
                                fontSize="7.5"
                                fontFamily="monospace"
                                fontWeight="bold"
                              >
                                {r + 1}
                              </text>
                            )}
                          </g>
                        );
                      })}
                    </g>

                    {/* BOTTOM POWER BUS (Red + Line & Blue - Line) */}
                    <rect x={protoX + 15} y={protoY + 250} width={protoWidth - 30} height="32" rx="4" fill="#e4e4e7" stroke="#cbd5e1" strokeWidth="1" />
                    {/* + Line (Red) */}
                    <line x1={protoX + 35} y1={protoY + 258} x2={protoX + protoWidth - 35} y2={protoY + 258} stroke="#ef4444" strokeWidth="2.5" />
                    <text x={protoX + 22} y={protoY + 261} fill="#ef4444" fontSize="12" fontWeight="bold" fontFamily="sans-serif">+</text>
                    <text x={protoX + protoWidth - 26} y={protoY + 261} fill="#ef4444" fontSize="12" fontWeight="bold" fontFamily="sans-serif">+</text>

                    {/* - Line (Blue) */}
                    <line x1={protoX + 35} y1={protoY + 274} x2={protoX + protoWidth - 35} y2={protoY + 274} stroke="#3b82f6" strokeWidth="2.5" />
                    <text x={protoX + 24} y={protoY + 276} fill="#3b82f6" fontSize="14" fontWeight="bold" fontFamily="sans-serif">-</text>
                    <text x={protoX + protoWidth - 24} y={protoY + 276} fill="#3b82f6" fontSize="14" fontWeight="bold" fontFamily="sans-serif">-</text>

                    {/* Bottom Bus Tie Holes */}
                    {Array.from({ length: TOTAL_PROTO_ROWS }).map((_, r) => {
                      const hx = protoX + 35 + r * colSpacing;
                      return (
                        <g key={`bot-rail-${r}`}>
                          <rect 
                            x={hx - 2.5} 
                            y={protoY + 255.5} 
                            width="5" 
                            height="5" 
                            rx="1" 
                            fill={selectedRailProbe === 'bot-pos' ? '#f59e0b' : '#27272a'} 
                            className="cursor-pointer hover:fill-[#f27d26]"
                            onMouseEnter={() => setHoveredHole({ row: r + 1, col: '+', rail: '+ Bottom' })}
                            onMouseLeave={() => setHoveredHole(null)}
                            onClick={() => setSelectedRailProbe(selectedRailProbe === 'bot-pos' ? null : 'bot-pos')}
                          />
                          <rect 
                            x={hx - 2.5} 
                            y={protoY + 271.5} 
                            width="5" 
                            height="5" 
                            rx="1" 
                            fill={selectedRailProbe === 'bot-neg' ? '#38bdf8' : '#27272a'} 
                            className="cursor-pointer hover:fill-[#f27d26]"
                            onMouseEnter={() => setHoveredHole({ row: r + 1, col: '-', rail: '- Bottom (GND)' })}
                            onMouseLeave={() => setHoveredHole(null)}
                            onClick={() => setSelectedRailProbe(selectedRailProbe === 'bot-neg' ? null : 'bot-neg')}
                          />
                        </g>
                      );
                    })}
                  </g>
                )}

                {/* ======================================================== */}
                {/* 2. CENTRAL MICROCONTROLLER PLUGGED ONTO PROTOBOARD */}
                {/* ======================================================== */}
                <g id="central-mcu-board">
                  {/* Board PCB Outline */}
                  <rect
                    x={boardNode.x}
                    y={boardNode.y}
                    width={boardNode.width}
                    height={boardNode.height}
                    rx="12"
                    fill="url(#board-pcb-grad)"
                    stroke="#f27d26"
                    strokeWidth="2"
                    className="shadow-2xl"
                  />

                  {/* Corner Mounting Holes */}
                  <circle cx={boardNode.x + 12} cy={boardNode.y + 12} r="4" fill="#09090b" stroke="#f27d26" strokeWidth="1" />
                  <circle cx={boardNode.x + boardNode.width - 12} cy={boardNode.y + 12} r="4" fill="#09090b" stroke="#f27d26" strokeWidth="1" />
                  <circle cx={boardNode.x + 12} cy={boardNode.y + boardNode.height - 12} r="4" fill="#09090b" stroke="#f27d26" strokeWidth="1" />
                  <circle cx={boardNode.x + boardNode.width - 12} cy={boardNode.y + boardNode.height - 12} r="4" fill="#09090b" stroke="#f27d26" strokeWidth="1" />

                  {/* USB Connector (Left Center) */}
                  <rect
                    x={boardNode.x - 14}
                    y={boardNode.y + boardNode.height / 2 - 16}
                    width="20"
                    height="32"
                    rx="3"
                    fill="#3f3f46"
                    stroke="#71717a"
                    strokeWidth="1.5"
                  />
                  <text
                    x={boardNode.x - 4}
                    y={boardNode.y + boardNode.height / 2 + 3}
                    textAnchor="middle"
                    fill="#a1a1aa"
                    fontSize="6.5"
                    fontFamily="monospace"
                    fontWeight="bold"
                    transform={`rotate(-90 ${boardNode.x - 4} ${boardNode.y + boardNode.height / 2 + 3})`}
                  >
                    USB
                  </text>

                  {/* ESP32 / Arduino Metal RF Shield / Silicon Chip */}
                  <rect
                    x={boardNode.x + 70}
                    y={boardNode.y + 45}
                    width={boardNode.width - 110}
                    height="120"
                    rx="6"
                    fill="url(#chip-metal-grad)"
                    stroke="#52525b"
                    strokeWidth="1"
                  />

                  {/* Metal Shield Texture Lines */}
                  {Array.from({ length: 5 }).map((_, i) => (
                    <line
                      key={i}
                      x1={boardNode.x + 85}
                      y1={boardNode.y + 60 + i * 18}
                      x2={boardNode.x + boardNode.width - 55}
                      y2={boardNode.y + 60 + i * 18}
                      stroke="#27272a"
                      strokeWidth="1"
                    />
                  ))}

                  {/* Chip Label */}
                  <text
                    x={boardNode.x + 70 + (boardNode.width - 110) / 2}
                    y={boardNode.y + 95}
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="11"
                    fontFamily="sans-serif"
                    fontWeight="900"
                    letterSpacing="1"
                  >
                    {isEsp32 ? 'ESP-WROOM-32' : isPico ? 'RP2040' : 'ATmega328P'}
                  </text>
                  <text
                    x={boardNode.x + 70 + (boardNode.width - 110) / 2}
                    y={boardNode.y + 112}
                    textAnchor="middle"
                    fill="#f27d26"
                    fontSize="8.5"
                    fontFamily="monospace"
                    fontWeight="bold"
                  >
                    {isEsp32 ? 'Wi-Fi & Bluetooth Dual-Core' : isPico ? 'ARM Cortex-M0+' : '16MHz AVR'}
                  </text>

                  {/* Onboard LEDs & Reset / Boot Buttons */}
                  <circle cx={boardNode.x + 35} cy={boardNode.y + 35} r="3.5" fill="#22c55e" stroke="#15803d" strokeWidth="1" />
                  <text x={boardNode.x + 42} y={boardNode.y + 38} fill="#a1a1aa" fontSize="7" fontFamily="monospace">PWR</text>

                  <circle cx={boardNode.x + 35} cy={boardNode.y + boardNode.height - 35} r="3.5" fill="#3b82f6" stroke="#1d4ed8" strokeWidth="1" />
                  <text x={boardNode.x + 42} y={boardNode.y + boardNode.height - 32} fill="#a1a1aa" fontSize="7" fontFamily="monospace">IO2</text>

                  {/* Board Title Header */}
                  <text
                    x={boardNode.x + boardNode.width / 2}
                    y={boardNode.y + 26}
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="10"
                    fontFamily="sans-serif"
                    fontWeight="bold"
                  >
                    {boardNode.name}
                  </text>

                  {/* Top & Bottom Header Pins on MCU */}
                  {boardNode.pins.map((pin, pIdx) => {
                    const isTop = pin.side === 'left';
                    const px = boardNode.x + 30 + (pIdx % 14) * 16;
                    const py = isTop ? boardNode.y + 4 : boardNode.y + boardNode.height - 4;
                    const isPinActive = highlightedPin === pin.name || highlightedPin === pin.label;

                    return (
                      <g 
                        key={pIdx}
                        className="cursor-pointer group"
                        onClick={() => setHighlightedPin(highlightedPin === pin.name ? null : pin.name)}
                      >
                        {/* Pin Metal Pad */}
                        <circle
                          cx={px}
                          cy={py}
                          r={isPinActive ? "5.5" : "4"}
                          fill={
                            pin.type === 'power' ? '#ef4444' :
                            pin.type === 'ground' ? '#27272a' :
                            pin.type === 'i2c' ? '#38bdf8' :
                            pin.type === 'analog' ? '#facc15' :
                            pin.type === 'pwm' ? '#a855f7' : '#22c55e'
                          }
                          stroke={isPinActive ? "#ffffff" : "#09090b"}
                          strokeWidth={isPinActive ? "2" : "1"}
                          filter={isPinActive ? "url(#proto-wire-glow)" : undefined}
                        />

                        {/* Pin Label Text */}
                        <text
                          x={px}
                          y={isTop ? py + 14 : py - 8}
                          textAnchor="middle"
                          fill={isPinActive ? '#f27d26' : '#a1a1aa'}
                          fontSize="7"
                          fontFamily="monospace"
                          fontWeight={isPinActive ? 'bold' : 'normal'}
                          transform={`rotate(${isTop ? 45 : -45} ${px} ${isTop ? py + 14 : py - 8})`}
                        >
                          {pin.label}
                        </text>
                      </g>
                    );
                  })}
                </g>

                {/* ======================================================== */}
                {/* 3. EXTERNAL SENSORS & MODULES */}
                {/* ======================================================== */}
                {externalComponents.map((comp) => {
                  const isOled = comp.name.toLowerCase().includes('oled') || comp.name.toLowerCase().includes('ssd1306');
                  const isUltrasonic = comp.name.toLowerCase().includes('ultrassonico') || comp.name.toLowerCase().includes('hc-sr04');
                  const isRelay = comp.type === 'relay';
                  const isServo = comp.type === 'servo';

                  return (
                    <g key={comp.id} id={comp.id}>
                      {/* Component Container Box */}
                      <rect
                        x={comp.x}
                        y={comp.y}
                        width={comp.width}
                        height={comp.height}
                        rx="10"
                        fill="#121215"
                        stroke={comp.type === 'display' ? '#38bdf8' : comp.type === 'servo' ? '#f97316' : comp.type === 'relay' ? '#3b82f6' : '#22c55e'}
                        strokeWidth="1.5"
                      />

                      {/* Header bar */}
                      <rect
                        x={comp.x}
                        y={comp.y}
                        width={comp.width}
                        height="26"
                        rx="10"
                        fill="#18181b"
                      />
                      <text
                        x={comp.x + 12}
                        y={comp.y + 17}
                        fill="#ffffff"
                        fontSize="9.5"
                        fontFamily="sans-serif"
                        fontWeight="semibold"
                      >
                        {comp.name}
                      </text>

                      {/* Graphic for OLED */}
                      {isOled && (
                        <g transform={`translate(${comp.x + 15}, ${comp.y + 35})`}>
                          <rect width="200" height="85" rx="6" fill="url(#oled-screen-bg)" stroke="#38bdf8" strokeWidth="1" />
                          <text x="100" y="32" textAnchor="middle" fill="#38bdf8" fontSize="10" fontFamily="monospace" fontWeight="bold">
                            SSD1306 OLED 128x64
                          </text>
                          <text x="100" y="52" textAnchor="middle" fill="#ffffff" fontSize="9" fontFamily="monospace">
                            Temp: 24.5°C | Umid: 60%
                          </text>
                          <text x="100" y="70" textAnchor="middle" fill="#22c55e" fontSize="8" fontFamily="monospace">
                            I2C: 0x3C OK
                          </text>
                        </g>
                      )}

                      {/* Graphic for Ultrasonic Sensor */}
                      {isUltrasonic && (
                        <g transform={`translate(${comp.x + 20}, ${comp.y + 35})`}>
                          <circle cx="45" cy="45" r="26" fill="#27272a" stroke="#71717a" strokeWidth="2.5" />
                          <circle cx="45" cy="45" r="14" fill="#18181b" stroke="#3f3f46" strokeWidth="1" />
                          <text x="45" y="49" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">T</text>

                          <circle cx="145" cy="45" r="26" fill="#27272a" stroke="#71717a" strokeWidth="2.5" />
                          <circle cx="145" cy="45" r="14" fill="#18181b" stroke="#3f3f46" strokeWidth="1" />
                          <text x="145" y="49" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">R</text>
                        </g>
                      )}

                      {/* Graphic for Relay Module */}
                      {isRelay && (
                        <g transform={`translate(${comp.x + 15}, ${comp.y + 35})`}>
                          <rect width="200" height="75" rx="6" fill="#1e3a8a" stroke="#3b82f6" strokeWidth="1" />
                          <text x="100" y="32" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">
                            SONGLE RELAY 5V
                          </text>
                          <text x="100" y="50" textAnchor="middle" fill="#bfdbfe" fontSize="8" fontFamily="monospace">
                            10A 250VAC / 10A 30VDC
                          </text>
                        </g>
                      )}

                      {/* Graphic for Servo Motor */}
                      {isServo && (
                        <g transform={`translate(${comp.x + 20}, ${comp.y + 35})`}>
                          <rect width="190" height="70" rx="6" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="1" />
                          <circle cx="45" cy="35" r="20" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" />
                          <rect x="42" y="12" width="60" height="10" rx="3" fill="#ffffff" stroke="#94a3b8" strokeWidth="1" />
                          <text x="110" y="40" fill="#ffffff" fontSize="10" fontWeight="bold">SG90 9g</text>
                        </g>
                      )}

                      {/* Component Pins */}
                      {comp.pins.map((pin, pIdx) => {
                        const px = comp.x + 30 + pIdx * 45;
                        const py = comp.y + comp.height - 4;
                        const isPinActive = highlightedPin === pin.name;

                        return (
                          <g 
                            key={pIdx}
                            className="cursor-pointer"
                            onClick={() => setHighlightedPin(highlightedPin === pin.name ? null : pin.name)}
                          >
                            <circle
                              cx={px}
                              cy={py}
                              r="4"
                              fill={
                                pin.type === 'power' ? '#ef4444' :
                                pin.type === 'ground' ? '#27272a' :
                                pin.type === 'i2c' ? '#38bdf8' : '#22c55e'
                              }
                              stroke="#ffffff"
                              strokeWidth="1"
                            />
                            <text
                              x={px}
                              y={py - 8}
                              textAnchor="middle"
                              fill={isPinActive ? '#f27d26' : '#a1a1aa'}
                              fontSize="8"
                              fontFamily="monospace"
                              fontWeight={isPinActive ? 'bold' : 'normal'}
                            >
                              {pin.label}
                            </text>
                          </g>
                        );
                      })}
                    </g>
                  );
                })}

                {/* ======================================================== */}
                {/* 4. REALISTIC JUMPER WIRES & FLOW PARTICLES */}
                {/* ======================================================== */}
                <g id="wires-layer">
                  {wiresList.map((wire) => {
                    const strokeWidth = wire.isHighlighted ? 4.5 : 2.8;
                    const opacity = highlightedPin 
                      ? (wire.isHighlighted ? 1 : 0.2) 
                      : (wire.isAssembled ? 0.9 : 0.8);

                    return (
                      <g 
                        key={wire.id} 
                        className="cursor-pointer group"
                        onClick={() => setHighlightedPin(highlightedPin === wire.toLabel ? null : wire.toLabel)}
                      >
                        {/* Wire Background Shadow */}
                        <path
                          d={wire.path}
                          fill="none"
                          stroke="#000000"
                          strokeWidth={strokeWidth + 2.5}
                          strokeLinecap="round"
                          opacity={opacity * 0.7}
                        />

                        {/* Main Colored Flexible Wire */}
                        <path
                          d={wire.path}
                          fill="none"
                          stroke={wire.colorHex}
                          strokeWidth={strokeWidth}
                          strokeLinecap="round"
                          strokeDasharray={wire.type === 'i2c' ? "6,3" : "none"}
                          filter={wire.isHighlighted ? "url(#proto-wire-selected)" : undefined}
                          opacity={opacity}
                          className="transition-all duration-200"
                        />

                        {/* Animated Current Flow Particles */}
                        {showParticles && !wire.isAssembled && (
                          <circle r="3" fill="#ffffff">
                            <animateMotion
                              path={wire.path}
                              dur={`${Math.max(2, 4 - strokeWidth)}s`}
                              repeatCount="indefinite"
                            />
                          </circle>
                        )}
                      </g>
                    );
                  })}
                </g>

                {/* Voltage Color Legend Box */}
                <g transform="translate(30, 680)">
                  <rect width="420" height="50" rx="8" fill="#121215" stroke="#27272a" strokeWidth="1" />
                  <text x="12" y="18" fill="#71717a" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
                    PADRÃO DE CORES DOS JUMPERS:
                  </text>
                  
                  <circle cx="18" cy="34" r="3.5" fill="#ef4444" />
                  <text x="26" y="37" fill="#f4f4f5" fontSize="8" fontFamily="monospace">5V</text>

                  <circle cx="70" cy="34" r="3.5" fill="#f97316" />
                  <text x="78" y="37" fill="#f4f4f5" fontSize="8" fontFamily="monospace">3.3V</text>

                  <circle cx="130" cy="34" r="3.5" fill="#27272a" stroke="#71717a" strokeWidth="1" />
                  <text x="138" y="37" fill="#f4f4f5" fontSize="8" fontFamily="monospace">GND</text>

                  <circle cx="190" cy="34" r="3.5" fill="#38bdf8" />
                  <text x="198" y="37" fill="#f4f4f5" fontSize="8" fontFamily="monospace">SDA</text>

                  <circle cx="250" cy="34" r="3.5" fill="#facc15" />
                  <text x="258" y="37" fill="#f4f4f5" fontSize="8" fontFamily="monospace">SCL</text>

                  <circle cx="310" cy="34" r="3.5" fill="#22c55e" />
                  <text x="318" y="37" fill="#f4f4f5" fontSize="8" fontFamily="monospace">GPIO</text>

                  <circle cx="370" cy="34" r="3.5" fill="#a855f7" />
                  <text x="378" y="37" fill="#f4f4f5" fontSize="8" fontFamily="monospace">PWM</text>
                </g>
              </svg>
            </div>

            {/* ======================================================== */}
            {/* MINI-MAP RADAR OVERLAY (BOTTOM-LEFT) */}
            {/* ======================================================== */}
            {showMiniMap && (
              <div className="absolute bottom-3 left-3 z-20 bg-[#121215]/95 border border-[#27272a] hover:border-[#3f3f46] p-2 rounded-xl shadow-2xl backdrop-blur-md hidden sm:flex flex-col gap-1.5 transition-all w-48">
                <div className="flex items-center justify-between text-[10px] text-[#a1a1aa] font-semibold uppercase tracking-wider px-0.5">
                  <span className="flex items-center gap-1 text-[#f27d26]">
                    <Compass className="w-3 h-3" />
                    Mini-Mapa
                  </span>
                  <div className="flex items-center gap-1">
                    <span className="font-mono text-[9px] text-[#71717a]">{Math.round(zoom * 100)}%</span>
                    <button
                      onClick={() => setShowMiniMap(false)}
                      className="text-[#71717a] hover:text-white p-0.5 rounded transition-colors"
                      title="Ocultar Mini-Mapa (Tecla M)"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                <div 
                  className="relative w-full h-24 bg-[#09090b] rounded-lg border border-[#27272a] overflow-hidden cursor-crosshair group"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const clickXRatio = (e.clientX - rect.left) / rect.width;
                    const clickYRatio = (e.clientY - rect.top) / rect.height;
                    // Map 0..1 to SVG dimensions -30..1050 and -60..720
                    const targetWorldX = -30 + clickXRatio * 1080;
                    const targetWorldY = -60 + clickYRatio * 780;
                    const newPanX = (540 - targetWorldX) * zoom;
                    const newPanY = (390 - targetWorldY) * zoom;
                    setPan({ x: Math.round(newPanX), y: Math.round(newPanY) });
                  }}
                  title="Clique para navegar rapidamente até esta área"
                >
                  <svg viewBox="-30 -60 1080 780" className="w-full h-full pointer-events-none">
                    {/* Mini Breadboard Base */}
                    <rect x={protoX} y={protoY} width={protoWidth} height={protoHeight} rx="12" fill="#d4d4d8" stroke="#71717a" strokeWidth="2" />
                    {/* Mini MCU */}
                    <rect x={boardNode.x} y={boardNode.y} width={boardNode.width} height={boardNode.height} rx="8" fill="#3b82f6" opacity="0.8" />
                    {/* Mini Modules */}
                    {externalComponents.map((s) => (
                      <rect key={s.id} x={s.x} y={s.y} width={s.width} height={s.height} rx="6" fill="#f27d26" opacity="0.8" />
                    ))}
                    {/* Viewport Frame Box */}
                    {(() => {
                      const vWidth = Math.min(1080 / zoom, 1080);
                      const vHeight = Math.min(780 / zoom, 780);
                      const vX = 540 - (vWidth / 2) - (pan.x / zoom);
                      const vY = 390 - (vHeight / 2) - (pan.y / zoom);
                      return (
                        <rect
                          x={vX}
                          y={vY}
                          width={vWidth}
                          height={vHeight}
                          fill="#f27d26"
                          fillOpacity="0.18"
                          stroke="#f27d26"
                          strokeWidth="6"
                          strokeDasharray="12 6"
                          rx="8"
                        />
                      );
                    })()}
                  </svg>
                  <div className="absolute bottom-1 right-1 pointer-events-none text-[8px] font-mono text-[#71717a] bg-[#09090b]/80 px-1 rounded">
                    Clique p/ mover
                  </div>
                </div>
              </div>
            )}

            {/* ======================================================== */}
            {/* FLOATING ZOOM & INSPECTION CONTROLLER HUD (BOTTOM-RIGHT) */}
            {/* ======================================================== */}
            <div className="absolute bottom-3 right-3 z-20 flex flex-col items-end gap-2">
              
              {/* Presets Bar (Pills) */}
              <div className="hidden sm:flex items-center gap-1 bg-[#121215]/95 border border-[#27272a] p-1 rounded-xl shadow-2xl backdrop-blur-md">
                <span className="text-[10px] text-[#71717a] font-semibold uppercase px-1.5 hidden md:inline">Presets:</span>
                {[
                  { label: 'Ajustar', val: null, action: handleFitToScreen },
                  { label: '50%', val: 0.5 },
                  { label: '100%', val: 1.0 },
                  { label: '175%', val: 1.75 },
                  { label: '300%', val: 3.0 },
                  { label: '500%', val: 5.0 },
                ].map((item) => (
                  <button
                    key={item.label}
                    onClick={() => {
                      if (item.action) {
                        item.action();
                      } else if (item.val) {
                        handleSetDirectZoom(item.val);
                      }
                    }}
                    className={`px-2 py-1 rounded-lg text-[10px] font-mono transition-all ${
                      item.val && Math.abs(zoom - item.val) < 0.08
                        ? 'bg-[#f27d26] text-black font-extrabold shadow-sm'
                        : 'bg-[#18181b] hover:bg-[#27272a] text-[#a1a1aa] hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Main Zoom Dock with Slider & Fine Controls */}
              <div className="flex items-center gap-2 bg-[#121215]/95 border border-[#27272a] hover:border-[#3f3f46] p-1.5 sm:p-2 rounded-2xl shadow-2xl backdrop-blur-md transition-all">
                
                {/* Shortcuts Help Trigger */}
                <button
                  onClick={() => setShowKeyboardHelp(true)}
                  className="p-1.5 rounded-xl bg-[#18181b] hover:bg-[#202024] text-[#a1a1aa] hover:text-white border border-[#27272a] transition-all"
                  title="Ajuda com Atalhos do Teclado (H ou ?)"
                >
                  <Keyboard className="w-3.5 h-3.5" />
                </button>

                {/* Toggle Mini-Map */}
                <button
                  onClick={() => setShowMiniMap(!showMiniMap)}
                  className={`p-1.5 rounded-xl border transition-all ${
                    showMiniMap
                      ? 'bg-[#18181b] text-[#f27d26] border-[#f27d26]/40'
                      : 'bg-[#18181b] text-[#71717a] border-[#27272a] hover:text-white'
                  }`}
                  title="Alternar Mini-Mapa (M)"
                >
                  <Compass className="w-3.5 h-3.5" />
                </button>

                {/* Quick Fullscreen Button in HUD */}
                <button
                  onClick={toggleFullscreen}
                  className={`p-1.5 rounded-xl border transition-all ${
                    isFullscreen
                      ? 'bg-[#f27d26] text-black border-[#f27d26] font-bold shadow-md'
                      : 'bg-[#18181b] text-[#71717a] border-[#27272a] hover:text-white'
                  }`}
                  title={isFullscreen ? 'Sair da Tela Cheia (Tecla T)' : 'Expandir para Tela Cheia (Tecla T)'}
                >
                  {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                </button>

                <div className="w-[1px] h-5 bg-[#27272a] mx-0.5" />

                {/* Zoom Out Button */}
                <button
                  onClick={() => handleZoomOut(0.25)}
                  className="p-1.5 rounded-xl bg-[#18181b] hover:bg-[#27272a] text-[#a1a1aa] hover:text-white border border-[#27272a] active:scale-95 transition-all"
                  title="Reduzir Zoom (-)"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>

                {/* Interactive Zoom Slider */}
                <div className="hidden sm:flex items-center gap-1.5 px-1.5">
                  <input
                    type="range"
                    min="35"
                    max="500"
                    step="5"
                    value={Math.round(zoom * 100)}
                    onChange={(e) => handleSetDirectZoom(Number(e.target.value) / 100)}
                    className="w-24 sm:w-32 h-1.5 bg-[#27272a] rounded-lg appearance-none cursor-pointer accent-[#f27d26]"
                    title="Controle contínuo de Zoom (35% a 500%)"
                  />
                </div>

                {/* Zoom In Button */}
                <button
                  onClick={() => handleZoomIn(0.25)}
                  className="p-1.5 rounded-xl bg-[#18181b] hover:bg-[#27272a] text-[#a1a1aa] hover:text-white border border-[#27272a] active:scale-95 transition-all"
                  title="Aumentar Zoom (+)"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>

                {/* Numeric Indicator & Reset */}
                <button
                  onClick={handleResetZoom}
                  className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#18181b] hover:bg-[#27272a] text-white hover:text-[#f27d26] border border-[#27272a] font-mono text-xs font-bold transition-all"
                  title="Clique para redefinir para 100% e centralizar (Tecla 0)"
                >
                  <span>{Math.round(zoom * 100)}%</span>
                  <RotateCcw className="w-3 h-3 text-[#71717a]" />
                </button>
              </div>
            </div>

            {/* ======================================================== */}
            {/* KEYBOARD SHORTCUTS HELP MODAL POPUP */}
            {/* ======================================================== */}
            {showKeyboardHelp && (
              <div 
                className="absolute inset-0 z-40 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
                onClick={() => setShowKeyboardHelp(false)}
              >
                <div 
                  className="bg-[#121215] border border-[#27272a] max-w-md w-full rounded-2xl p-5 shadow-2xl space-y-4"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex items-center justify-between pb-3 border-b border-[#27272a]">
                    <div className="flex items-center gap-2">
                      <Keyboard className="w-5 h-5 text-[#f27d26]" />
                      <h3 className="font-bold text-sm text-white">Atalhos & Controles de Zoom</h3>
                    </div>
                    <button
                      onClick={() => setShowKeyboardHelp(false)}
                      className="p-1 text-[#a1a1aa] hover:text-white rounded-lg hover:bg-[#18181b] transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="space-y-2.5 text-xs">
                    <div className="grid grid-cols-2 gap-2">
                      <div className="p-2.5 bg-[#18181b] rounded-xl border border-[#27272a] flex items-center justify-between">
                        <span className="text-[#a1a1aa]">Tela Cheia</span>
                        <kbd className="px-2 py-1 bg-[#27272a] rounded font-mono text-[11px] text-white font-bold">T / F11</kbd>
                      </div>
                      <div className="p-2.5 bg-[#18181b] rounded-xl border border-[#27272a] flex items-center justify-between">
                        <span className="text-[#a1a1aa]">Ajustar à Tela</span>
                        <kbd className="px-2 py-1 bg-[#27272a] rounded font-mono text-[11px] text-white font-bold">F</kbd>
                      </div>
                      <div className="p-2.5 bg-[#18181b] rounded-xl border border-[#27272a] flex items-center justify-between">
                        <span className="text-[#a1a1aa]">Aumentar Zoom</span>
                        <kbd className="px-2 py-1 bg-[#27272a] rounded font-mono text-[11px] text-white font-bold">+</kbd>
                      </div>
                      <div className="p-2.5 bg-[#18181b] rounded-xl border border-[#27272a] flex items-center justify-between">
                        <span className="text-[#a1a1aa]">Reduzir Zoom</span>
                        <kbd className="px-2 py-1 bg-[#27272a] rounded font-mono text-[11px] text-white font-bold">-</kbd>
                      </div>
                      <div className="p-2.5 bg-[#18181b] rounded-xl border border-[#27272a] flex items-center justify-between">
                        <span className="text-[#a1a1aa]">Escala 1:1 (Centro)</span>
                        <kbd className="px-2 py-1 bg-[#27272a] rounded font-mono text-[11px] text-white font-bold">0</kbd>
                      </div>
                      <div className="p-2.5 bg-[#18181b] rounded-xl border border-[#27272a] flex items-center justify-between">
                        <span className="text-[#a1a1aa]">Mini-Mapa Radar</span>
                        <kbd className="px-2 py-1 bg-[#27272a] rounded font-mono text-[11px] text-white font-bold">M</kbd>
                      </div>
                    </div>

                    <div className="p-3 bg-[#18181b] rounded-xl border border-[#27272a] space-y-1.5 text-[11px]">
                      <div className="flex items-center gap-2 text-white">
                        <Maximize2 className="w-3.5 h-3.5 text-[#f27d26]" />
                        <span className="font-semibold">Modo Tela Cheia Imersivo:</span>
                      </div>
                      <p className="text-[#a1a1aa]">
                        Expande a protoboard para 100% da janela do navegador. Pressione a tecla <strong className="text-white">T</strong> para alternar ou clique no botão de Tela Cheia.
                      </p>
                      <div className="flex items-center gap-2 text-white pt-1">
                        <Crosshair className="w-3.5 h-3.5 text-[#f27d26]" />
                        <span className="font-semibold">Zoom Inteligente no Cursor:</span>
                      </div>
                      <p className="text-[#a1a1aa]">
                        Ao girar a roda do mouse (Scroll), o zoom foca automaticamente na posição exata onde o cursor está apontando.
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => setShowKeyboardHelp(false)}
                    className="w-full py-2 bg-[#f27d26] hover:bg-[#ff8c3a] text-black font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all"
                  >
                    Entendido
                  </button>
                </div>
              </div>
            )}

          </div>

          {/* ======================================================== */}
          {/* SIDEBAR: WIRING STEP-BY-STEP CHECKLIST */}
          {/* ======================================================== */}
          {isSidebarOpen && (
            <div className="w-full lg:w-96 bg-[#121215] border-t lg:border-t-0 lg:border-l border-[#27272a] flex flex-col h-72 lg:h-auto overflow-hidden shrink-0 animate-fadeIn">
              
              {/* Sidebar Header with Progress Bar */}
              <div className="p-3 sm:p-4 bg-[#18181b] border-b border-[#27272a] space-y-2 shrink-0">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-white flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    Guia de Fiação & Conexões
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono font-bold text-[#f27d26]">
                      {assembledCount}/{wiresList.length} ({assemblyPercent}%)
                    </span>
                    <button
                      onClick={() => setIsSidebarOpen(false)}
                      className="text-[#71717a] hover:text-white p-1 rounded hover:bg-[#27272a] transition-colors"
                      title="Ocultar Painel Lateral"
                    >
                      <PanelRightClose className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full h-1.5 bg-[#27272a] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-500 to-[#f27d26] transition-all duration-300 rounded-full"
                    style={{ width: `${assemblyPercent}%` }}
                  />
                </div>
                <p className="text-[10px] text-[#a1a1aa] leading-tight">
                  Marque cada jumper conforme insere na protoboard física para guiar sua montagem:
                </p>
              </div>

              {/* Scrollable Wiring Checklist List */}
              <div className="flex-1 overflow-y-auto p-2 sm:p-3 space-y-2 scrollbar-thin">
                {wiresList.map((wire) => (
                  <div
                    key={wire.id}
                    onClick={() => setHighlightedPin(highlightedPin === wire.toLabel ? null : wire.toLabel)}
                    className={`p-2.5 rounded-lg border transition-all cursor-pointer text-xs ${
                      wire.isHighlighted
                        ? 'bg-[#18181b] border-[#f27d26]'
                        : wire.isAssembled
                        ? 'bg-[#121215] border-emerald-900/50 opacity-80'
                        : 'bg-[#18181b] border-[#27272a] hover:border-[#3f3f46]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleAssembledWire(wire.id);
                          }}
                          className="text-[#71717a] hover:text-emerald-400 transition-colors shrink-0"
                        >
                          {wire.isAssembled ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 fill-emerald-950" />
                          ) : (
                            <Circle className="w-4 h-4 text-[#52525b]" />
                          )}
                        </button>
                        
                        <div className="min-w-0">
                          <div className="font-semibold text-white flex items-center gap-1.5 flex-wrap">
                            <span className="font-mono text-[#f27d26]">{wire.fromLabel}</span>
                            <span className="text-[#52525b]">➔</span>
                            <span className="font-mono text-[#38bdf8]">{wire.toLabel}</span>
                          </div>
                          <p className="text-[11px] text-[#a1a1aa] truncate mt-0.5">{wire.function}</p>
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-1 shrink-0">
                        <span 
                          className="px-2 py-0.5 rounded text-[9px] font-semibold uppercase tracking-wider"
                          style={{
                            backgroundColor: `${wire.colorHex}20`,
                            color: wire.colorHex,
                            border: `1px solid ${wire.colorHex}40`,
                          }}
                        >
                          {wire.rawColor}
                        </span>
                        <span className="text-[9px] font-mono text-[#71717a]">{wire.voltage}</span>
                      </div>
                    </div>

                    {wire.note && (
                      <div className="mt-1.5 pt-1.5 border-t border-[#27272a] flex items-start gap-1.5 text-[10px] text-amber-400/90">
                        <AlertTriangle className="w-3 h-3 shrink-0 mt-0.5 text-amber-400" />
                        <span>{wire.note}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Bottom Caution Footer */}
              <div className="p-3 bg-[#18181b] border-t border-[#27272a] text-[10px] text-[#a1a1aa] flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-[#f27d26] shrink-0" />
                <span>Sempre confira as tensões de 3.3V vs 5V antes de ligar a alimentação!</span>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
