import { KitItem } from '../types';

export const KIT_ITEMS: KitItem[] = [
  // Placas
  { id: 'k1', name: 'Arduino Uno R3 ou Arduino Nano V3', category: 'Placas', approxPriceBRL: 35, priority: 'Essencial', reason: 'A melhor placa para aprender pinos, lógica e prototipagem sem medo de queimar.' },
  { id: 'k2', name: 'ESP32 DevKit V1 (30 ou 38 pinos)', category: 'Placas', approxPriceBRL: 45, priority: 'Essencial', reason: 'Essencial para qualquer projeto com Wi-Fi, Bluetooth, automação ou dashboards.' },
  { id: 'k3', name: 'Raspberry Pi Pico (RP2040)', category: 'Placas', approxPriceBRL: 38, priority: 'Recomendado', reason: 'Excelente para quem quer aprender MicroPython e controle de motores de alta precisão.' },

  // Sensores
  { id: 'k4', name: 'Sensor de Temperatura & Umidade DHT22 / DHT11', category: 'Sensores', approxPriceBRL: 22, priority: 'Essencial', reason: 'O sensor mais clássico para começar a capturar grandezas do mundo real.' },
  { id: 'k5', name: 'Sensor Ultrassônico HC-SR04', category: 'Sensores', approxPriceBRL: 15, priority: 'Essencial', reason: 'Indispensável para robôs com desvio de obstáculos e medição de distâncias.' },
  { id: 'k6', name: 'Sensor de Presença Infravermelho PIR (HC-SR501)', category: 'Sensores', approxPriceBRL: 12, priority: 'Recomendado', reason: 'Detecta movimento de pessoas para automação de iluminação e alarmes.' },
  { id: 'k7', name: 'Sensor Barométrico e Altitude BMP280', category: 'Sensores', approxPriceBRL: 18, priority: 'Recomendado', reason: 'Aprenda a ler o barramento I2C com alta precisão e criar altímetros.' },
  { id: 'k8', name: 'Sensor de Luz LDR + Potenciômetro 10k', category: 'Sensores', approxPriceBRL: 6, priority: 'Essencial', reason: 'Para aprender entradas analógicas e circuitos divisores de tensão.' },

  // Atuadores
  { id: 'k9', name: 'Micro Servo Motor SG90 (9g)', category: 'Atuadores', approxPriceBRL: 16, priority: 'Essencial', reason: 'Cria movimentos angulares mecânicos controlados por sinal PWM.' },
  { id: 'k10', name: 'Módulo Relé 5V com Optoacoplador (1 ou 2 canais)', category: 'Atuadores', approxPriceBRL: 15, priority: 'Essencial', reason: 'A chave segura para acionar lâmpadas e eletrodomésticos reais.' },
  { id: 'k11', name: 'Display OLED 0.96" I2C SSD1306 (128x64)', category: 'Atuadores', approxPriceBRL: 25, priority: 'Recomendado', reason: 'Interface gráfica compacta e elegante com apenas 2 fios de dados.' },
  { id: 'k12', name: 'Buzzer Ativo/Passivo 5V', category: 'Atuadores', approxPriceBRL: 4, priority: 'Essencial', reason: 'Geração de alertas sonoros, beeps e melodias com tone().' },

  // Bancada & Ferramentas
  { id: 'k13', name: 'Multímetro Digital com Teste de Continuidade', category: 'Bancada', approxPriceBRL: 55, priority: 'Essencial', reason: 'A ferramenta mais importante da bancada para checar tensões e encontrar curtos.' },
  { id: 'k14', name: 'Protoboard 830 Pontos + Kit 65 Cabos Jumper M-M / M-F', category: 'Bancada', approxPriceBRL: 28, priority: 'Essencial', reason: 'Onde todos os seus protótipos ganham vida sem solda.' },
  { id: 'k15', name: 'Ferro de Solda 60W com Suporte + Tubo de Estanho 63/37', category: 'Bancada', approxPriceBRL: 45, priority: 'Recomendado', reason: 'Para soldar headers em placas ESP32, sensores e criar cabos definitivos.' },

  // Consumíveis
  { id: 'k16', name: 'Kit de Resistores Variados (220Ω, 330Ω, 1kΩ, 10kΩ)', category: 'Consumíveis', approxPriceBRL: 14, priority: 'Essencial', reason: 'Resistores para LEDs, pull-ups e divisores de tensão.' },
  { id: 'k17', name: 'Kit de LEDs Coloridos 5mm (Vermelho, Verde, Azul, Amarelo)', category: 'Consumíveis', approxPriceBRL: 12, priority: 'Essencial', reason: 'Indicadores visuais para testes rápidos de código e saídas digitais.' },
  { id: 'k18', name: 'Botões Push-Button 4 terminais com capas', category: 'Consumíveis', approxPriceBRL: 8, priority: 'Essencial', reason: 'Para testar entradas digitais, interrupções e acionamentos.' },
];
