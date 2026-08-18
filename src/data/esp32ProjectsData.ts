export interface Esp32PinoutConnection {
  pin: string;
  targetComponent: string;
  wireColor: string;
  voltage: '3.3V' | '5V' | 'GND' | 'Sinal / GPIO' | 'PWM' | 'ADC' | 'I2S / SPI';
  function: string;
  notes?: string;
}

export interface Esp32Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'Visão & Câmera' | 'Ultra-Baixo Consumo & Agro' | 'Bluetooth & Iluminação' | 'Áudio & I2S' | 'Redes Mesh & ESP-NOW';
  complexity: 'Intermediário' | 'Avançado' | 'Master';
  duration: string;
  costEstimate: string;
  keyFeatures: string[];
  esp32CapabilitiesUsed: string[]; // e.g. ['PSRAM 4MB', 'Deep Sleep 15µA', 'Bluetooth Classic / BLE', 'DMA I2S', 'FreeRTOS Core 0/1']
  overview: string;
  realWorldApplication: string;
  pinoutDiagram: {
    boardModel: string;
    diagramNotes: string[];
    connections: Esp32PinoutConnection[];
  };
  bom: Array<{
    item: string;
    quantity: number;
    approxCost: string;
    purpose: string;
  }>;
  codeSnippet: string;
  librariesNeeded: string[];
  schematicTips: string[];
  stepByStep: Array<{
    title: string;
    desc: string;
    warning?: string;
  }>;
}

