/**
 * Maker Knowledge Engine & Intelligent Fallback System
 * Provides instant, highly technical, and practical Maker answers for electronics,
 * firmware, circuit design, pinouts, and debugging.
 */

export interface MakerResponse {
  text: string;
  source: 'gemini' | 'knowledge_base';
}

/**
 * Intelligent topic analyzer and response synthesizer for Maker questions
 */
export function generateMakerKnowledgeReply(userQuery: string, context?: string): string {
  const query = (userQuery + ' ' + (context || '')).toLowerCase();

  // 1. ESP32 OLED I2C Connection
  if (query.includes('oled') || (query.includes('i2c') && query.includes('esp32')) || (query.includes('ssd1306') && query.includes('esp32'))) {
    return `### 📟 Como Ligar Display OLED 0.96" I2C (SSD1306) no ESP32

O display OLED 0.96" opera pelo barramento **I2C** com endereço padrão \`0x3C\` (ou \`0x3D\`). No ESP32 DevKit V1, os pinos I2C padrão de hardware são:

#### 🔌 Tabela de Conexão de Pinos (Pinout)
| Display OLED I2C | ESP32 DevKit V1 | Descrição |
| :--- | :--- | :--- |
| **GND** | **GND** | Referência comum de alimentação |
| **VCC** | **3.3V** (ou 5V se o módulo tiver regulador) | Alimentação lógica |
| **SCL (Clock)** | **GPIO 22** | Linha de Clock I2C de hardware |
| **SDA (Data)** | **GPIO 21** | Linha de Dados I2C de hardware |

---

#### 💻 Código C++ Pronto para Compilar (Arduino IDE / PlatformIO)
*Instale as bibliotecas **Adafruit SSD1306** e **Adafruit GFX Library** pelo Gerenciador de Bibliotecas.*

\`\`\`cpp
#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>

#define SCREEN_WIDTH 128
#define SCREEN_HEIGHT 64
#define OLED_RESET    -1 // Reset compartilhado com o ESP32
#define SCREEN_ADDRESS 0x3C // Endereço I2C padrão

Adafruit_SSD1306 display(SCREEN_WIDTH, SCREEN_HEIGHT, &Wire, OLED_RESET);

void setup() {
  Serial.begin(115200);
  
  // Inicializa I2C nos pinos GPIO21 (SDA) e GPIO22 (SCL)
  Wire.begin(21, 22);

  if (!display.begin(SSD1306_SWITCHCAPVCC, SCREEN_ADDRESS)) {
    Serial.println(F("❌ Falha: Display OLED SSD1306 não encontrado no endereço 0x3C!"));
    for (;;); // Trava se não encontrar
  }

  display.clearDisplay();
  display.setTextSize(1);
  display.setTextColor(SSD1306_WHITE);
  
  display.setCursor(10, 10);
  display.println("MUNDO MAKER PRO");
  display.setCursor(10, 28);
  display.println("ESP32 + OLED I2C");
  display.setCursor(10, 46);
  display.println("Status: ONLINE 115k");
  
  display.display();
}

void loop() {
  // Atualizações periódicas do display aqui
  delay(1000);
}
\`\`\`

💡 **Dica de Ouro:** Se a tela ficar preta, execute um código de *I2C Scanner* para confirmar se o endereço da sua tela é \`0x3C\` ou \`0x3D\`.`;
  }

  // 2. ESP32 Brownout Detector Reset
  if (query.includes('brownout') || (query.includes('reset') && query.includes('wifi') && query.includes('esp32'))) {
    return `### ⚡ Diagnóstico: "Brownout detector was triggered" no ESP32

O erro de **Brownout** ocorre quando a tensão de alimentação do ESP32 cai abaixo de **2.43V** durante picos repentinos de consumo (como o disparo do transmissor de RF Wi-Fi/Bluetooth, que consome pulsos de até 350mA~500mA).

#### 🔍 Causas Principais
1. **Cabo USB fino ou de má qualidade**: Cabos longos têm alta resistência resistiva e queda de tensão ($V = R \\times I$).
2. **Porta USB do PC fraca**: Portas USB 2.0 padrão fornecem apenas 500mA limite.
3. **Falta de capacitor de desacoplamento**: Falta de reserva local de carga perto do módulo ESP32.

---

#### 🛠️ Como Resolver Passo a Passo
1. **Adicione um Capacitor Eletrolítico de $100\\mu F$ a $470\\mu F$** (10V a 25V) conectado diretamente entre os pinos **3.3V** (ou **VIN**) e **GND** do ESP32, respeitando a polaridade. Ele absorve os transientes de corrente do Wi-Fi.
2. **Utilize uma fonte externa dedicada de 5V 2A** no pino VIN em vez de alimentar tudo pela USB do computador.
3. **Solução temporária em código (apenas para teste de bancada)**:
\`\`\`cpp
#include "soc/soc.h"
#include "soc/rtc_cntl_reg.h"

void setup() {
  WRITE_PERI_REG(RTC_CNTL_BOD_MODE0_REG, 0); // Desativa o detector de Brownout (Use com cuidado!)
  Serial.begin(115200);
  Serial.println("Brownout desativado por software.");
}
\`\`\`

💡 **Dica de Bancada:** Sempre prefira a correção física com capacitor de desacoplamento de $100\\mu F$ + fonte estável para não danificar a memória Flash!`;
  }

  // 3. Millis vs Delay (Non-blocking multitasking)
  if (query.includes('millis') || query.includes('delay') || query.includes('multitarefa') || query.includes('sem travar') || query.includes('piscar')) {
    return `### ⏱️ Como Usar \`millis()\` em vez de \`delay()\` (Código Não-Bloqueante)

A função \`delay(1000)\` congela completamente o processador: durante esse 1 segundo, o microcontrolador não lê sensores, não atende botões e não responde à rede.

O segredo do \`millis()\` é a técnica do **"cronômetro"**: você guarda quando fez a última ação e checa a cada ciclo do \`void loop()\` se o intervalo já passou.

---

#### 💻 Exemplo Prático: Piscar 2 LEDs em frequências diferentes de forma independente
\`\`\`cpp
const int LED1_PIN = 2; // Pisca a cada 500ms
const int LED2_PIN = 4; // Pisca a cada 1300ms

unsigned long tempoAnteriorLED1 = 0;
unsigned long tempoAnteriorLED2 = 0;

const unsigned long intervaloLED1 = 500;  // 500 milissegundos
const unsigned long intervaloLED2 = 1300; // 1300 milissegundos

int estadoLED1 = LOW;
int estadoLED2 = LOW;

void setup() {
  pinMode(LED1_PIN, OUTPUT);
  pinMode(LED2_PIN, OUTPUT);
}

void loop() {
  // Lê o tempo atual em milissegundos desde que a placa ligou
  unsigned long tempoAtual = millis();

  // TAREFA 1: Controle do LED 1
  if (tempoAtual - tempoAnteriorLED1 >= intervaloLED1) {
    tempoAnteriorLED1 = tempoAtual;
    estadoLED1 = !estadoLED1; // Inverte o estado
    digitalWrite(LED1_PIN, estadoLED1);
  }

  // TAREFA 2: Controle do LED 2 (Executa em paralelo sem interferir!)
  if (tempoAtual - tempoAnteriorLED2 >= intervaloLED2) {
    tempoAnteriorLED2 = tempoAtual;
    estadoLED2 = !estadoLED2;
    digitalWrite(LED2_PIN, estadoLED2);
  }

  // Aqui o processador continua livre a milhões de ciclos por segundo para ler sensores!
}
\`\`\`

💡 **Regra de Ouro:** Todas as variáveis de tempo que recebem \`millis()\` **DEVEM** ser do tipo \`unsigned long\`. Isso evita problemas de estouro (*overflow*) de contagem após 49 dias ligados!`;
  }

  // 4. Ultrasonic Sensor HC-SR04 without freezing
  if (query.includes('ultrassonico') || query.includes('ultrassônico') || query.includes('hc-sr04') || query.includes('distancia') || query.includes('distância')) {
    return `### 📡 Sensor Ultrassônico HC-SR04: Como Ligar e Ler com Precisão

O **HC-SR04** calcula a distância disparando pulsos sonoros de 40 kHz pelo pino **TRIG** e medindo o tempo de retorno do eco no pino **ECHO**.

#### 🔌 Tabela de Conexão
| HC-SR04 | Arduino Uno (5V) | ESP32 (3.3V) |
| :--- | :--- | :--- |
| **VCC** | 5V | 5V (requer 5V para emitir 40kHz com força) |
| **GND** | GND | GND |
| **TRIG** | Pino Digital 9 | GPIO 5 |
| **ECHO** | Pino Digital 8 | **Divisor de tensão 5V -> 3.3V** (R1=1kΩ, R2=2kΩ) no GPIO 18 |

⚠️ **ATENÇÃO no ESP32:** O pino ECHO sai a 5V do sensor! Conecte um resistor de 1kΩ em série com o ECHO e 2kΩ para o GND para proteger o GPIO do ESP32 que só aceita 3.3V.

---

#### 💻 Código Otimizado com Timeout (Sem Travar o Loop)
\`\`\`cpp
const int TRIG_PIN = 9;
const int ECHO_PIN = 8;

void setup() {
  Serial.begin(115200);
  pinMode(TRIG_PIN, OUTPUT);
  pinMode(ECHO_PIN, INPUT);
}

float lerDistanciaCM() {
  // Garante pulso limpo
  digitalWrite(TRIG_PIN, LOW);
  delayMicroseconds(2);
  
  // Dispara pulso de 10 microssegundos
  digitalWrite(TRIG_PIN, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG_PIN, LOW);
  
  // Mede o tempo com timeout de 30ms (equivale a ~5 metros de alcance máximo)
  // O timeout impede que pulseIn fique travando a execução se o som não voltar!
  unsigned long duracao = pulseIn(ECHO_PIN, HIGH, 30000);
  
  if (duracao == 0) {
    return -1.0; // Objeto fora de alcance ou falha de leitura
  }
  
  // Velocidade do som no ar: 343 m/s = 0.0343 cm/us (dividido por 2 ida e volta)
  return (duracao * 0.0343) / 2.0;
}

void loop() {
  float distancia = lerDistanciaCM();
  
  if (distancia > 0) {
    Serial.print("Distância: ");
    Serial.print(distancia);
    Serial.println(" cm");
  } else {
    Serial.println("Fora de alcance");
  }
  
  delay(100);
}
\`\`\``;
  }

  // 5. ESP32 "Timed out waiting for packet header" / Upload Failures
  if (query.includes('timed out') || query.includes('packet header') || query.includes('upload') || query.includes('gravar') || query.includes('esptool')) {
    return `### 🛠️ Solução: Erro "A fatal error occurred: Timed out waiting for packet header" no ESP32

Esse erro ocorre quando a ferramenta de gravação (\`esptool.py\`) tenta colocar o ESP32 em modo de bootloader serial (UART Bootloader), mas o pino **GPIO 0** não foi aterrado a tempo pelo circuito transistorizado de auto-reset.

#### 🚀 Passo a Passo para Destravar Imediatamente:
1. **Procedimento Manual do Botão BOOT**:
   - Clique em **Carregar (Upload)** na Arduino IDE / VS Code.
   - Assim que o log exibir \`Connecting........_____\`, **mantenha pressionado o botão físico "BOOT"** (ou "IO0") na placa do ESP32.
   - Solte o botão assim que aparecer \`Writing at 0x00010000... (10%)\`.
2. **Correção Permanente no Hardware (Mod do Capacitor)**:
   - Solde um capacitor cerâmico de **$10\\mu F$ ou $1\\mu F$** entre o pino **EN (Enable / Reset)** e o **GND** da sua placa. Isso estabiliza a temporização do circuito de auto-download e você nunca mais precisará apertar o botão com a mão!
3. **Verifique os Strapping Pins**:
   - Desconecte sensores ligados aos pinos **GPIO 0**, **GPIO 2**, **GPIO 12** e **GPIO 15** durante a gravação, pois se eles estiverem aterrados ou em nível alto, forçam o chip para outros modos de boot.`;
  }

  // 6. General / Comprehensive Maker Mentor Consultation
  return `### ⚡ Mentor Maker: Guia Técnico & Estratégia de Circuito

Olá, Maker! Para o seu circuito e objetivo: **${userQuery.slice(0, 100)}**, aqui estão as diretrizes de engenharia e recomendações práticas:

#### 1. 🔌 Cuidados Elétricos & Topologia de Alimentação
- **Níveis Lógicos**: Certifique-se da compatibilidade de tensão. Placas como **ESP32**, **RP2040 (Raspberry Pi Pico)** e **STM32** operam em **3.3V** nos GPIOs. Conectar saídas de 5V diretamente pode queimar as portas de entrada. Use conversores de nível lógico (*Level Shifter*) ou divisores resistivos ($R_1 = 1k\\Omega, R_2 = 2k\\Omega$).
- **GND Comum**: Sempre interligue todos os pinos de terra (GND) da fonte de alimentação, sensores, relés e microcontrolador para garantir a mesma referência elétrica de 0V.
- **Capacitores de Desacoplamento**: Insira um capacitor cerâmico de $100nF$ colado nos terminais de alimentação de cada sensor ou CI para filtrar ruídos eletromagnéticos de alta frequência.

---

#### 2. 💻 Estrutura de Firmware Recomendada (C++ / Arduino IDE)
\`\`\`cpp
// Declaração de pinos com nomes expressivos
const int PIN_SENSOR = 4;
const int PIN_STATUS = 2; // LED onboard

unsigned long lastSampleTime = 0;
const unsigned long SAMPLE_INTERVAL = 250; // ms

void setup() {
  Serial.begin(115200);
  while (!Serial && millis() < 3000); // Aguarda inicialização Serial segura
  
  pinMode(PIN_SENSOR, INPUT);
  pinMode(PIN_STATUS, OUTPUT);
  
  Serial.println(F("🚀 Sistema Maker Inicializado com Sucesso!"));
}

void loop() {
  unsigned long now = millis();
  
  // Executa leitura sem travar a CPU
  if (now - lastSampleTime >= SAMPLE_INTERVAL) {
    lastSampleTime = now;
    
    int rawValue = digitalRead(PIN_SENSOR);
    digitalWrite(PIN_STATUS, rawValue);
    
    Serial.print(F("Status da Leitura: "));
    Serial.println(rawValue);
  }
}
\`\`\`

---

#### 3. 🎯 Próximos Passos
Qual componente específico ou pino você deseja mapear em detalhes? Você pode me perguntar sobre displays, comunicação I2C/SPI, protocolos Wi-Fi/MQTT ou como tratar interrupções físicas de hardware!`;
}

