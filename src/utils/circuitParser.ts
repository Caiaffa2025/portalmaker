import { UnifiedProject } from '../components/ProjectDetailPage';

/**
 * Parses any AI response, markdown table, or prompt text into a structured UnifiedProject
 * for the visual circuit schematic and breadboard assembly viewer.
 */
export function parseCircuitFromAiResponse(aiText: string, defaultTitle = 'Circuito Maker Sob Medida'): UnifiedProject {
  const lines = aiText.split('\n');
  
  // 1. Detect title
  let title = defaultTitle;
  for (const line of lines) {
    if (line.startsWith('# ') || line.startsWith('### ') || line.startsWith('## ')) {
      const candidate = line.replace(/^#+\s+/, '').replace(/[🚀📟⚡💡🛠️📋🔌💻🛡️🌟]/g, '').trim();
      if (candidate.length > 4 && !candidate.toLowerCase().includes('diagnóstico') && !candidate.toLowerCase().includes('erro')) {
        title = candidate;
        break;
      }
    }
  }

  // 2. Detect board
  let boardRequired = 'ESP32 DevKit V1';
  const lowerText = aiText.toLowerCase();
  if (lowerText.includes('raspberry pi pico') || lowerText.includes('rp2040')) {
    boardRequired = 'Raspberry Pi Pico (RP2040)';
  } else if (lowerText.includes('arduino uno') || lowerText.includes('atmega328p')) {
    boardRequired = 'Arduino Uno R3';
  } else if (lowerText.includes('stm32') || lowerText.includes('blue pill')) {
    boardRequired = 'STM32 Blue Pill (STM32F103)';
  } else if (lowerText.includes('esp8266') || lowerText.includes('nodemcu')) {
    boardRequired = 'ESP8266 NodeMCU';
  }

  // 3. Detect wiring from Markdown tables or pin lists
  const wiring: UnifiedProject['wiring'] = [];
  const tableLines = lines.filter(l => l.trim().startsWith('|') && l.includes('|'));

  if (tableLines.length >= 3) {
    // Has a markdown table
    const headerRow = tableLines[0].toLowerCase();
    if (headerRow.includes('pino') || headerRow.includes('sensor') || headerRow.includes('módulo') || headerRow.includes('display') || headerRow.includes('conexão') || headerRow.includes('esp32') || headerRow.includes('arduino')) {
      for (let i = 2; i < tableLines.length; i++) {
        const cols = tableLines[i].split('|').map(c => c.trim().replace(/\*\*/g, '').replace(/`/g, '')).filter(Boolean);
        if (cols.length >= 2) {
          const target = cols[0]; // e.g. "VCC" or "Display OLED VCC"
          const pin = cols[1];    // e.g. "3.3V" or "GPIO 21"
          const desc = cols[2] || 'Conexão de sinal / alimentação';
          
          let wireColor = 'Amarelo';
          let voltage = '3.3V';

          const combined = (target + ' ' + pin + ' ' + desc).toLowerCase();
          if (combined.includes('gnd') || combined.includes('terra')) {
            wireColor = 'Preto';
            voltage = 'GND';
          } else if (combined.includes('5v') || combined.includes('vin') || combined.includes('vcc 5v')) {
            wireColor = 'Vermelho';
            voltage = '5V';
          } else if (combined.includes('3.3v') || combined.includes('3v3') || combined.includes('vcc')) {
            wireColor = 'Vermelho';
            voltage = '3.3V';
          } else if (combined.includes('sda') || combined.includes('gpio 21') || combined.includes('a4')) {
            wireColor = 'Azul';
            voltage = '3.3V';
          } else if (combined.includes('scl') || combined.includes('gpio 22') || combined.includes('a5')) {
            wireColor = 'Amarelo';
            voltage = '3.3V';
          } else if (combined.includes('trig') || combined.includes('echo') || combined.includes('data') || combined.includes('sinal') || combined.includes('out') || combined.includes('rx') || combined.includes('tx')) {
            wireColor = 'Verde';
            voltage = '3.3V';
          }

          wiring.push({
            pin,
            target,
            wireColor,
            voltage,
            function: desc,
            note: cols[3] || undefined
          });
        }
      }
    }
  }

  // If no wiring table parsed, infer standard connections from mentioned components
  if (wiring.length === 0) {
    if (lowerText.includes('oled') || lowerText.includes('ssd1306')) {
      wiring.push(
        { pin: 'GND', target: 'Display OLED GND', wireColor: 'Preto', voltage: 'GND', function: 'Terra comum' },
        { pin: '3.3V', target: 'Display OLED VCC', wireColor: 'Vermelho', voltage: '3.3V', function: 'Alimentação 3.3V' },
        { pin: 'GPIO 22', target: 'Display OLED SCL', wireColor: 'Amarelo', voltage: '3.3V', function: 'I2C Clock de hardware' },
        { pin: 'GPIO 21', target: 'Display OLED SDA', wireColor: 'Azul', voltage: '3.3V', function: 'I2C Dados de hardware' }
      );
    }
    if (lowerText.includes('dht11') || lowerText.includes('dht22') || lowerText.includes('temperatura')) {
      wiring.push(
        { pin: 'GND', target: 'Sensor DHT22 GND', wireColor: 'Preto', voltage: 'GND', function: 'Terra' },
        { pin: '3.3V', target: 'Sensor DHT22 VCC', wireColor: 'Vermelho', voltage: '3.3V', function: 'Alimentação' },
        { pin: 'GPIO 4', target: 'Sensor DHT22 DATA', wireColor: 'Verde', voltage: '3.3V', function: 'Barramento OneWire de leitura', note: 'Resistor pull-up de 4.7kΩ a 10kΩ recomendado' }
      );
    }
    if (lowerText.includes('ultrassonico') || lowerText.includes('hc-sr04') || lowerText.includes('distancia')) {
      wiring.push(
        { pin: '5V / VIN', target: 'HC-SR04 VCC', wireColor: 'Vermelho', voltage: '5V', function: 'Alimentação 5V' },
        { pin: 'GND', target: 'HC-SR04 GND', wireColor: 'Preto', voltage: 'GND', function: 'Terra' },
        { pin: 'GPIO 5', target: 'HC-SR04 TRIG', wireColor: 'Amarelo', voltage: '3.3V', function: 'Disparo de pulso ultrassônico (10µs)' },
        { pin: 'GPIO 18', target: 'HC-SR04 ECHO', wireColor: 'Azul', voltage: '3.3V', function: 'Retorno de eco acústico', note: 'Divisor de tensão 1kΩ / 2kΩ se o sensor for 5V puro' }
      );
    }
    if (lowerText.includes('rele') || lowerText.includes('relé')) {
      wiring.push(
        { pin: '5V / VIN', target: 'Módulo Relé VCC', wireColor: 'Vermelho', voltage: '5V', function: 'Alimentação da bobina' },
        { pin: 'GND', target: 'Módulo Relé GND', wireColor: 'Preto', voltage: 'GND', function: 'Terra comum' },
        { pin: 'GPIO 26', target: 'Módulo Relé IN1', wireColor: 'Verde', voltage: '3.3V', function: 'Sinal de acionamento optoacoplado' }
      );
    }
    if (lowerText.includes('servo') || lowerText.includes('sg90')) {
      wiring.push(
        { pin: '5V / VIN', target: 'Servo SG90 VCC (Vermelho)', wireColor: 'Vermelho', voltage: '5V', function: 'Alimentação do motor' },
        { pin: 'GND', target: 'Servo SG90 GND (Marrom)', wireColor: 'Preto', voltage: 'GND', function: 'Terra' },
        { pin: 'GPIO 13', target: 'Servo SG90 PWM (Laranja)', wireColor: 'Laranja', voltage: '3.3V', function: 'Sinal de controle PWM 50Hz' }
      );
    }
    if (lowerText.includes('solo') || lowerText.includes('higrometro')) {
      wiring.push(
        { pin: '3.3V', target: 'Sensor Solo VCC', wireColor: 'Vermelho', voltage: '3.3V', function: 'Alimentação do oscilador' },
        { pin: 'GND', target: 'Sensor Solo GND', wireColor: 'Preto', voltage: 'GND', function: 'Terra' },
        { pin: 'GPIO 34', target: 'Sensor Solo AOUT', wireColor: 'Amarelo', voltage: 'ADC', function: 'Leitura analógica (ADC1)' }
      );
    }
  }

  // Fallback default wiring if still empty
  if (wiring.length === 0) {
    wiring.push(
      { pin: '3.3V', target: 'Sensor/Periférico VCC', wireColor: 'Vermelho', voltage: '3.3V', function: 'Alimentação positiva' },
      { pin: 'GND', target: 'Sensor/Periférico GND', wireColor: 'Preto', voltage: 'GND', function: 'Terra comum de referência' },
      { pin: 'GPIO 21', target: 'Linha de Dados / SDA', wireColor: 'Azul', voltage: '3.3V', function: 'Comunicação e leitura de sinais' },
      { pin: 'GPIO 22', target: 'Linha de Clock / SCL', wireColor: 'Amarelo', voltage: '3.3V', function: 'Sincronização de barramento' }
    );
  }

  // 4. Extract C++ code if present
  let code = `// Projeto gerado sob medida pelo Mentor Maker IA
#include <Arduino.h>

void setup() {
  Serial.begin(115200);
  Serial.println("Circuito e firmware inicializados com sucesso!");
}

void loop() {
  // Loop principal de execução
  delay(1000);
}`;
  const codeMatch = aiText.match(/```(?:cpp|c\+\+|c|arduino)?([\s\S]*?)```/);
  if (codeMatch && codeMatch[1].trim()) {
    code = codeMatch[1].trim();
  }

  // 5. Extract BOM
  const bom: UnifiedProject['bom'] = [
    { item: boardRequired, quantity: 1, purpose: 'Microcontrolador e processamento central', approxCost: 'R$ 38,00' },
    { item: 'Protoboard 830 Pontos com Barramentos', quantity: 1, purpose: 'Montagem sem solda do circuito', approxCost: 'R$ 18,00' },
    { item: 'Kit de Jumpers Macho-Macho e Macho-Fêmea', quantity: 1, purpose: 'Conexões elétricas flexíveis', approxCost: 'R$ 12,00' },
    { item: 'Cabo USB com suporte a dados', quantity: 1, purpose: 'Upload de firmware e alimentação', approxCost: 'R$ 15,00' },
  ];

  // Add specific detected modules to BOM
  if (wiring.some(w => w.target.toLowerCase().includes('oled'))) {
    bom.push({ item: 'Display OLED 0.96" SSD1306 I2C 128x64', quantity: 1, purpose: 'Interface visual de alta resolução', approxCost: 'R$ 22,00' });
  }
  if (wiring.some(w => w.target.toLowerCase().includes('dht'))) {
    bom.push({ item: 'Sensor de Temperatura e Umidade DHT22/DHT11', quantity: 1, purpose: 'Sensoriamento ambiental', approxCost: 'R$ 19,00' });
  }
  if (wiring.some(w => w.target.toLowerCase().includes('sr04') || w.target.toLowerCase().includes('ultrassonico'))) {
    bom.push({ item: 'Sensor Ultrassônico HC-SR04', quantity: 1, purpose: 'Medição de distância por sonar', approxCost: 'R$ 14,00' });
  }
  if (wiring.some(w => w.target.toLowerCase().includes('rele') || w.target.toLowerCase().includes('relé'))) {
    bom.push({ item: 'Módulo Relé 5V 1 Canal com Optoacoplador', quantity: 1, purpose: 'Acionamento de cargas de potência AC/DC', approxCost: 'R$ 9,50' });
  }
  if (wiring.some(w => w.target.toLowerCase().includes('servo'))) {
    bom.push({ item: 'Micro Servo Motor TowerPro SG90 9g', quantity: 1, purpose: 'Atuação mecânica e posicionamento angular', approxCost: 'R$ 16,00' });
  }

  // 6. Build realistic step-by-step assembly guide
  const steps: UnifiedProject['steps'] = [
    {
      title: 'Fixação da Placa e Preparação da Protoboard',
      desc: `Encaixe o ${boardRequired} sobre a fenda central da protoboard de 830 pontos, deixando espaço livre para conectar os fios jumper em ambas as fileiras de pinos.`,
      warning: 'Não force pinos tortos; alinhe todas as hastes metálicas antes de pressionar contra a protoboard.'
    },
    {
      title: 'Distribuição dos Barramentos de Alimentação (3.3V / 5V e GND)',
      desc: `Conecte o pino GND da placa ao barramento negativo (-) [fio preto] da protoboard. Conecte o pino de alimentação (3.3V ou 5V) ao barramento positivo (+) [fio vermelho].`,
      warning: 'Nunca conecte 5V diretamente a pinos lógicos GPIO do ESP32/RP2040 sem conversor de nível.'
    },
    {
      title: 'Conexão dos Módulos, Sensores e Fios de Sinal',
      desc: `Ligue cada componente conforme a tabela de pinagem: ${wiring.map(w => `${w.target} -> ${w.pin} (${w.wireColor})`).join('; ')}.`,
      warning: 'Confira a polaridade dos terminais VCC e GND de cada módulo antes de energizar.'
    },
    {
      title: 'Revisão Elétrica e Gravação do Código C++',
      desc: 'Faça uma checagem visual final de todos os pontos de terra comuns. Conecte o cabo USB ao computador, selecione a porta COM correta na Arduino IDE / PlatformIO e faça o upload do firmware.',
      warning: 'Se a placa aquecer ou reiniciar sem parar (brownout), desconecte imediatamente a USB e revise as linhas de alimentação.'
    }
  ];

  return {
    id: `ai-proj-${Date.now()}`,
    type: 'esp32',
    title,
    subtitle: 'Circuito Gerado & Analisado por IA',
    level: 'Intermediário',
    category: 'custom',
    duration: '45 - 90 min',
    cost: 'R$ 45 - R$ 90',
    boardRequired,
    overview: `Projeto gerado e analisado sob medida pelo Mentor Maker IA com esquema elétrico interativo, código pronto e roteiro visual de bancada.`,
    realWorldApplication: 'Automação inteligente e prototipagem rápida para bancada Maker e IoT.',
    code,
    codeLanguage: 'cpp',
    libraries: ['Wire.h', 'WiFi.h', 'Arduino.h'],
    bom,
    wiring,
    steps,
    challenges: [
      'Conexão Nuvem / MQTT: Envie as leituras para um broker MQTT (Adafruit IO ou HiveMQ) em tempo real.',
      'Alerta com Buzzer & LED RGB: Adicione sinalização acústica e luminosa para condições críticas de limite.'
    ],
    esp32Capabilities: ['GPIO Digital', 'I2C Bus', 'ADC / PWM']
  };
}
