import { ComponentItem } from '../types';

export const COMPONENTS_DATA: ComponentItem[] = [
  // SENSORES
  {
    id: 'sensor-dht22',
    name: 'Sensor DHT22 / AM2302 (Temperatura & Umidade)',
    type: 'sensor',
    category: 'Ambiental',
    shortDesc: 'Sensor digital de alta precisão para medição de temperatura (-40 a 80°C) e umidade relativa (0 a 100%).',
    specs: {
      'Tensão de Operação': '3.3V a 5.5V DC',
      'Faixa de Temperatura': '-40°C a +80°C (±0.5°C)',
      'Faixa de Umidade': '0% a 100% RH (±2%)',
      'Taxa de Amostragem': '0.5 Hz (1 leitura a cada 2 segundos)',
      'Protocolo': 'Barramento proprietário de 1 fio (Single-Wire)',
    },
    pinout: ['1. VCC (3.3V a 5V)', '2. DATA (Sinal Digital)', '3. NC (Não conectado)', '4. GND'],
    wiringTip: 'Conecte um resistor de pull-up de 4.7kΩ ou 10kΩ entre o pino DATA e o VCC se o seu módulo não tiver resistor integrado.',
    safetyWarning: 'Não faça leituras em intervalos menores que 2 segundos, ou o sensor retornará valores defasados (NaN).',
    codeSnippet: `#include "DHT.h"
#define DHTPIN 2     // Pino onde o DATA está conectado
#define DHTTYPE DHT22

DHT dht(DHTPIN, DHTTYPE);

void setup() {
  Serial.begin(9600);
  dht.begin();
}

void loop() {
  delay(2000);
  float umidade = dht.readHumidity();
  float temp = dht.readTemperature();
  Serial.print("Umid: "); Serial.print(umidade);
  Serial.print("% | Temp: "); Serial.print(temp); Serial.println("°C");
}`,
    exampleUse: 'Estações meteorológicas, controle de estufas, monitoramento de data centers e automação de ar condicionado.',
    priceEstimate: 'R$ 25 - R$ 45',
    difficulty: 'Fácil',
  },
  {
    id: 'sensor-bmp280',
    name: 'Sensor BMP280 / BME280 (Pressão, Temp & Altitude)',
    type: 'sensor',
    category: 'Ambiental & Barométrico',
    shortDesc: 'Sensor barométrico MEMS ultra-compacto da Bosch para cálculo de altitude e pressão atmosférica.',
    specs: {
      'Tensão de Operação': '1.8V a 3.6V (Atenção: 3.3V Máximo!)',
      'Faixa de Pressão': '300 a 1100 hPa (equivale a -500m a +9000m)',
      'Precisão de Altitude': '±1 metro de resolução barométrica',
      'Comunicação': 'I2C (Endereço 0x76 ou 0x77) e SPI',
    },
    pinout: ['VCC (3.3V)', 'GND', 'SCL (Clock I2C)', 'SDA (Data I2C)', 'CSB', 'SDO (define endereço I2C)'],
    wiringTip: 'Para usar no Arduino Uno (5V), certifique-se de que a plaquinha possui regulador de 3.3V onboard ou use divisor de tensão nos sinais I2C.',
    codeSnippet: `#include <Wire.h>
#include <Adafruit_BMP280.h>

Adafruit_BMP280 bmp; // I2C

void setup() {
  Serial.begin(115200);
  if (!bmp.begin(0x76)) {
    Serial.println("BMP280 não encontrado! Verifique fiação.");
    while (1);
  }
}

void loop() {
  Serial.print("Pressão: "); Serial.print(bmp.readPressure() / 100.0F); Serial.println(" hPa");
  Serial.print("Altitude aprox: "); Serial.print(bmp.readAltitude(1013.25)); Serial.println(" m");
  delay(1000);
}`,
    exampleUse: 'Altímetros para drones, previsão do tempo local, barômetros de bolso e telemetria de foguetes experimentais.',
    priceEstimate: 'R$ 18 - R$ 35',
    difficulty: 'Médio',
  },
  {
    id: 'sensor-hcsr04',
    name: 'Sensor Ultrassônico HC-SR04 (Distância)',
    type: 'sensor',
    category: 'Proximidade & Distância',
    shortDesc: 'Mede distâncias de 2 cm a 400 cm emitindo pulsos de ultrassom a 40 kHz e calculando o tempo de eco.',
    specs: {
      'Tensão de Alimentação': '5V DC',
      'Corrente de Trabalho': '15 mA',
      'Faixa de Medição': '2 cm a 400 cm',
      'Ângulo de Abertura': '15 graus',
      'Sinal de Trigger': 'Pulso HIGH de 10µs',
    },
    pinout: ['VCC (5V)', 'Trig (Disparo / Saída do MCU)', 'Echo (Eco / Retorno ao MCU)', 'GND'],
    wiringTip: 'Se usar com ESP32 ou Raspberry Pi (3.3V), adicione um divisor de tensão (1kΩ + 2kΩ) no pino ECHO para não enviar 5V ao microcontrolador!',
    codeSnippet: `const int trigPin = 9;
const int echoPin = 10;

void setup() {
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
  Serial.begin(9600);
}

void loop() {
  digitalWrite(trigPin, LOW);
  delayMicroseconds(2);
  digitalWrite(trigPin, HIGH);
  delayMicroseconds(10);
  digitalWrite(trigPin, LOW);

  long duracao = pulseIn(echoPin, HIGH);
  float distanciaCm = duracao * 0.034 / 2; // Velocidade do som / ida e volta

  Serial.print("Distância: "); Serial.print(distanciaCm); Serial.println(" cm");
  delay(200);
}`,
    exampleUse: 'Robôs com desvio de obstáculos, medidor de nível de caixa d\'água sem contato e alarmes de proximidade.',
    priceEstimate: 'R$ 12 - R$ 22',
    difficulty: 'Fácil',
  },
  {
    id: 'sensor-mpu6050',
    name: 'Sensor MPU-6050 (Acelerômetro + Giroscópio 6-Eixos)',
    type: 'sensor',
    category: 'Inercial & Movimento',
    shortDesc: 'Combina acelerômetro de 3 eixos e giroscópio de 3 eixos com processador de movimento digital (DMP) integrado.',
    specs: {
      'Tensão': '3.3V a 5V (possui regulador onboard)',
      'Escalas do Acelerômetro': '±2g, ±4g, ±8g, ±16g',
      'Escalas do Giroscópio': '±250, ±500, ±1000, ±2000 °/s',
      'Interface': 'I2C (Endereço padrão 0x68)',
    },
    pinout: ['VCC', 'GND', 'SCL', 'SDA', 'XDA', 'XCL', 'AD0 (GND=0x68, VCC=0x69)', 'INT (Interrupção)'],
    wiringTip: 'Para obter ângulos estáveis (Roll/Pitch/Yaw), combine os dados de acelerômetro e giroscópio usando um Filtro Complementar ou Filtro de Kalman.',
    codeSnippet: `#include <Wire.h>
#include <MPU6050.h>

MPU6050 mpu;

void setup() {
  Serial.begin(115200);
  Wire.begin();
  mpu.initialize();
  Serial.println(mpu.testConnection() ? "MPU6050 Conectado!" : "Falha no MPU6050");
}

void loop() {
  int16_t ax, ay, az, gx, gy, gz;
  mpu.getMotion6(&ax, &ay, &az, &gx, &gy, &gz);
  Serial.print("Acel X: "); Serial.print(ax);
  Serial.print(" | Giro Z: "); Serial.println(gz);
  delay(100);
}`,
    exampleUse: 'Robôs autoequilibrados (Segway DIY), controladores de games com gestos, estabilização de gimbal e drones.',
    priceEstimate: 'R$ 22 - R$ 40',
    difficulty: 'Médio',
  },
  {
    id: 'sensor-soil-capacitive',
    name: 'Sensor Capacitivo de Umidade do Solo V1.2',
    type: 'sensor',
    category: 'Agrícola & Solo',
    shortDesc: 'Mede a umidade do solo por variação de capacitância, sem sofrer corrosão galvânica como os sensores resistivos comuns.',
    specs: {
      'Tensão de Trabalho': '3.3V a 5.5V DC',
      'Sinal de Saída': 'Analógico (Tensão inversamente proporcional à umidade)',
      'Durabilidade': 'Extremamente alta (sem eletrodos expostos)',
    },
    pinout: ['VCC (3.3V ou 5V)', 'GND', 'AOUT (Saída Analógica)'],
    wiringTip: 'Calibre o sensor lendo o valor analógico no ar seco (valor alto, ex: ~3200 no ESP32) e na água pura (valor baixo, ex: ~1400) para mapear 0 a 100%.',
    exampleUse: 'Vasos auto-irrigáveis, agricultura de precisão, estufas inteligentes e monitoramento florestal.',
    priceEstimate: 'R$ 15 - R$ 28',
    difficulty: 'Fácil',
  },

  // ATUADORES
  {
    id: 'actuator-sg90',
    name: 'Micro Servo Motor SG90 (9g)',
    type: 'actuator',
    category: 'Motores & Movimento',
    shortDesc: 'Servo motor miniatura capaz de girar com precisão de 0 a 180 graus usando controle por largura de pulso (PWM).',
    specs: {
      'Tensão de Operação': '4.8V a 6.0V',
      'Torque': '1.8 kg.cm (a 4.8V)',
      'Velocidade': '0.10 seg/60 graus',
      'Ângulo de Rotação': '0° a 180°',
      'Controle': 'Sinal PWM de 50Hz (pulsos de 1ms a 2ms)',
    },
    pinout: ['Marrom: GND', 'Vermelho: VCC (5V)', 'Laranja/Amarelo: Sinal PWM'],
    wiringTip: 'NUNCA alimente servos múltiplos direto do pino 5V do Arduino ou ESP32! Os picos de corrente podem reiniciar o microcontrolador. Use fonte externa de 5V com GND comum.',
    safetyWarning: 'Não force o braço do servo manualmente além do batente mecânico de 180° para não quebrar as engrenagens plásticas.',
    codeSnippet: `#include <Servo.h>

Servo meuServo;

void setup() {
  meuServo.attach(9); // Pino digital 9
}

void loop() {
  meuServo.write(0);   // Move para 0 graus
  delay(1000);
  meuServo.write(90);  // Move para 90 graus
  delay(1000);
  meuServo.write(180); // Move para 180 graus
  delay(1000);
}`,
    exampleUse: 'Braços robóticos educacionais, trancas de portas inteligentes, pan & tilt de câmeras e garras mecânicas.',
    priceEstimate: 'R$ 12 - R$ 25',
    difficulty: 'Fácil',
  },
  {
    id: 'actuator-relay-module',
    name: 'Módulo Relé 5V com Optoacoplador',
    type: 'actuator',
    category: 'Chaveamento de Potência',
    shortDesc: 'Permite acionar com segurança cargas de alta tensão (lâmpadas 110V/220V, bombas d\'água) com isolamento elétrico.',
    specs: {
      'Tensão da Bobina': '5V DC',
      'Capacidade de Carga': '10A 250V AC / 10A 30V DC',
      'Isolamento': 'Optoacoplador óptico PC817',
      'Configuração de Contato': 'NO (Normalmente Aberto) / COM (Comum) / NC (Normalmente Fechado)',
    },
    pinout: ['VCC (5V)', 'GND', 'IN (Sinal de Controle)', 'JD-VCC (Alimentação isolada do relé via Jumper)'],
    wiringTip: 'A maioria dos módulos relé é "Active-LOW", ou seja, aciona quando o pino está em LOW e desliga em HIGH.',
    safetyWarning: 'CUIDADO EXTREMO com a rede elétrica 110V/220V! Sempre desligue os disjuntores antes de mexer na fiação de potência.',
    codeSnippet: `const int pinoRele = 7;

void setup() {
  pinMode(pinoRele, OUTPUT);
  digitalWrite(pinoRele, HIGH); // Inicia desligado (Active LOW)
}

void loop() {
  digitalWrite(pinoRele, LOW);  // Liga a lâmpada
  delay(3000);
  digitalWrite(pinoRele, HIGH); // Desliga a lâmpada
  delay(3000);
}`,
    exampleUse: 'Automação de lâmpadas residenciais, acionamento de eletrodomésticos, bombas de irrigação e portões.',
    priceEstimate: 'R$ 10 - R$ 20 (1 Canal) | R$ 25 - R$ 45 (4 Canais)',
    difficulty: 'Fácil',
  },
  {
    id: 'actuator-oled-ssd1306',
    name: 'Display OLED 0.96" I2C (SSD1306 128x64)',
    type: 'actuator',
    category: 'Displays & Interface Visual',
    shortDesc: 'Display gráfico monocromático de altíssimo contraste e baixo consumo com comunicação por apenas 2 fios I2C.',
    specs: {
      'Resolução': '128 x 64 pixels',
      'Tensão': '3.3V a 5V',
      'Controlador': 'SSD1306',
      'Interface': 'I2C (Endereço 0x3C padrão)',
      'Consumo': '~0.04W (cada pixel emite sua própria luz)',
    },
    pinout: ['VCC', 'GND', 'SCL (Clock I2C)', 'SDA (Data I2C)'],
    wiringTip: 'No Arduino Uno use A4 (SDA) e A5 (SCL). No ESP32 use GPIO 21 (SDA) e GPIO 22 (SCL).',
    codeSnippet: `#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>

#define SCREEN_WIDTH 128
#define SCREEN_HEIGHT 64
Adafruit_SSD1306 display(SCREEN_WIDTH, SCREEN_HEIGHT, &Wire, -1);

void setup() {
  display.begin(SSD1306_SWITCHCAPVCC, 0x3C);
  display.clearDisplay();
  display.setTextSize(1);
  display.setTextColor(WHITE);
  display.setCursor(0, 10);
  display.println("MUNDO MAKER BRASIL");
  display.setCursor(0, 30);
  display.println("Pronto para Criar!");
  display.display();
}

void loop() {}`,
    exampleUse: 'Painéis de instrumentos, smartwatches DIY, consoles portáteis retrô e leitores de telemetria.',
    priceEstimate: 'R$ 20 - R$ 38',
    difficulty: 'Fácil',
  },
  {
    id: 'actuator-ws2812b',
    name: 'LED Endereçável WS2812B (NeoPixel)',
    type: 'actuator',
    category: 'Iluminação & LEDs',
    shortDesc: 'Cada LED possui um chip inteligente interno, permitindo controlar cores RGB individuais em fitas de centenas de LEDs usando 1 único pino.',
    specs: {
      'Tensão de Alimentação': '5V DC',
      'Consumo': 'Até 60mA por LED em branco 100% de brilho',
      'Cores': '16.7 milhões de cores (24-bit TrueColor)',
      'Protocolo': 'Linha de dados serial de 800 kHz (NRZ)',
    },
    pinout: ['+5V', 'DIN (Data Input)', 'GND', 'DOUT (Data Output para encadear)'],
    wiringTip: 'Coloque um capacitor eletrolítico de 1000µF 16V na alimentação da fita e um resistor de 330Ω a 470Ω na linha de dados DIN para evitar queimar o primeiro LED.',
    exampleUse: 'Ambilight para TV, matrizes de animação, iluminação decorativa e indicadores de status de robôs.',
    priceEstimate: 'R$ 35 - R$ 75 por metro',
    difficulty: 'Médio',
  },

  // FABRICAÇÃO DIGITAL
  {
    id: 'fab-impressao-3d',
    name: 'Impressão 3D (FDM vs Resina SLA)',
    type: 'fabrication',
    category: 'Modelagem Física',
    shortDesc: 'A tecnologia que materializa cases personalizados, engrenagens e suportes mecânicos para suas placas.',
    specs: {
      'Tecnologia FDM': 'Filamento fundido (PLA, PETG, ABS, TPU flexível). Ideal para peças mecânicas e caixas.',
      'Tecnologia SLA': 'Fotopolimerização de resina líquida com luz UV. Detalhamento microscópico para miniaturas.',
      'Slicers Recomendados': 'PrusaSlicer, OrcaSlicer, Ultimaker Cura.',
      'Parâmetros-Chave': 'Altura de camada (0.2mm padrão), Infill (15% a 30% giroid), Paredes (3 perímetros).',
    },
    wiringTip: 'Filamento PLA: Bico a 200-210°C, Mesa a 50-60°C. PETG: Bico a 230-245°C, Mesa a 70-80°C. ABS exige gabinete fechado contra correntes de ar.',
    safetyWarning: 'A resina SLA é tóxica e exige luvas de nitrilo, óculos e álcool isopropílico para lavagem e cura UV.',
    exampleUse: 'Criação de gabinetes sob medida para ESP32 e Arduino com furações exatas para conectores USB e parafusos M3.',
    priceEstimate: 'Impressoras FDM de entrada: R$ 1.200 a R$ 2.500',
    difficulty: 'Médio',
  },
  {
    id: 'fab-corte-laser',
    name: 'Corte e Gravação a Laser',
    type: 'fabrication',
    category: 'Corte Rápido',
    shortDesc: 'Corte preciso de chapas de acrílico e MDF em segundos para montagem de estruturas estilo encaixe de dedos.',
    specs: {
      'Tipos de Laser': 'Laser Diodo (5W-20W para MDF/madeira) e Laser CO2 (40W-100W para acrílico transparente e corte espesso)',
      'Softwares': 'LightBurn, LaserGRBL, Inkscape',
      'Materiais Permitidos': 'MDF cru, Madeira balsa, Acrílico colorido/transparente, Couro, Papelão',
      'MATERIAIS PROIBIDOS': 'PVC, Vinil, Couro sintético com cloro (libera gás cloro tóxico que destrói os pulmões e a máquina)',
    },
    wiringTip: 'Desenhe as peças no Inkscape ou Fusion 360 considerando a largura do corte do laser (Kerf ~0.15mm) para encaixes por pressão perfeitos.',
    safetyWarning: 'NUNCA opere o laser sem óculos de proteção com a densidade óptica (OD) específica para o comprimento de onda do seu feixe.',
    exampleUse: 'Chassis de robôs móveis, caixas acrílicas transparentes e painéis frontais gravados.',
    priceEstimate: 'Máquinas de gravação: R$ 1.500 a R$ 4.000',
    difficulty: 'Médio',
  },
  {
    id: 'fab-pcb-design',
    name: 'Criação de PCBs (Placas de Circuito Impresso)',
    type: 'fabrication',
    category: 'Eletrônica Profissional',
    shortDesc: 'Como transformar um emaranhado de fios na protoboard em uma placa de circuito profissional com máscara de solda.',
    specs: {
      'Ferramentas EDA': 'KiCad 8 (Gratuito e Open Source), EasyEDA (Web com integração JLCPCB)',
      'Fluxo de Trabalho': '1. Desenho do Esquemático -> 2. Associação de Footprints -> 3. Roteamento de Trilhas -> 4. Regras DRC -> 5. Exportação de Gerber',
      'Espessura de Trilha': 'Padrão sinal: 0.25mm a 0.3mm. Alimentação/Potência: 0.8mm a 2.0mm ou plano de cobre GND',
    },
    wiringTip: 'Sempre adicione um plano de terra (GND Fill Zone) nas duas camadas para reduzir ruídos eletromagnéticos e facilitar a dissipação térmica.',
    exampleUse: 'Placas profissionais para comercialização de produtos IoT ou automação compacta.',
    priceEstimate: 'Produção de 5 placas industriais com frete: R$ 40 - R$ 90',
    difficulty: 'Avançado',
  },

  // BANCADA ESSENCIAL
  {
    id: 'bench-multimeter',
    name: 'Multímetro Digital com Teste de Continuidade',
    type: 'workbench',
    category: 'Instrumentação',
    shortDesc: 'A ferramenta número 1 do Maker. Seus "olhos" para enxergar tensão, corrente, resistência e curtos-circuitos.',
    specs: {
      'Funções Indispensáveis': 'Buzzer de Continuidade (avisa na hora se duas pistas estão em curto), Tensão DC (200mV a 600V), Resistência (Ohms)',
      'Recursos Pro': 'Auto-Range (escala automática), True RMS, Frequencímetro e Teste de Diodo/Transistor',
    },
    wiringTip: 'Para medir TENSÃO: pontas de prova em PARALELO com o circuito. Para medir CORRENTE: pontas em SÉRIE (circuito aberto).',
    safetyWarning: 'NUNCA tente medir tensão com as pontas conectadas no borne de 10A de medição de corrente! Isso causa curto-circuito direto.',
    exampleUse: 'Descobrir fios rompidos, verificar se a fonte está fornecendo 5.0V estáveis e identificar o valor de resistores.',
    priceEstimate: 'R$ 45 (Básico) a R$ 180 (Com Auto-Range e Capacímetro)',
    difficulty: 'Fácil',
  },
  {
    id: 'bench-soldering',
    name: 'Estação de Solda com Controle de Temperatura',
    type: 'workbench',
    category: 'Montagem & Solda',
    shortDesc: 'Essencial para soldar barras de pinos (headers) em ESP32s, sensores e criar conexões mecânicas duradouras.',
    specs: {
      'Tipos Recomendados': 'Ferros modernos com ponta ativa inteligente T12 / TS100 / Pinecil ou estação analógica 936 de 60W',
      'Temperatura Ideal': '300°C a 350°C para solda estanho 63/37 (chumbo) | 360°C a 380°C para solda Lead-Free',
      'Acessórios': 'Fluxo de solda pastoso, malha de cobre dessoldadora, esponja vegetal úmida e limpador de latão',
    },
    wiringTip: 'Aqueça ao mesmo tempo o pad da placa e o terminal do componente por 2 segundos antes de encostar o fio de estanho. A solda deve fluir e formar um "vulcão brilhante".',
    safetyWarning: 'A ponta atinge mais de 350°C. Sempre use suporte adequado e trabalhe em local bem ventilado para não inalar fumos de fluxo.',
    exampleUse: 'Soldar headers no Arduino Nano, montar shields e emendar cabos de alimentação de alta corrente.',
    priceEstimate: 'R$ 80 (Ferro 60W com regulagem) a R$ 280 (Estação T12 digital)',
    difficulty: 'Médio',
  },
  {
    id: 'bench-power-supply',
    name: 'Fonte de Bancada Ajustável CC/CV (0-30V / 0-5A)',
    type: 'workbench',
    category: 'Alimentação',
    shortDesc: 'Fornece tensões precisas com limitação de corrente configurável para testar circuitos sem risco de queimar componentes.',
    specs: {
      'Controle': 'Tensão Constante (CV) e Corrente Constante (CC)',
      'Proteções': 'Proteção contra curto-circuito (desarma instantaneamente se houver erro na protoboard)',
      'Alternativas Portáteis': 'Módulos Step-Down LM2596 ou fontes USB-C PD com gatilho de tensão',
    },
    wiringTip: 'Ao ligar um circuito recém-montado pela primeira vez, ajuste o limite de corrente para apenas 100mA. Se houver um curto, a tensão cairá e nada queimará!',
    exampleUse: 'Alimentar circuitos híbridos com 12V para motores e 5V/3.3V para microcontroladores.',
    priceEstimate: 'R$ 280 a R$ 650',
    difficulty: 'Médio',
  },
];