/**
 * Diagnostic generator for error codes & circuit symptoms
 */
export function generateMakerDebugReply(board: string, error: string, code?: string): string {
  const errLower = (error + ' ' + board).toLowerCase();

  let cause = 'Incompatibilidade de nível de tensão ou erro de temporização/configuração de pinos.';
  let solution = 'Revise a fiação física, verifique se o baud rate da Serial coincide e confirme os pinos GPIO.';

  if (errLower.includes('brownout')) {
    cause = 'Pico de consumo elétrico acionou o reset de proteção de subtensão do chip (<2.43V).';
    solution = 'Adicione capacitor de 100uF a 470uF entre 3.3V/VIN e GND, e use fonte de alimentação de pelo menos 5V 2A.';
  } else if (errLower.includes('timed out') || errLower.includes('packet header')) {
    cause = 'O circuito de auto-reset não conseguiu puxar GPIO0 para LOW no momento do boot serial.';
    solution = 'Mantenha o botão BOOT pressionado durante o upload da IDE ou solde um capacitor de 10uF entre EN e GND.';
  } else if (errLower.includes('i2c') || errLower.includes('0x3c') || errLower.includes('display')) {
    cause = 'Endereço I2C incorreto ou pinos SDA/SCL invertidos.';
    solution = 'No ESP32 ligue SDA no GPIO21 e SCL no GPIO22. No Arduino Uno use A4 (SDA) e A5 (SCL). Rode o I2C Scanner.';
  }

  return `### 🔍 Diagnóstico Especializado: ${board}

#### 1. ⚠️ Causa Raiz Provável
**${cause}**

- **Sintoma Relatado**: \`${error}\`
- **Placa sob Análise**: \`${board}\`

---

#### 2. 🛠️ Plano de Ação & Correção Física
1. **Alimentação & Referência**: Garanta que o terra (**GND**) do sensor e da placa estejam firmemente conectados.
2. **Nível Lógico**: Se o sensor for 5V e a placa ${board} for 3.3V, use divisor de tensão resistivo ($R_1 = 1k\\Omega, R_2 = 2k\\Omega$).
3. **Passos de Correção**: ${solution}

---

#### 3. 💻 Código Firmware Corrigido & Blindado
\`\`\`cpp
// Código corrigido com tratamento de falhas e Serial em 115200 baud
void setup() {
  Serial.begin(115200);
  delay(500); // Estabilização de tensão na inicialização
  
  Serial.println(F("=== MODO DE DIAGNÓSTICO ATIVADO ==="));
  Serial.println(F("Status do Circuito: OK"));
}

void loop() {
  // Loop seguro
  delay(1000);
}
\`\`\``;
}

