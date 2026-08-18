import { BoardSpec } from '../types';

export const BOARDS_DATA: BoardSpec[] = [
  {
    id: 'arduino-uno-r3',
    name: 'Arduino Uno R3',
    family: 'arduino',
    categoryTitle: 'O Clássico Indestrutível',
    tagline: 'A porta de entrada definitiva para o mundo da eletrônica e programação embarcada.',
    badge: 'Mais Popular',
    mcu: 'ATmega328P',
    architecture: 'AVR 8-bit',
    clockSpeed: '16 MHz',
    flashMemory: '32 KB (0.5 KB usado pelo bootloader)',
    sram: '2 KB',
    operatingVoltage: '5V',
    inputVoltage: '7V a 12V (via conector Jack P4 ou Vin)',
    digitalPins: 14,
    analogPins: 6,
    pwmPins: 6,
    wireless: 'Nativo não (expansível via Shields)',
    strengths: [
      'Extremamente robusto e tolerante a pequenos erros de novatos',
      'Compatibilidade universal com 99% das bibliotecas C++ existentes',
      'Nível lógico de 5V direto (ideal para relés e sensores tradicionais)',
      'Circuito integrado soquetado DIP (fácil de substituir se queimar)',
    ],
    weaknesses: [
      'Pouca memória RAM (2KB satura rápido com arrays grandes ou strings)',
      'Sem Wi-Fi ou Bluetooth nativo',
      'Velocidade de processamento modesta para processamento pesado',
    ],
    whenToChoose: 'Quando você está começando do zero, precisa de pinos 5V nativos sem divisores de tensão, ou busca projetos com relés, motores simples e sensores básicos.',
    priceRange: 'R$ 45 - R$ 90',
    pinoutSummary: {
      powerPins: ['5V (saída)', '3.3V (saída até 50mA)', 'GND (3x)', 'Vin (7-12V)', 'IOREF', 'RESET'],
      i2cPins: 'SDA no pino A4, SCL no pino A5 (também duplicados nos pinos dedicados)',
      spiPins: 'MOSI (11), MISO (12), SCK (13), SS (10)',
      uartPins: 'RX (0), TX (1) [compartilhado com o chip USB]',
      specialNotes: 'Os pinos digitais 3, 5, 6, 9, 10 e 11 possuem PWM por hardware (~490Hz a 980Hz).',
    },
    sampleCode: `// Blink Clássico no Arduino Uno
void setup() {
  pinMode(LED_BUILTIN, OUTPUT); // Pino 13
  Serial.begin(9600);
  Serial.println("Arduino Uno Inicializado com Sucesso!");
}

void loop() {
  digitalWrite(LED_BUILTIN, HIGH);
  delay(1000);
  digitalWrite(LED_BUILTIN, LOW);
  delay(1000);
}`,
    iconName: 'Cpu',
    difficulty: 'Iniciante',
  },
  {
    id: 'arduino-nano',
    name: 'Arduino Nano V3',
    family: 'arduino',
    categoryTitle: 'O Campeão de Protoboard',
    tagline: 'Todo o poder do Uno em um formato compacto projetado para encaixar direto na protoboard.',
    badge: 'Compacto',
    mcu: 'ATmega328P',
    architecture: 'AVR 8-bit',
    clockSpeed: '16 MHz',
    flashMemory: '32 KB',
    sram: '2 KB',
    operatingVoltage: '5V',
    inputVoltage: '7V a 12V (pino Vin) ou 5V via Mini/Micro-USB',
    digitalPins: 14,
    analogPins: 8,
    pwmPins: 6,
    wireless: 'Nativo não',
    strengths: [
      'Encaixa perfeitamente em protoboards sem fios emaranhados',
      'Possui 2 pinos analógicos extras (A6 e A7)',
      'Preço extremamente acessível em compras por lote',
      'Perfeito para caixas pequenas e projetos definitivos',
    ],
    weaknesses: [
      'Geralmente usa chip conversor CH340 que exige instalação de driver no Windows',
      'Regulador de 3.3V com corrente muito limitada',
    ],
    whenToChoose: 'Quando o projeto precisa ser compacto, permanente ou quando você está montando circuitos em protoboard sem querer ocupar espaço desnecessário.',
    priceRange: 'R$ 25 - R$ 45',
    pinoutSummary: {
      powerPins: ['5V', '3.3V', 'GND (2x)', 'Vin', 'RST'],
      i2cPins: 'SDA (A4), SCL (A5)',
      spiPins: 'D11 (MOSI), D12 (MISO), D13 (SCK), D10 (SS)',
      uartPins: 'D0 (RX), D1 (TX)',
      specialNotes: 'Os pinos A6 e A7 são exclusivamente analógicos (não funcionam como digital I/O).',
    },
    sampleCode: `// Leitura Analógica no Arduino Nano
void setup() {
  Serial.begin(115200);
}

void loop() {
  int valorA0 = analogRead(A0);
  float tensao = valorA0 * (5.0 / 1023.0);
  Serial.print("Leitura A0: ");
  Serial.print(valorA0);
  Serial.print(" | Tensão: ");
  Serial.println(tensao);
  delay(500);
}`,
    iconName: 'Minimize2',
    difficulty: 'Iniciante',
  },
  {
    id: 'arduino-mega-2560',
    name: 'Arduino Mega 2560',
    family: 'arduino',
    categoryTitle: 'O Monstro das Conexões',
    tagline: 'Desenvolvido para projetos complexos que exigem dezenas de sensores, impressoras 3D e robôs multi-eixos.',
    badge: '54 Pinos I/O',
    mcu: 'ATmega2560',
    architecture: 'AVR 8-bit',
    clockSpeed: '16 MHz',
    flashMemory: '256 KB (8 KB usado pelo bootloader)',
    sram: '8 KB',
    operatingVoltage: '5V',
    inputVoltage: '7V a 12V',
    digitalPins: 54,
    analogPins: 16,
    pwmPins: 15,
    wireless: 'Não nativo',
    strengths: [
      'Impressionantes 54 pinos digitais e 16 analógicos',
      '4 portas seriais de hardware (UART) independentes',
      '4x mais memória SRAM e 8x mais Flash que o Uno',
      'A base histórica de firmwares como Marlin (impressoras 3D) e GRBL CNC',
    ],
    weaknesses: [
      'Tamanho físico avantajado',
      'Clock de 16MHz ainda limitado para tarefas de visão ou IoT pesada',
    ],
    whenToChoose: 'Quando seu projeto precisa se comunicar com múltiplos módulos seriais (GPS, Bluetooth, SIM800L ao mesmo tempo) ou controlar dezenas de servomotores/relés.',
    priceRange: 'R$ 80 - R$ 160',
    pinoutSummary: {
      powerPins: ['5V', '3.3V', 'GND', 'Vin'],
      i2cPins: 'SDA (Pino 20), SCL (Pino 21)',
      spiPins: 'MOSI (51), MISO (50), SCK (52), SS (53)',
      uartPins: 'Serial0 (0/1), Serial1 (19/18), Serial2 (17/16), Serial3 (15/14)',
      specialNotes: 'Possui 6 interrupções externas de hardware dedicadas.',
    },
    sampleCode: `// Utilizando múltiplas portas seriais no Mega
void setup() {
  Serial.begin(115200);   // Monitor Serial USB
  Serial1.begin(9600);    // GPS ou Módulo Bluetooth
  Serial.println("Mega 2560 - Multi-UART Pronto");
}

void loop() {
  if (Serial1.available()) {
    char c = Serial1.read();
    Serial.write(c);
  }
}`,
    iconName: 'Grid',
    difficulty: 'Iniciante',
  },
  {
    id: 'esp32-wroom',
    name: 'ESP32 (ESP-WROOM-32)',
    family: 'esp',
    categoryTitle: 'O Titã da Conectividade IoT',
    tagline: 'Dual Core de 240MHz com Wi-Fi, Bluetooth BLE e Deep Sleep por uma fração do preço.',
    badge: 'Rei do IoT',
    mcu: 'Xtensa Dual-Core 32-bit LX6',
    architecture: 'Tensilica LX6 32-bit',
    clockSpeed: 'Até 240 MHz',
    flashMemory: '4 MB a 16 MB SPI Flash',
    sram: '520 KB SRAM (+ 8MB PSRAM em algumas variantes)',
    operatingVoltage: '3.3V (CUIDADO: Pinos NÃO toleram 5V)',
    inputVoltage: '5V (via Micro USB/Vin com regulador onboard)',
    digitalPins: 36,
    analogPins: 18,
    pwmPins: 16,
    wireless: 'Wi-Fi 802.11 b/g/n (150 Mbps) + Bluetooth v4.2 BR/EDR & BLE',
    strengths: [
      'Poder computacional brutal (Dual Core 240MHz roda FreeRTOS nativo)',
      'Wi-Fi e Bluetooth BLE integrados no próprio silício',
      'Modo Deep Sleep com consumo de apenas ~10 a 15 microamperes (µA)',
      'Pinos de toque capacitivo integrados, 2x DACs de 8-bit e 2x I2C',
      'Suporte para criptografia de hardware (AES, SHA-2, RSA, ECC)',
    ],
    weaknesses: [
      'Pinos de 3.3V (conectar 5V direto nos GPIOs queima o microcontrolador)',
      'ADC2 não funciona quando o Wi-Fi está ligado (usar sempre pinos do ADC1)',
      'Alguns pinos têm funções reservadas no boot (GPIO 0, 2, 12, 15)',
    ],
    whenToChoose: 'A escolha obrigatória para 90% dos projetos modernos: IoT, automação residencial, web servers locais, dashboards via MQTT, streaming de áudio e conexões com nuvem.',
    priceRange: 'R$ 35 - R$ 65',
    pinoutSummary: {
      powerPins: ['3V3', 'GND', 'VIN (5V)'],
      i2cPins: 'Padrão: SDA (GPIO 21), SCL (GPIO 22) - remapeável via software!',
      spiPins: 'MOSI (GPIO 23), MISO (GPIO 19), SCK (GPIO 18), CS (GPIO 5)',
      uartPins: 'UART0 (GPIO 1/3), UART1 (GPIO 9/10), UART2 (GPIO 16/17)',
      specialNotes: 'ADC1 (GPIOs 32, 33, 34, 35, 36, 39) é seguro para ler com Wi-Fi ativo.',
    },
    sampleCode: `#include <WiFi.h>

const char* ssid = "MINHA_REDE_WIFI";
const char* password = "MINHA_SENHA_WIFI";

void setup() {
  Serial.begin(115200);
  WiFi.begin(ssid, password);
  Serial.print("Conectando ao Wi-Fi");
  
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  
  Serial.println("\\nWi-Fi Conectado com Sucesso!");
  Serial.print("Endereço IP Local: ");
  Serial.println(WiFi.localIP());
}

void loop() {
  // Código IoT
}`,
    iconName: 'Wifi',
    difficulty: 'Intermediário',
  },
  {
    id: 'esp8266-nodemcu',
    name: 'ESP8266 NodeMCU V3',
    family: 'esp',
    categoryTitle: 'O Pioneiro da Revolução IoT',
    tagline: 'O chip que democratizou a Internet das Coisas no mundo Maker.',
    badge: 'Econômico',
    mcu: 'Tensilica L106 32-bit Single-Core',
    architecture: 'Tensilica 32-bit',
    clockSpeed: '80 MHz (overclock até 160 MHz)',
    flashMemory: '4 MB',
    sram: '80 KB (~50KB livres para usuário)',
    operatingVoltage: '3.3V',
    inputVoltage: '5V (Micro USB)',
    digitalPins: 17,
    analogPins: 1,
    pwmPins: 16,
    wireless: 'Wi-Fi 802.11 b/g/n',
    strengths: [
      'Preço extremamente baixo para uma placa com Wi-Fi',
      'Ecossistema maduro com milhares de tutoriais e projetos prontos',
      'Compatibilidade total com Arduino IDE, ESPHome e Tasmota',
    ],
    weaknesses: [
      'Apenas 1 pino analógico (A0) limitado de 0V a 1.0V (ou 3.3V no NodeMCU)',
      'Sem Bluetooth',
      'Mapeamento confuso de pinos (D1 = GPIO 5, D2 = GPIO 4, etc.)',
    ],
    whenToChoose: 'Quando o objetivo é um sensor Wi-Fi único de baixíssimo custo (ex: sensor de presença ou tomada inteligente simples) sem necessidade de Bluetooth.',
    priceRange: 'R$ 22 - R$ 38',
    pinoutSummary: {
      powerPins: ['3V3', 'GND', 'VIN (5V)'],
      i2cPins: 'D2 (GPIO 4 / SDA), D1 (GPIO 5 / SCL)',
      spiPins: 'D7 (MOSI), D6 (MISO), D5 (SCK), D8 (CS)',
      uartPins: 'TX (GPIO 1), RX (GPIO 3)',
      specialNotes: 'Atenção: Sempre use as constantes D1, D2 no código ou o número GPIO real.',
    },
    sampleCode: `#include <ESP8266WiFi.h>

void setup() {
  Serial.begin(115200);
  pinMode(LED_BUILTIN, OUTPUT);
  Serial.println("ESP8266 Pronto!");
}

void loop() {
  digitalWrite(LED_BUILTIN, LOW); // No ESP8266 o LED onboard é ativo em LOW
  delay(500);
  digitalWrite(LED_BUILTIN, HIGH);
  delay(500);
}`,
    iconName: 'Radio',
    difficulty: 'Intermediário',
  },
  {
    id: 'raspberry-pi-pico',
    name: 'Raspberry Pi Pico (RP2040)',
    family: 'pico',
    categoryTitle: 'A Joia Flexível da Raspberry Pi',
    tagline: 'Dual Core ARM Cortex-M0+ com Máquinas de Estado Programáveis (PIO) para controle de alta precisão.',
    badge: 'Máquinas PIO',
    mcu: 'RP2040',
    architecture: 'Dual-core ARM Cortex-M0+',
    clockSpeed: '133 MHz (estável em overclock a 250+ MHz)',
    flashMemory: '2 MB QSPI Flash externa',
    sram: '264 KB SRAM em 6 bancos independentes',
    operatingVoltage: '3.3V',
    inputVoltage: '1.8V a 5.5V (ampla faixa de alimentação)',
    digitalPins: 26,
    analogPins: 3,
    pwmPins: 16,
    wireless: 'Pico W possui Wi-Fi e Bluetooth (versão padrão não)',
    strengths: [
      '8 Máquinas de Estado PIO: criam novos protocolos de hardware sem sobrecarregar a CPU',
      'Dual Core com excelente suporte para C/C++ SDK e MicroPython oficial',
      'Regulador de tensão eficiente capaz de operar com 2 ou 3 pilhas AA',
      'Preço imbatível e documentação oficial impecável',
    ],
    weaknesses: [
      'Versão base não tem Wi-Fi (requer a versão Pico W)',
      'Sem memória Flash interna no chip (usa chip SPI externo)',
    ],
    whenToChoose: 'Quando você precisa de temporizações hiper-precisas em microssegundos (ex: emuladores de cartuchos, controladores de matriz de LED WS2812 de alta velocidade ou síntese de sinal).',
    priceRange: 'R$ 35 - R$ 75',
    pinoutSummary: {
      powerPins: ['3V3', 'VSYS (1.8-5.5V)', 'VBUS (5V USB)', 'GND (8x)'],
      i2cPins: 'I2C0 (GP4/GP5 ou GP8/GP9), I2C1 (GP6/GP7)',
      spiPins: 'SPI0 (GP16-GP19), SPI1 (GP10-GP13)',
      uartPins: 'UART0 (GP0/GP1), UART1 (GP4/GP5 ou GP8/GP9)',
      specialNotes: 'Possui sensor de temperatura interno acoplado ao ADC4.',
    },
    sampleCode: `# MicroPython no Raspberry Pi Pico
from machine import Pin
import time

led = Pin(25, Pin.OUT)

while True:
    led.toggle()
    time.sleep(0.5)
`,
    iconName: 'Zap',
    difficulty: 'Iniciante',
  },
  {
    id: 'stm32-black-pill',
    name: 'STM32 Black Pill (F411CEU6)',
    family: 'stm32',
    categoryTitle: 'Desempenho de Engenharia Industrial',
    tagline: 'ARM Cortex-M4 com unidade de ponto flutuante (FPU) e 100MHz por valor de Arduino.',
    badge: 'Alto Desempenho',
    mcu: 'STM32F411CEU6',
    architecture: 'ARM Cortex-M4 de 32-bit com FPU',
    clockSpeed: '100 MHz',
    flashMemory: '512 KB',
    sram: '128 KB',
    operatingVoltage: '3.3V (vários pinos são 5V Tolerant!)',
    inputVoltage: '5V via USB-C ou pino 5V',
    digitalPins: 32,
    analogPins: 10,
    pwmPins: 16,
    wireless: 'Não nativo',
    strengths: [
      'Unidade de Ponto Flutuante (FPU) por hardware para cálculos matemáticos rápidos',
      'Conector USB-C moderno e confiável',
      'Vários pinos toleram 5V (marcados com FT no datasheet)',
      'Canais DMA de alta velocidade para transferência de dados sem uso de CPU',
    ],
    weaknesses: [
      'Curva de aprendizado maior para configurar na Arduino IDE (usa STM32Duino)',
      'Não possui Wi-Fi ou Bluetooth',
    ],
    whenToChoose: 'Quando você precisa de cálculos matemáticos intensos (filtros de Kalman, robótica avançada, controle de voo de drones ou áudio DSP).',
    priceRange: 'R$ 38 - R$ 65',
    pinoutSummary: {
      powerPins: ['3.3V', 'GND', '5V', 'VBAT'],
      i2cPins: 'I2C1 (PB6/PB7 ou PB8/PB9), I2C2 (PB10/PB3), I2C3 (PA8/PB4)',
      spiPins: 'SPI1 (PA5/PA6/PA7), SPI2 (PB13/PB14/PB15), SPI3, SPI4',
      uartPins: 'USART1 (PA9/PA10), USART2 (PA2/PA3), USART6 (PA11/PA12)',
      specialNotes: 'Possui botão USER no pino PA0 e LED onboard no pino PC13.',
    },
    sampleCode: `// Código para STM32 Black Pill na Arduino IDE
void setup() {
  pinMode(PC13, OUTPUT); // LED onboard (ativo em LOW)
  Serial.begin(115200);
}

void loop() {
  digitalWrite(PC13, LOW);
  delay(100);
  digitalWrite(PC13, HIGH);
  delay(900);
}`,
    iconName: 'Server',
    difficulty: 'Avançado',
  },
  {
    id: 'raspberry-pi-4',
    name: 'Raspberry Pi 4 / 5',
    family: 'raspberry',
    categoryTitle: 'O Computador de Placa Única (SBC)',
    tagline: 'Sistema operacional Linux completo, visão computacional com OpenCV e servidor de IA local.',
    badge: 'Mini Computador',
    mcu: 'Broadcom BCM2711 / BCM2712 Quad-Core 64-bit',
    architecture: 'Quad-core ARM Cortex-A72 / A76 (64-bit)',
    clockSpeed: '1.8 GHz a 2.4 GHz',
    flashMemory: 'Cartão MicroSD / SSD NVMe via PCIe',
    sram: '2 GB, 4 GB ou 8 GB LPDDR4',
    operatingVoltage: '5V (alimentação via USB-C 3A a 5A)',
    inputVoltage: '5V DC',
    digitalPins: 40,
    analogPins: 0,
    pwmPins: 4,
    wireless: 'Wi-Fi Dual Band 2.4/5.0 GHz + Bluetooth 5.0 BLE + Gigabit Ethernet',
    strengths: [
      'Roda Linux (Raspberry Pi OS, Ubuntu, Home Assistant OS)',
      'Capaz de rodar modelos de Inteligência Artificial, OpenCV, YOLO e Docker',
      'Saída de vídeo dupla 4K Micro-HDMI e portas USB 3.0',
      'Ideal para ser o "Cérebro Central" que gerencia dezenas de ESP32s e Arduinos',
    ],
    weaknesses: [
      'Não é um microcontrolador de tempo real (não use para controle de motor em microssegundos)',
      'Sem pinos analógicos nativos (requer ADC I2C como ADS1115)',
      'Preço mais elevado e consumo de energia considerável (requer fonte de 15W a 27W)',
    ],
    whenToChoose: 'Quando o projeto exige reconhecimento facial, servidor local Home Assistant, gravação de câmeras, processamento de imagens, banco de dados ou painel web completo.',
    priceRange: 'R$ 450 - R$ 850',
    pinoutSummary: {
      powerPins: ['3.3V (Pinos 1, 17)', '5V (Pinos 2, 4)', 'GND (Pinos 6, 9, 14, 20, 25, 30, 34, 39)'],
      i2cPins: 'I2C1: SDA (Pino 3 / GPIO 2), SCL (Pino 5 / GPIO 3)',
      spiPins: 'SPI0: MOSI (Pino 19), MISO (Pino 21), SCLK (Pino 23), CE0 (Pino 24)',
      uartPins: 'TX (Pino 8 / GPIO 14), RX (Pino 10 / GPIO 15)',
      specialNotes: 'Header de 40 pinos com nível lógico de 3.3V.',
    },
    sampleCode: `# Python com gpiozero na Raspberry Pi
from gpiozero import LED, Button
from signal import pause

led = LED(17)
botao = Button(2)

botao.when_pressed = led.on
botao.when_released = led.off

print("Servidor Raspberry Pi rodando!")
pause()
`,
    iconName: 'Terminal',
    difficulty: 'Avançado',
  },
];