export const ESP32_PROJECTS_GALLERY: Esp32Project[] = [
  {
    id: 'esp32-cam-security',
    title: 'ESP32-CAM Sistema de Segurança com Notificação no Telegram & Gravação SD',
    subtitle: 'Vigilância inteligente com sensor de presença PIR, streaming de vídeo local e envio de fotos no Telegram',
    category: 'Visão & Câmera',
    complexity: 'Avançado',
    duration: '2 a 3 horas',
    costEstimate: 'R$ 70 - R$ 115',
    keyFeatures: [
      'Disparo automático por movimento com sensor PIR',
      'Flash LED integrado de alta potência para visão noturna',
      'Envio instantâneo de foto (JPEG) para canal/bot privado no Telegram',
      'Gravação contínua ou por evento em cartão MicroSD local',
      'Web Server de streaming de vídeo MJPEG em 1080p/720p',
    ],
    esp32CapabilitiesUsed: [
      'ESP32-CAM AI-Thinker (OV2640)',
      'PSRAM Externa de 4MB para buffer de imagens',
      'Dual Core: Núcleo 0 para Wi-Fi/HTTP, Núcleo 1 para captura de imagem',
      'Slot MicroSD SPI integrado',
    ],
    overview: 'Transforme uma placa de R$ 45 em uma câmera de segurança autônoma que não depende de nuvens pagas. Ao detectar movimento, a câmera aciona o flash LED se estiver escuro, captura uma imagem de alta resolução, salva no cartão de memória e dispara um alerta imediato no Telegram com a foto do visitante.',
    realWorldApplication: 'Monitoramento de garagens, portões de entrada, sítios ou alarmes silenciosos contra invasão residencial.',
    pinoutDiagram: {
      boardModel: 'ESP32-CAM AI-Thinker (Módulo com Câmera OV2640)',
      diagramNotes: [
        '⚠️ Para programar a ESP32-CAM, conecte o pino GPIO 0 ao GND antes de ligar a energia para entrar no modo Bootloader (Flash). Desconecte após o upload!',
        '⚡ A ESP32-CAM tem picos de consumo de até 310mA durante a transmissão Wi-Fi. Alimente com fonte 5V de pelo menos 1A no pino 5V.',
        '📌 O Flash LED onboard usa o GPIO 4. Evite usar esse pino para outros propósitos quando o cartão SD estiver ativo.',
      ],
      connections: [
        { pin: 'Pino 5V', targetComponent: 'Fonte Externa 5V (Mínimo 1A)', wireColor: 'Vermelho', voltage: '5V', function: 'Alimentação Principal do Módulo' },
        { pin: 'Pino GND', targetComponent: 'GND da Fonte e do Sensor PIR', wireColor: 'Preto', voltage: 'GND', function: 'Terra Comum (Referência 0V)' },
        { pin: 'GPIO 13 (ou GPIO 12)', targetComponent: 'Sensor PIR (Pino OUT)', wireColor: 'Amarelo', voltage: 'Sinal / GPIO', function: 'Detecção de Presença (Interrupção Externa)' },
        { pin: 'GPIO 4', targetComponent: 'LED Flash Onboard', wireColor: 'Branco', voltage: 'PWM', function: 'Iluminação Noturna de Alto Brilho' },
        { pin: 'U0R (GPIO 3)', targetComponent: 'Adaptador USB-Serial FTDI (Pino TX)', wireColor: 'Azul', voltage: 'Sinal / GPIO', function: 'Comunicação Serial RX (Gravação de Firmware)' },
        { pin: 'U0T (GPIO 1)', targetComponent: 'Adaptador USB-Serial FTDI (Pino RX)', wireColor: 'Verde', voltage: 'Sinal / GPIO', function: 'Comunicação Serial TX (Gravação & Debug)' },
        { pin: 'GPIO 0', targetComponent: 'Chave / Jumper para GND', wireColor: 'Laranja', voltage: 'GND', function: 'Habilita Modo de Gravação (Bootloader)' },
      ],
    },
    bom: [
      { item: 'Módulo ESP32-CAM AI-Thinker com Câmera OV2640', quantity: 1, approxCost: 'R$ 48,00', purpose: 'Câmera, processamento de imagem e Wi-Fi' },
      { item: 'Sensor de Presença Infravermelho PIR HC-SR501 ou AM312', quantity: 1, approxCost: 'R$ 12,00', purpose: 'Gatilho de movimento sem atraso' },
      { item: 'Adaptador USB-Serial FT232RL ou CP2102', quantity: 1, approxCost: 'R$ 18,00', purpose: 'Gravação do firmware via USB' },
      { item: 'Cartão MicroSD 8GB ou 16GB (Classe 10)', quantity: 1, approxCost: 'R$ 22,00', purpose: 'Armazenamento de imagens e logs locais' },
      { item: 'Fonte 5V 2A micro-USB ou regulador step-down', quantity: 1, approxCost: 'R$ 15,00', purpose: 'Alimentação estável livre de ruídos' },
    ],
    librariesNeeded: [
      'esp_camera.h (Nativa do ESP32 Board Package)',
      'WiFiClientSecure.h (Nativa para SSL Telegram)',
      'UniversalTelegramBot by Brian Lough',
      'ArduinoJson by Benoit Blanchon',
    ],
    schematicTips: [
      'Alimente a placa pelo pino 5V e NÃO pelo pino 3.3V durante a transmissão Wi-Fi da câmera para evitar reinicializações por brownout.',
      'Se o sensor PIR disparar falsos positivos, utilize o modelo compacto AM312 (mini PIR) que consome apenas 15µA e não sofre interferência do sinal Wi-Fi.',
      'Sempre inicialize a câmera com configuração de JPEG e resolução FRAMESIZE_VGA (640x480) ou FRAMESIZE_SVGA (800x600) para manter o envio rápido no Telegram.',
    ],
    stepByStep: [
      {
        title: '1. Criação do Bot no Telegram',
        desc: 'Abra o Telegram, procure pelo bot oficial @BotFather, envie o comando /newbot e siga as instruções para obter o seu TELEGRAM_BOT_TOKEN. Depois procure por @userinfobot para descobrir seu CHAT_ID numérico pessoal.',
      },
      {
        title: '2. Gravação do Firmware na ESP32-CAM',
        desc: 'Conecte o adaptador FTDI (configurado para 5V ou 3.3V lógico): FTDI TX no ESP32 RX (U0R), FTDI RX no ESP32 TX (U0T), 5V no 5V e GND no GND. Faça uma ponte física entre GPIO 0 e GND e aperte o botão RST da câmera.',
        warning: 'Lembre-se de remover a ponte GPIO 0 - GND após o término do upload para que o código execute normalmente!',
      },
      {
        title: '3. Ajuste de Foco da Lente',
        desc: 'A lente da câmera OV2640 vem com rosca e cola de fábrica. Gire suavemente no sentido horário/anti-horário para obter nitidez perfeita na distância desejada do seu ambiente.',
      },
    ],
    codeSnippet: `/*
 * ESP32-CAM: Sistema de Alarme com Envio de Foto para o Telegram
 * Plataforma Mundo Maker - Galeria Especializada ESP32
 */

#include <WiFi.h>
#include <WiFiClientSecure.h>
#include "esp_camera.h"
#include <UniversalTelegramBot.h>
#include <ArduinoJson.h>

// Credenciais Wi-Fi e Telegram
const char* ssid = "MINHA_REDE_WIFI";
const char* password = "MINHA_SENHA_WIFI";
#define BOT_TOKEN "123456789:ABCdefGhIJKlmNoPQRsTUVwxyZ"
#define CHAT_ID "987654321"

// Pinos de Conexão
#define PIR_PIN 13       // Sensor de Movimento PIR
#define FLASH_LED_PIN 4  // LED Flash da Câmera

// Definições de pinos da ESP32-CAM (Modelo AI-THINKER)
#define PWDN_GPIO_NUM     32
#define RESET_GPIO_NUM    -1
#define XCLK_GPIO_NUM      0
#define SIOD_GPIO_NUM     26
#define SIOC_GPIO_NUM     27
#define Y9_GPIO_NUM       35
#define Y8_GPIO_NUM       34
#define Y7_GPIO_NUM       39
#define Y6_GPIO_NUM       36
#define Y5_GPIO_NUM       21
#define Y4_GPIO_NUM       19
#define Y3_GPIO_NUM       18
#define Y2_GPIO_NUM        5
#define VSYNC_GPIO_NUM    25
#define HREF_GPIO_NUM     23
#define PCLK_GPIO_NUM     22

WiFiClientSecure secured_client;
UniversalTelegramBot bot(BOT_TOKEN, secured_client);

bool movimentoDetectado = false;
unsigned long ultimoAlarme = 0;
const unsigned long COOLDOWN_ALARME = 15000; // 15 segundos entre alarmes

void IRAM_ATTR detectouMovimento() {
  movimentoDetectado = true;
}

bool inicializarCamera() {
  camera_config_t config;
  config.ledc_channel = LEDC_CHANNEL_0;
  config.ledc_timer = LEDC_TIMER_0;
  config.pin_d0 = Y2_GPIO_NUM;
  config.pin_d1 = Y3_GPIO_NUM;
  config.pin_d2 = Y4_GPIO_NUM;
  config.pin_d3 = Y5_GPIO_NUM;
  config.pin_d4 = Y6_GPIO_NUM;
  config.pin_d5 = Y7_GPIO_NUM;
  config.pin_d6 = Y8_GPIO_NUM;
  config.pin_d7 = Y9_GPIO_NUM;
  config.pin_xclk = XCLK_GPIO_NUM;
  config.pin_pclk = PCLK_GPIO_NUM;
  config.pin_vsync = VSYNC_GPIO_NUM;
  config.pin_href = HREF_GPIO_NUM;
  config.pin_sccb_sda = SIOD_GPIO_NUM;
  config.pin_sccb_scl = SIOC_GPIO_NUM;
  config.pin_pwdn = PWDN_GPIO_NUM;
  config.pin_reset = RESET_GPIO_NUM;
  config.xclk_freq_hz = 20000000;
  config.pixel_format = PIXFORMAT_JPEG;

  if (psramFound()) {
    config.frame_size = FRAMESIZE_VGA; // 640x480
    config.jpeg_quality = 10;
    config.fb_count = 2;
  } else {
    config.frame_size = FRAMESIZE_SVGA;
    config.jpeg_quality = 12;
    config.fb_count = 1;
  }

  esp_err_t err = esp_camera_init(&config);
  return (err == ESP_OK);
}

void enviarFotoTelegram() {
  digitalWrite(FLASH_LED_PIN, HIGH); // Liga flash para iluminação
  delay(150);

  camera_fb_t * fb = esp_camera_fb_get();
  digitalWrite(FLASH_LED_PIN, LOW); // Desliga flash

  if (!fb) {
    Serial.println("Falha ao capturar imagem da camera!");
    return;
  }

  Serial.println("Enviando foto para o Telegram...");
  bot.sendPhotoByBinary(CHAT_ID, "image/jpeg", fb->len,
    [fb](uint8_t *buffer, size_t maxLen, size_t index) -> size_t {
      size_t len = fb->len - index;
      if (len > maxLen) len = maxLen;
      memcpy(buffer, fb->buf + index, len);
      return len;
    },
    fb->len,
    "🚨 ALERTA: Movimento Detectado na Câmera de Segurança!"
  );

  esp_camera_fb_return(fb); // Libera o buffer da memória
  Serial.println("Foto enviada com sucesso!");
}

void setup() {
  Serial.begin(115200);
  pinMode(PIR_PIN, INPUT_PULLDOWN);
  pinMode(FLASH_LED_PIN, OUTPUT);
  digitalWrite(FLASH_LED_PIN, LOW);

  if (!inicializarCamera()) {
    Serial.println("Erro critico: Câmera não detectada!");
    while (true) delay(1000);
  }

  WiFi.mode(WIFI_STA);
  WiFi.begin(ssid, password);
  secured_client.setCACert(TELEGRAM_CERTIFICATE_ROOT); // Validação SSL Telegram

  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("\\nWi-Fi Conectado! IP: " + WiFi.localIP().toString());

  // Interrupção no pino do PIR
  attachInterrupt(digitalPinToInterrupt(PIR_PIN), detectouMovimento, RISING);
  bot.sendMessage(CHAT_ID, "✅ Sistema de Segurança ESP32-CAM Ativado e Monitorando!", "");
}

void loop() {
  if (movimentoDetectado && (millis() - ultimoAlarme > COOLDOWN_ALARME)) {
    movimentoDetectado = false;
    ultimoAlarme = millis();
    enviarFotoTelegram();
  }
}`,
  },

  {
    id: 'esp32-soil-moisture-logger',
    title: 'Datalogger de Solo Ultra-Econômico com Deep Sleep & Bateria Solar',
    subtitle: 'Nó IoT agrícola autônomo com sensor capacitivo anti-corrosão, chaveamento MOSFET e telemetria nuvem',
    category: 'Ultra-Baixo Consumo & Agro',
    complexity: 'Intermediário',
    duration: '1 hora e 30 minutos',
    costEstimate: 'R$ 65 - R$ 95',
    keyFeatures: [
      'Consumo em modo repouso de apenas ~15µA (meses com 1 bateria 18650)',
      'Sensor de Umidade Capacitivo v1.2 resistente à eletrólise e oxidação',
      'Chaveamento de energia do sensor via GPIO/MOSFET (elimina consumo parasita)',
      'Salva histórico de leituras na memória RTC SRAM sem gastar ciclos de Flash',
      'Envio em lote para ThingSpeak, Adafruit IO ou Broker MQTT',
    ],
    esp32CapabilitiesUsed: [
      'Modo Deep Sleep com despertar por RTC Timer',
      'Memória SRAM RTC (`RTC_DATA_ATTR`) que sobrevive ao sono profundo',
      'Conversor Analógico-Digital ADC1 (GPIO34) seguro com Wi-Fi ativo',
      'Gerenciamento de energia avançado com periféricos desligados em repouso',
    ],
    overview: 'A maioria dos nós de telemetria de solo falha por dois motivos: o sensor resistivo corrói em 2 semanas ou a bateria acaba em 3 dias. Este projeto resolve ambos usando um sensor capacitivo e desligando a energia do sensor e os dois núcleos do ESP32 por 59 minutos a cada hora.',
    realWorldApplication: 'Agricultura de precisão, estufas inteligentes, monitoramento de vasos automáticos e jardins verticais sustentáveis.',
    pinoutDiagram: {
      boardModel: 'ESP32 DevKit V1 / NodeMCU-32S (Alimentado por Bateria LiPo 3.7V)',
      diagramNotes: [
        '⚠️ Use SEMPRE pinos do barramento ADC1 (GPIO 32 a 39). Os pinos do ADC2 são desativados pelo driver Wi-Fi!',
        '⚡ Para alimentar sensores apenas no momento da leitura, conecte o VCC do sensor ao GPIO 25. O pino fornece até 20mA, suficiente para alimentar o sensor.',
        '🌱 Sensores capacitivos operam perfeitamente em 3.3V sem risco de saturação.',
      ],
      connections: [
        { pin: 'GPIO 34 (ADC1_CH6)', targetComponent: 'Sensor de Solo Capacitivo (Pino AOUT)', wireColor: 'Amarelo', voltage: 'ADC', function: 'Leitura Analógica de Umidade (0 a 4095)' },
        { pin: 'GPIO 25', targetComponent: 'Sensor de Solo Capacitivo (Pino VCC)', wireColor: 'Vermelho', voltage: 'Sinal / GPIO', function: 'Alimentação Chaveada (Liga 100ms antes da leitura)' },
        { pin: 'GND', targetComponent: 'Sensor de Solo Capacitivo (Pino GND)', wireColor: 'Preto', voltage: 'GND', function: 'Terra Comum' },
        { pin: 'Pino 3V3 / VIN', targetComponent: 'Módulo de Carga TP4056 + Bateria 18650', wireColor: 'Vermelho', voltage: '3.3V', function: 'Alimentação da Bateria com Regulador LDO' },
        { pin: 'GND', targetComponent: 'Terminal Negativo da Bateria 18650', wireColor: 'Preto', voltage: 'GND', function: 'Referência Negativa da Bateria' },
      ],
    },
    bom: [
      { item: 'Placa ESP32 WROOM-32 ou ESP32-C3', quantity: 1, approxCost: 'R$ 38,00', purpose: 'Processador de baixíssimo consumo' },
      { item: 'Sensor Capacitivo de Umidade do Solo v1.2 (Resistente à corrosão)', quantity: 1, approxCost: 'R$ 14,00', purpose: 'Mede a constante dielétrica do solo' },
      { item: 'Bateria Recarregável Li-Ion 18650 2600mAh 3.7V', quantity: 1, approxCost: 'R$ 25,00', purpose: 'Fonte de energia de longa duração' },
      { item: 'Módulo Carregador TP4056 com proteção de bateria + Mini Painel Solar 5V 1W', quantity: 1, approxCost: 'R$ 16,00', purpose: 'Recarga solar sustentável' },
    ],
    librariesNeeded: [
      'WiFi.h (Nativa do ESP32)',
      'HTTPClient.h (Nativa)',
      'esp_sleep.h (Nativa para controle de Deep Sleep)',
    ],
    schematicTips: [
      'Calibre o sensor seco ao ar livre (valor analógico ~3200) e totalmente submerso em um copo d’água (valor analógico ~1400) para criar a escala linear de 0 a 100%.',
      'Adicione um capacitor cerâmico de 100nF entre o pino AOUT do sensor e o GND para filtrar ruídos induzidos por cabos longos de conexão.',
    ],
    stepByStep: [
      {
        title: '1. Calibração do Sensor de Solo',
        desc: 'Carregue um código simples de leitura de `analogRead(34)` e anote o valor do sensor suspenso no ar (solo seco) e inserido em terra úmida. Substitua essas constantes na fórmula de interpolação `map()`.',
      },
      {
        title: '2. Configuração do Chaveamento de Potência',
        desc: 'Conecte o pino VCC do sensor ao GPIO 25 do ESP32. O firmware só aciona este pino em HIGH durante 100 milissegundos a cada hora de medição.',
      },
      {
        title: '3. Envio dos Dados para a Nuvem',
        desc: 'Crie uma conta gratuita no ThingSpeak ou Adafruit IO, gere a Chave de API de Escrita (Write API Key) e configure o envio via requisição HTTP GET segura.',
      },
    ],
    codeSnippet: `/*
 * Datalogger de Solo com ESP32 Deep Sleep de Baixíssimo Consumo
 * Consumo em repouso: ~15 uA | Autonomia: 6 a 12 meses
 * Plataforma Mundo Maker - Galeria Especializada ESP32
 */

#include <WiFi.h>
#include <HTTPClient.h>
#include "esp_sleep.h"

#define uS_TO_S_FACTOR 1000000ULL  // Conversão microssegundos para segundos
#define TIME_TO_SLEEP  3600        // Tempo em Deep Sleep: 3600s (1 Hora)

const char* ssid = "MINHA_REDE_WIFI";
const char* password = "MINHA_SENHA_WIFI";
const char* apiKey = "SUA_API_KEY_THINGSPEAK";
const char* server = "http://api.thingspeak.com/update";

const int PINO_ADC_SOLO = 34;      // GPIO34 (ADC1 Seguro)
const int PINO_ALIMENTACAO = 25;   // GPIO25 para chavear energia do sensor

// Variáveis na memória RTC SRAM (preservadas entre ciclos de Deep Sleep)
RTC_DATA_ATTR int contadorLeituras = 0;
RTC_DATA_ATTR float ultimaUmidadeRegistrada = 0.0;

void setup() {
  Serial.begin(115200);
  contadorLeituras++;
  Serial.printf("\\n=== Acordando! Ciclo #%d ===\\n", contadorLeituras);

  // 1. Liga a alimentação do sensor de solo
  pinMode(PINO_ALIMENTACAO, OUTPUT);
  digitalWrite(PINO_ALIMENTACAO, HIGH);
  delay(120); // Aguarda estabilização da capacitância

  // 2. Coleta 5 amostras e faz a média para eliminar ruídos
  long somaLeituras = 0;
  for (int i = 0; i < 5; i++) {
    somaLeituras += analogRead(PINO_ADC_SOLO);
    delay(10);
  }
  int valorAnalogicoMedio = somaLeituras / 5;

  // 3. Desliga a alimentação do sensor IMEDIATAMENTE
  digitalWrite(PINO_ALIMENTACAO, LOW);

  // 4. Mapeia para porcentagem (3200 = Seco, 1400 = Encharcado)
  float umidade = map(valorAnalogicoMedio, 3200, 1400, 0, 100);
  umidade = constrain(umidade, 0.0, 100.0);
  ultimaUmidadeRegistrada = umidade;

  Serial.printf("Leitura ADC: %d | Umidade do Solo: %.1f%%\\n", valorAnalogicoMedio, umidade);

  // 5. Conecta ao Wi-Fi rapidamente
  WiFi.mode(WIFI_STA);
  WiFi.begin(ssid, password);

  int tentativas = 0;
  while (WiFi.status() != WL_CONNECTED && tentativas < 25) {
    delay(200);
    tentativas++;
  }

  // 6. Transmite os dados para o ThingSpeak
  if (WiFi.status() == WL_CONNECTED) {
    HTTPClient http;
    String url = String(server) + "?api_key=" + apiKey + "&field1=" + String(umidade, 1) + "&field2=" + String(contadorLeituras);
    http.begin(url);
    int httpCode = http.GET();
    Serial.printf("Envio Concluido! Codigo HTTP: %d\\n", httpCode);
    http.end();
  } else {
    Serial.println("Tempo limite de conexao Wi-Fi esgotado!");
  }

  // 7. Configura o timer e entra em Deep Sleep
  esp_sleep_enable_timer_wakeup(TIME_TO_SLEEP * uS_TO_S_FACTOR);
  Serial.printf("Entrando em Deep Sleep por %d segundos... Boa noite!\\n", TIME_TO_SLEEP);
  Serial.flush();

  esp_deep_sleep_start();
}

void loop() {
  // O loop nunca executa no modo Deep Sleep
}`,
  },

  {
    id: 'esp32-bluetooth-mood-lamp',
    title: 'Luminária Interativa RGB Mood Lamp com Bluetooth BLE & Fita NeoPixel',
    subtitle: 'Controle de iluminação atmosférica via smartphone, efeitos dinâmicos de onda, arco-íris e timer de relaxamento',
    category: 'Bluetooth & Iluminação',
    complexity: 'Intermediário',
    duration: '1 hora e 15 minutos',
    costEstimate: 'R$ 55 - R$ 85',
    keyFeatures: [
      'Controle de cor RGB em tempo real por Bluetooth Serial ou BLE no celular',
      'Efeitos de iluminação suaves: Fogo de lareira, Respiração zen, Aurora boreal e Arco-íris',
      'Anel de 12 a 24 LEDs endereçáveis WS2812B com controle individual de pixel',
      'Memória persistente EEPROM/NVS que lembra a última cor ao ligar na tomada',
      'Compatível com qualquer aplicativo terminal Bluetooth gratuito (Android e iOS)',
    ],
    esp32CapabilitiesUsed: [
      'Bluetooth Classic (SPP) / Bluetooth Low Energy (BLE)',
      'Temporizadores RMT de alta precisão para controle de temporização de 800kHz dos LEDs WS2812B',
      'Memória Não-Volátil (Preferences / NVS) para salvar configurações de iluminação',
    ],
    overview: 'Crie uma luminária de ambiente moderna para sua mesa ou quarto. Utilizando a pilha Bluetooth nativa do ESP32, você seleciona cores e intensidades diretamente na tela do celular sem precisar de Wi-Fi ou roteador, com animações fluidas a 60 FPS.',
    realWorldApplication: 'Luminárias de cabeceira decorativas, luzes de estúdio para streamers, iluminação de aquários e cromoterapia.',
    pinoutDiagram: {
      boardModel: 'ESP32 NodeMCU-32S / ESP32-WROOM (Alimentado por USB 5V)',
      diagramNotes: [
        '⚡ Fitas de LED WS2812B consomem até 60mA por LED em branco puro 100%. Para mais de 16 LEDs, utilize uma fonte 5V 2A dedicada!',
        '📌 Adicione um resistor de 330Ω a 470Ω entre o pino GPIO 18 do ESP32 e a linha DIN do NeoPixel para proteger contra transientes.',
        '🔋 O GND do ESP32 e o GND da fonte dos LEDs DEVEM estar conectados juntos.',
      ],
      connections: [
        { pin: 'GPIO 18', targetComponent: 'Anel WS2812B (Pino DIN - Entrada de Dados)', wireColor: 'Verde', voltage: 'PWM', function: 'Linha de Dados RMT Serial 800kHz', notes: 'Coloque resistor 330Ω em série' },
        { pin: 'Pino 5V / VIN', targetComponent: 'Anel WS2812B (Pino 5V / VDD)', wireColor: 'Vermelho', voltage: '5V', function: 'Alimentação dos LEDs' },
        { pin: 'GND', targetComponent: 'Anel WS2812B (Pino GND)', wireColor: 'Preto', voltage: 'GND', function: 'Terra Comum' },
        { pin: 'GPIO 4 (Opcional)', targetComponent: 'Botão Físico Capacitivo / Touch Onboard', wireColor: 'Azul', voltage: 'Sinal / GPIO', function: 'Troca de Efeito por Toque Físico' },
      ],
    },
    bom: [
      { item: 'Placa ESP32 WROOM-32', quantity: 1, approxCost: 'R$ 38,00', purpose: 'Cérebro com Bluetooth integrado' },
      { item: 'Anel de LED NeoPixel WS2812B 16 ou 24 LEDs (5050 RGB)', quantity: 1, approxCost: 'R$ 22,00', purpose: 'Iluminação colorida endereçável' },
      { item: 'Resistor 330Ω a 470Ω 1/4W + Capacitor 1000µF 6.3V', quantity: 1, approxCost: 'R$ 2,00', purpose: 'Proteção contra picos de corrente nos LEDs' },
      { item: 'Cúpula difusora acrílica ou impressa em 3D (Filamento Translúcido)', quantity: 1, approxCost: 'R$ 15,00', purpose: 'Difusão suave da luz' },
    ],
    librariesNeeded: [
      'FastLED by Daniel Garcia ou Adafruit_NeoPixel',
      'BluetoothSerial.h (Nativa do ESP32)',
      'Preferences.h (Nativa para salvar estado)',
    ],
    schematicTips: [
      'O ESP32 trabalha com lógica de 3.3V. Embora a maioria dos anéis WS2812B aceite 3.3V no pino de dados, se os LEDs piscarem de forma instável, adicione um conversor de nível lógico 3.3V para 5V na linha de dados.',
      'Sempre inclua um capacitor eletrolítico de 1000µF entre o 5V e o GND na entrada da fita para amortecer picos quando os LEDs acenderem repentinamente.',
    ],
    stepByStep: [
      {
        title: '1. Instalação da Biblioteca FastLED',
        desc: 'Na Arduino IDE, vá em Sketch > Incluir Biblioteca > Gerenciar Bibliotecas e instale a biblioteca "FastLED" de Daniel Garcia.',
      },
      {
        title: '2. Montagem e Conexão dos LEDs',
        desc: 'Solde os 3 fios (5V, DIN, GND) no anel de LEDs. Conecte o resistor de 330Ω no pino GPIO 18 antes de ligar ao DIN.',
      },
      {
        title: '3. Pareamento com o Smartphone',
        desc: 'Abra as configurações de Bluetooth do seu celular, procure pelo dispositivo "ESP32-MoodLamp" e pareie. Baixe o app "Serial Bluetooth Terminal" na Play Store ou App Store e envie comandos como "RGB:255,100,0" ou "MODE:RAINBOW".',
      },
    ],
    codeSnippet: `/*
 * Luminária Inteligente RGB com ESP32 + Bluetooth Serial + FastLED
 * Plataforma Mundo Maker - Galeria Especializada ESP32
 */

#include <FastLED.h>
#include "BluetoothSerial.h"
#include <Preferences.h>

#define LED_PIN     18
#define NUM_LEDS    16
#define BRIGHTNESS  180
#define LED_TYPE    WS2812B
#define COLOR_ORDER GRB

CRGB leds[NUM_LEDS];
BluetoothSerial SerialBT;
Preferences preferences;

// Modos de Operação
enum LampMode { SOLID_COLOR, RAINBOW, FIRE_EFFECT, BREATHING };
LampMode currentMode = RAINBOW;
CRGB solidColor = CRGB(255, 120, 30); // Laranja acolhedor inicial
uint8_t gHue = 0; // Matiz para animação do arco-íris

void setup() {
  Serial.begin(115200);
  
  // Inicialização dos LEDs
  FastLED.addLeds<LED_TYPE, LED_PIN, COLOR_ORDER>(leds, NUM_LEDS).setCorrection(TypicalLEDStrip);
  FastLED.setBrightness(BRIGHTNESS);

  // Inicialização do Bluetooth Serial
  SerialBT.begin("ESP32-MoodLamp");
  Serial.println("Bluetooth Iniciado! Conecte-se a: ESP32-MoodLamp");

  // Animação de inicialização
  fill_solid(leds, NUM_LEDS, CRGB::Blue);
  FastLED.show();
  delay(500);
  fill_solid(leds, NUM_LEDS, CRGB::Black);
  FastLED.show();
}

void processarComandoBluetooth(String cmd) {
  cmd.trim();
  cmd.toUpperCase();
  Serial.println("Comando BT Recebido: " + cmd);

  if (cmd.startsWith("RGB:")) {
    // Formato: "RGB:255,100,50"
    int rIndex = cmd.indexOf(':') + 1;
    int gIndex = cmd.indexOf(',', rIndex) + 1;
    int bIndex = cmd.indexOf(',', gIndex) + 1;

    int r = cmd.substring(rIndex, gIndex - 1).toInt();
    int g = cmd.substring(gIndex, bIndex - 1).toInt();
    int b = cmd.substring(bIndex).toInt();

    solidColor = CRGB(r, g, b);
    currentMode = SOLID_COLOR;
    SerialBT.printf("Cor alterada para R:%d G:%d B:%d\\n", r, g, b);
  } 
  else if (cmd == "RAINBOW") {
    currentMode = RAINBOW;
    SerialBT.println("Modo Arco-Iris Ativado!");
  } 
  else if (cmd == "FIRE") {
    currentMode = FIRE_EFFECT;
    SerialBT.println("Modo Fogo de Lareira Ativado!");
  } 
  else if (cmd == "BREATH") {
    currentMode = BREATHING;
    SerialBT.println("Modo Respiracao Zen Ativado!");
  } 
  else if (cmd.startsWith("BRIGHT:")) {
    int b = cmd.substring(7).toInt();
    b = constrain(b, 5, 255);
    FastLED.setBrightness(b);
    SerialBT.printf("Brilho ajustado para %d\\n", b);
  }
}

void loop() {
  // Leitura de comandos via Bluetooth
  if (SerialBT.available()) {
    String comando = SerialBT.readStringUntil('\\n');
    processarComandoBluetooth(comando);
  }

  // Execução do efeito visual ativo
  switch (currentMode) {
    case SOLID_COLOR:
      fill_solid(leds, NUM_LEDS, solidColor);
      break;

    case RAINBOW:
      fill_rainbow(leds, NUM_LEDS, gHue, 7);
      EVERY_N_MILLISECONDS(20) { gHue++; }
      break;

    case FIRE_EFFECT: {
      // Simulação estocástica de chama de vela
      for (int i = 0; i < NUM_LEDS; i++) {
        int flicker = random(0, 55);
        leds[i] = CRGB(255 - flicker, 90 - (flicker / 2), 0);
      }
      delay(random(30, 80));
      break;
    }

    case BREATHING: {
      // Efeito pulsante senoidal
      float val = (exp(sin(millis() / 2000.0 * PI)) - 0.36787944) * 108.0;
      FastLED.setBrightness((uint8_t)val);
      fill_solid(leds, NUM_LEDS, solidColor);
      break;
    }
  }

  FastLED.show();
  delay(15);
}`,
  },

  {
    id: 'esp32-audio-walkietalkie',
    title: 'Walkie-Talkie Digital P2P sem Internet com ESP-NOW & Áudio I2S',
    subtitle: 'Comunicação por voz em tempo real de longo alcance (200m) entre dois nós ESP32 sem roteador ou servidor',
    category: 'Redes Mesh & ESP-NOW',
    complexity: 'Master',
    duration: '3 a 4 horas',
    costEstimate: 'R$ 80 - R$ 130',
    keyFeatures: [
      'Protocolo proprietário ESP-NOW de baixíssima latência (<5ms)',
      'Microfone digital I2S INMP441 com cancelamento de ruído acústico',
      'Amplificador de áudio digital I2S MAX98357A de 3W classe D',
      'Botão físico PTT (Push-To-Talk) para transmissão instantânea',
      'Alcance de até 200 metros em campo aberto sem qualquer rede Wi-Fi',
    ],
    esp32CapabilitiesUsed: [
      'Protocolo ESP-NOW com pacotes brutos de 250 bytes',
      'Controlador DMA I2S (Direct Memory Access) para streaming de áudio contínuo sem travar a CPU',
      'Arquitetura Dual Core FreeRTOS (Core 0 para rádio, Core 1 para processamento de áudio)',
    ],
    overview: 'Construa um rádio comunicador digital portátil. Ao pressionar o botão, o microfone I2S digitaliza sua voz a 16kHz em 16-bits, empacota os dados e transmite sem fio diretamente para o segundo ESP32 via ESP-NOW, que reproduz o som instantaneamente no alto-falante.',
    realWorldApplication: 'Intercomunicadores de oficina, comunicação off-grid para trilhas, monitores de bebê sem depender da internet.',
    pinoutDiagram: {
      boardModel: 'ESP32 NodeMCU-32S (Par de Dispositivos)',
      diagramNotes: [
        '⚠️ O microfone INMP441 opera estritamente em 3.3V! Conecte o pino L/R ao GND para canal esquerdo.',
        '🔊 O amplificador MAX98357A pode ser alimentado em 5V para atingir potência máxima de 3W no alto-falante.',
        '📻 Ambos os ESP32 devem estar configurados no mesmo canal Wi-Fi (ex: Canal 1).',
      ],
      connections: [
        { pin: 'GPIO 32 (I2S SCK)', targetComponent: 'INMP441 & MAX98357A (Pino BCLK)', wireColor: 'Amarelo', voltage: 'I2S / SPI', function: 'Bit Clock I2S Compartilhado' },
        { pin: 'GPIO 25 (I2S WS)', targetComponent: 'INMP441 & MAX98357A (Pino LRCLK / WS)', wireColor: 'Azul', voltage: 'I2S / SPI', function: 'Word Select / Frame Clock I2S' },
        { pin: 'GPIO 33 (I2S SD IN)', targetComponent: 'Microfone INMP441 (Pino SD)', wireColor: 'Verde', voltage: 'I2S / SPI', function: 'Entrada Digital de Áudio do Microfone' },
        { pin: 'GPIO 26 (I2S SD OUT)', targetComponent: 'Amplificador MAX98357A (Pino DIN)', wireColor: 'Laranja', voltage: 'I2S / SPI', function: 'Saída Digital de Áudio para o Alto-falante' },
        { pin: 'GPIO 14 (Pull-Up)', targetComponent: 'Botão Push-To-Talk (PTT)', wireColor: 'Branco', voltage: 'Sinal / GPIO', function: 'Gatilho de Transmissão de Voz' },
      ],
    },
    bom: [
      { item: 'Placa ESP32 WROOM-32 (Necessário 2 unidades)', quantity: 2, approxCost: 'R$ 76,00', purpose: 'Transmissor e Receptor P2P' },
      { item: 'Módulo Microfone Digital I2S INMP441', quantity: 2, approxCost: 'R$ 24,00', purpose: 'Captação digital de alta fidelidade' },
      { item: 'Módulo Amplificador DAC I2S MAX98357A 3W', quantity: 2, approxCost: 'R$ 22,00', purpose: 'Decodificação e amplificação de áudio' },
      { item: 'Mini Alto-Falante 4Ω ou 8Ω 3W (40mm)', quantity: 2, approxCost: 'R$ 14,00', purpose: 'Reprodução sonora' },
      { item: 'Botão Push-Button tipo chave táctil ou arcade', quantity: 2, approxCost: 'R$ 4,00', purpose: 'Acionamento PTT' },
    ],
    librariesNeeded: [
      'esp_now.h (Nativa do ESP32)',
      'WiFi.h (Nativa)',
      'driver/i2s.h (Driver de Hardware ESP-IDF)',
    ],
    schematicTips: [
      'Mantenha as trilhas I2S o mais curtas possível para evitar ruídos de alta frequência nas linhas de clock.',
      'O pino GAIN do MAX98357A pode ser conectado ao GND para ganho de 9dB ou ao 3.3V para 12dB se a voz estiver baixa.',
    ],
    stepByStep: [
      {
        title: '1. Obtenha o Endereço MAC de cada ESP32',
        desc: 'Execute `WiFi.macAddress()` em cada placa para descobrir seu endereço MAC físico de 6 bytes (ex: {0x24, 0x6F, 0x28, 0xAA, 0xBB, 0xCC}).',
      },
      {
        title: '2. Configuração do Driver DMA I2S',
        desc: 'O driver I2S é configurado para amostragem de 16000Hz (16-bit mono) com buffers circulares DMA de 256 amostras.',
      },
      {
        title: '3. Teste em Campo Aberto',
        desc: 'Segure o botão PTT em um dos módulos e fale a 5 cm do microfone. O áudio será reproduzido com clareza cristalina no segundo módulo sem nenhum atraso perceptível.',
      },
    ],
    codeSnippet: `/*
 * Walkie-Talkie Digital P2P com ESP-NOW + Microfone e Amplificador I2S
 * Plataforma Mundo Maker - Galeria Especializada ESP32
 */

#include <WiFi.h>
#include <esp_now.h>
#include "driver/i2s.h"

#define PTT_PIN 14 // Botão Push-to-Talk

// Pinos I2S Microfone (Entrada) & Amplificador (Saída)
#define I2S_SCK_PIN  32
#define I2S_WS_PIN   25
#define I2S_SD_IN    33
#define I2S_SD_OUT   26

#define SAMPLE_RATE 16000
#define BUFFER_SIZE 240

// Endereço MAC do ESP32 parceiro (Altere para o MAC do seu segundo ESP32!)
uint8_t peerMAC[] = {0xFF, 0xFF, 0xFF, 0xFF, 0xFF, 0xFF}; // Broadcast ou Unicast

struct AudioPacket {
  uint8_t data[BUFFER_SIZE];
};

AudioPacket txPacket;
AudioPacket rxPacket;

void setupI2S() {
  i2s_config_t i2s_config = {
    .mode = (i2s_mode_t)(I2S_MODE_MASTER | I2S_MODE_RX | I2S_MODE_TX),
    .sample_rate = SAMPLE_RATE,
    .bits_per_sample = I2S_BITS_PER_SAMPLE_16BIT,
    .channel_format = I2S_CHANNEL_FMT_ONLY_LEFT,
    .communication_format = I2S_COMM_FORMAT_STAND_I2S,
    .intr_alloc_flags = ESP_INTR_FLAG_LEVEL1,
    .dma_buf_count = 4,
    .dma_buf_len = BUFFER_SIZE,
    .use_apll = false
  };

  i2s_pin_config_t pin_config = {
    .bck_io_num = I2S_SCK_PIN,
    .ws_io_num = I2S_WS_PIN,
    .data_out_num = I2S_SD_OUT,
    .data_in_num = I2S_SD_IN
  };

  i2s_driver_install(I2S_NUM_0, &i2s_config, 0, NULL);
  i2s_set_pin(I2S_NUM_0, &pin_config);
}

void onDataRecv(const uint8_t * mac, const uint8_t *incomingData, int len) {
  size_t bytesWritten;
  // Escreve os bytes de áudio diretamente no buffer DMA do amplificador I2S
  i2s_write(I2S_NUM_0, incomingData, len, &bytesWritten, portMAX_DELAY);
}

void setup() {
  Serial.begin(115200);
  pinMode(PTT_PIN, INPUT_PULLUP);

  setupI2S();

  WiFi.mode(WIFI_STA);
  WiFi.disconnect();

  if (esp_now_init() != ESP_OK) {
    Serial.println("Erro ao inicializar ESP-NOW");
    return;
  }

  esp_now_register_recv_cb(onDataRecv);

  esp_now_peer_info_t peerInfo = {};
  memcpy(peerInfo.peer_addr, peerMAC, 6);
  peerInfo.channel = 1;
  peerInfo.encrypt = false;
  esp_now_add_peer(&peerInfo);

  Serial.println("Walkie-Talkie ESP-NOW Pronto!");
}

void loop() {
  // Se o botão PTT estiver pressionado (LOW)
  if (digitalRead(PTT_PIN) == LOW) {
    size_t bytesRead;
    // Captura áudio do microfone INMP441
    i2s_read(I2S_NUM_0, txPacket.data, BUFFER_SIZE, &bytesRead, portMAX_DELAY);

    if (bytesRead > 0) {
      esp_now_send(peerMAC, (uint8_t *)&txPacket, bytesRead);
    }
  } else {
    delay(5);
  }
}`,
  },
];