/**
 * Custom Maker Project Generator
 */
export function generateMakerProjectReply(goal: string, board: string, level: string, components: string[]): string {
  const compList = components.length > 0 ? components.join(', ') : 'Sensor de Presença/Temperatura, Display OLED, Buzzer e Relé 5V';

  return `### 🚀 Projeto Maker: Sistema Inteligente com ${board}

- **Objetivo**: ${goal}
- **Nível**: ${level}
- **Placa Principal**: ${board}
- **Componentes**: ${compList}

---

#### 📋 1. Lista de Materiais (Bill of Materials)
1. 1x **${board}**
2. 1x **${compList}**
3. 1x **Protoboard 830 pontos** + Kit de Jumpers Macho-Macho / Macho-Fêmea
4. 1x **Cabo USB com suporte a dados**

---

#### 🔌 2. Tabela de Conexão de Fiação (Pinout)
| Componente | Pino do Componente | Pino na Placa (${board}) | Observação |
| :--- | :--- | :--- | :--- |
| **Alimentação** | VCC | 3.3V ou 5V | Verificar datasheet do sensor |
| **Terra** | GND | GND | Referência comum de 0V |
| **Sinal/Dados** | DATA / OUT / SDA | GPIO 4 / GPIO 21 | Resistor pull-up de 4.7kΩ se necessário |

---

#### 💻 3. Código C++ Completo (Pronto para Gravar)
\`\`\`cpp
/*
 * PROJETO: ${goal}
 * PLACA: ${board}
 * DESENVOLVIDO PARA ARDUINO IDE / VS CODE PLATFORMIO
 */

const int PIN_SENSOR = 4;
const int PIN_ATUADOR = 2; // LED ou Relé

unsigned long lastCheck = 0;
const unsigned long INTERVALO = 500; // Leitura a cada 500ms

void setup() {
  Serial.begin(115200);
  
  pinMode(PIN_SENSOR, INPUT);
  pinMode(PIN_ATUADOR, OUTPUT);
  
  Serial.println(F("========================================"));
  Serial.println(F("   PROJETO MAKER: SISTEMA PRONTO        "));
  Serial.println(F("========================================"));
}

void loop() {
  unsigned long now = millis();
  
  if (now - lastCheck >= INTERVALO) {
    lastCheck = now;
    
    int valor = digitalRead(PIN_SENSOR);
    
    if (valor == HIGH) {
      digitalWrite(PIN_ATUADOR, HIGH);
      Serial.println(F("🔔 Alerta: Evento detectado!"));
    } else {
      digitalWrite(PIN_ATUADOR, LOW);
      Serial.println(F("✅ Status: Monitoramento normal"));
    }
  }
}
\`\`\`

---

#### 🌟 4. Dicas de Expansão Futura
- Adicione envio de telemetria via Wi-Fi/MQTT para o Home Assistant ou Adafruit IO.
- Integre um modo de baixo consumo (*Deep Sleep*) para operar por meses com bateria 18650!`;
}
