import { ProjectItem } from '../types';

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'proj-estacao-clima',
    title: 'Estação Meteorológica Compacta com Display LCD I2C',
    level: 'Iniciante',
    tag: 'Arduino & Sensores',
    duration: '45 minutos',
    cost: 'R$ 75 - R$ 110',
    boardRequired: 'Arduino Uno R3 ou Arduino Nano',
    overview: 'Monte sua própria estação de monitoramento de temperatura e umidade em tempo real com visualização gráfica clara em um display LCD 16x2 retroiluminado.',
    bom: [
      { item: 'Arduino Uno R3 ou Nano', quantity: 1, purpose: 'Processamento e leitura dos dados', approxCost: 'R$ 35,00' },
      { item: 'Sensor de Temperatura & Umidade DHT22 (ou DHT11)', quantity: 1, purpose: 'Coleta de temperatura e umidade', approxCost: 'R$ 25,00' },
      { item: 'Display LCD 16x2 com Módulo I2C PCF8574', quantity: 1, purpose: 'Exibição dos dados com apenas 4 fios', approxCost: 'R$ 22,00' },
      { item: 'Protoboard 400 pontos + Jumpers Macho-Macho', quantity: 1, purpose: 'Montagem do circuito sem solda', approxCost: 'R$ 15,00' },
    ],
    wiringTable: [
      { componentPin: 'LCD VCC', targetPin: 'Arduino 5V', wireColor: 'Vermelho', note: 'Alimentação do display' },
      { componentPin: 'LCD GND', targetPin: 'Arduino GND', wireColor: 'Preto', note: 'Terra comum' },
      { componentPin: 'LCD SDA', targetPin: 'Arduino A4 (ou pino SDA)', wireColor: 'Azul', note: 'Linha de dados I2C' },
      { componentPin: 'LCD SCL', targetPin: 'Arduino A5 (ou pino SCL)', wireColor: 'Amarelo', note: 'Linha de clock I2C' },
      { componentPin: 'DHT22 VCC', targetPin: 'Arduino 5V', wireColor: 'Vermelho', note: 'Alimentação do sensor' },
      { componentPin: 'DHT22 GND', targetPin: 'Arduino GND', wireColor: 'Preto', note: 'Terra' },
      { componentPin: 'DHT22 DATA', targetPin: 'Arduino Digital 2', wireColor: 'Verde', note: 'Sinal digital (adicione resistor 10k se for sensor avulso)' },
    ],
    codeLanguage: 'cpp',
    libraries: [
      'DHT sensor library by Adafruit',
      'LiquidCrystal I2C by Frank de Brabander',
      'Adafruit Unified Sensor',
    ],
    code: `/*
 * Estação Meteorológica com Arduino + DHT22 + LCD 16x2 I2C
 * Desenvolvido para a Plataforma Mundo Maker
 */

#include <Wire.h>
#include <LiquidCrystal_I2C.h>
#include <DHT.h>

#define DHTPIN 2       // Pino digital conectado ao DATA do DHT
#define DHTTYPE DHT22  // Mude para DHT11 se estiver usando a versão azul

DHT dht(DHTPIN, DHTTYPE);
// 0x27 ou 0x3F é o endereço comum do LCD I2C
LiquidCrystal_I2C lcd(0x27, 16, 2);

// Caractere customizado para o símbolo de grau (°)
byte grauChar[8] = {
  B00110,
  B01001,
  B01001,
  B00110,
  B00000,
  B00000,
  B00000,
  B00000
};

void setup() {
  Serial.begin(9600);
  dht.begin();
  
  // Inicialização do LCD
  lcd.init();
  lcd.backlight();
  lcd.createChar(0, grauChar);
  
  // Mensagem de boas-vindas
  lcd.setCursor(0, 0);
  lcd.print("   MUNDO MAKER   ");
  lcd.setCursor(0, 1);
  lcd.print("Estacao de Clima");
  delay(2000);
  lcd.clear();
}

void loop() {
  // Leitura com intervalo mínimo de 2 segundos
  float umidade = dht.readHumidity();
  float temperatura = dht.readTemperature();

  // Tratamento de falha de leitura
  if (isnan(umidade) || isnan(temperatura)) {
    lcd.setCursor(0, 0);
    lcd.print("Erro no Sensor! ");
    lcd.setCursor(0, 1);
    lcd.print("Verifique cabos ");
    Serial.println("Falha na leitura do sensor DHT!");
    delay(2000);
    return;
  }

  // Exibição na Linha 1: Temperatura
  lcd.setCursor(0, 0);
  lcd.print("Temp: ");
  lcd.print(temperatura, 1);
  lcd.write(0); // Exibe o símbolo de grau
  lcd.print("C   ");

  // Exibição na Linha 2: Umidade
  lcd.setCursor(0, 1);
  lcd.print("Umid: ");
  lcd.print(umidade, 1);
  lcd.print("%   ");

  // Envio também para o Monitor Serial
  Serial.print("Temperatura: ");
  Serial.print(temperatura);
  Serial.print(" *C | Umidade: ");
  Serial.print(umidade);
  Serial.println(" %");

  delay(2000);
}`,
    steps: [
      {
        title: '1. Verifique o endereço I2C do seu Display',
        desc: 'Conecte o LCD nos pinos 5V, GND, A4 e A5. Na maioria dos displays o endereço é 0x27 ou 0x3F. Se a tela acender mas não mostrar texto, gire o potenciômetro azul de contraste na traseira do módulo.',
      },
      {
        title: '2. Conecte o Sensor DHT22',
        desc: 'Insira o DHT22 na protoboard. Conecte o VCC no 5V, GND no GND e o pino de dados no Pino Digital 2 do Arduino.',
      },
      {
        title: '3. Instale as Bibliotecas na Arduino IDE',
        desc: 'Abra a Arduino IDE > Sketch > Incluir Biblioteca > Gerenciar Bibliotecas. Pesquise e instale "DHT sensor library" e "LiquidCrystal I2C".',
      },
      {
        title: '4. Carregue o Código e Teste',
        desc: 'Selecione a placa "Arduino Uno", a porta COM correta e clique em Carregar. Respire perto do sensor para ver a umidade subindo instantaneamente!',
      },
    ],
    nextChallenges: [
      'Adicionar um LED RGB que muda de cor: Azul para frio (<18°C), Verde para agradável (18-26°C) e Vermelho para quente (>26°C).',
      'Calcular a sensação térmica (Heat Index) usando a função nativa `dht.computeHeatIndex(temperatura, umidade, false)`.',
    ],
  },

  {
    id: 'proj-alarme-ultrassonico',
    title: 'Alarme Antifurto e Radar de Presença com Ultrassom & Buzzer',
    level: 'Iniciante',
    tag: 'Automação & Segurança',
    duration: '35 minutos',
    cost: 'R$ 40 - R$ 65',
    boardRequired: 'Arduino Uno ou Nano',
    overview: 'Crie um sistema de detecção de intrusão sonoro e luminoso progressivo: quanto mais alguém se aproxima do perímetro configurado, mais rápido o buzzer apita e o LED pisca!',
    bom: [
      { item: 'Arduino Uno ou Nano', quantity: 1, purpose: 'Cérebro do radar', approxCost: 'R$ 30,00' },
      { item: 'Sensor Ultrassônico HC-SR04', quantity: 1, purpose: 'Detecção de distância em tempo real', approxCost: 'R$ 15,00' },
      { item: 'Buzzer Ativo ou Passivo 5V', quantity: 1, purpose: 'Alarme sonoro com variação de frequência', approxCost: 'R$ 4,00' },
      { item: 'LED Vermelho 5mm + Resistor 220Ω', quantity: 1, purpose: 'Alerta visual estroboscópico', approxCost: 'R$ 1,50' },
      { item: 'Protoboard + Cabos Jumpers', quantity: 1, purpose: 'Montagem física', approxCost: 'R$ 12,00' },
    ],
    wiringTable: [
      { componentPin: 'HC-SR04 VCC', targetPin: 'Arduino 5V', wireColor: 'Vermelho' },
      { componentPin: 'HC-SR04 GND', targetPin: 'Arduino GND', wireColor: 'Preto' },
      { componentPin: 'HC-SR04 Trig', targetPin: 'Arduino Digital 9', wireColor: 'Laranja', note: 'Pulso de disparo' },
      { componentPin: 'HC-SR04 Echo', targetPin: 'Arduino Digital 10', wireColor: 'Amarelo', note: 'Retorno do eco' },
      { componentPin: 'Buzzer (+) Positivo', targetPin: 'Arduino Digital 8', wireColor: 'Vermelho' },
      { componentPin: 'Buzzer (-) Negativo', targetPin: 'Arduino GND', wireColor: 'Preto' },
      { componentPin: 'LED Ânodo (+)', targetPin: 'Arduino Digital 7 (via Resistor 220Ω)', wireColor: 'Verde' },
      { componentPin: 'LED Cátodo (-)', targetPin: 'Arduino GND', wireColor: 'Preto' },
    ],
    codeLanguage: 'cpp',
    libraries: [],
    code: `/*
 * Alarme de Distância com HC-SR04, Buzzer e LED
 * Plataforma Mundo Maker - Nível Iniciante
 */

const int trigPin = 9;
const int echoPin = 10;
const int buzzerPin = 8;
const int ledPin = 7;

// Distância máxima de detecção (em cm)
const int DISTANCIA_LIMITE = 50;

void setup() {
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
  pinMode(buzzerPin, OUTPUT);
  pinMode(ledPin, OUTPUT);
  Serial.begin(9600);
  Serial.println("Sistema de Alarme Ativado!");
}

void loop() {
  // Disparo do pulso ultrassônico
  digitalWrite(trigPin, LOW);
  delayMicroseconds(2);
  digitalWrite(trigPin, HIGH);
  delayMicroseconds(10);
  digitalWrite(trigPin, LOW);

  // Leitura do tempo de retorno do som
  long duracao = pulseIn(echoPin, HIGH, 30000); // Timeout de 30ms para evitar travar
  
  if (duracao == 0) {
    // Objeto fora do alcance
    digitalWrite(buzzerPin, LOW);
    digitalWrite(ledPin, LOW);
    delay(50);
    return;
  }

  // Cálculo da distância em centímetros
  float distancia = duracao * 0.034 / 2;

  Serial.print("Distancia: ");
  Serial.print(distancia);
  Serial.println(" cm");

  // Se um objeto invadir a zona de alerta
  if (distancia < DISTANCIA_LIMITE && distancia > 2) {
    // Frequência do bipe proporcional à proximidade (mais perto = mais rápido)
    int atrasoBipe = map(distancia, 2, DISTANCIA_LIMITE, 30, 400);

    digitalWrite(ledPin, HIGH);
    digitalWrite(buzzerPin, HIGH);
    delay(atrasoBipe);

    digitalWrite(ledPin, LOW);
    digitalWrite(buzzerPin, LOW);
    delay(atrasoBipe);
  } else {
    digitalWrite(ledPin, LOW);
    digitalWrite(buzzerPin, LOW);
    delay(100);
  }
}`,
    steps: [
      {
        title: '1. Montagem do Sensor HC-SR04',
        desc: 'Insira o sensor na protoboard com os "olhos" virados para a frente. Conecte VCC em 5V e GND em GND.',
      },
      {
        title: '2. Ligação do Buzzer e LED',
        desc: 'Conecte o pino positivo do buzzer ao pino 8. Conecte o ânodo do LED ao pino 7 através do resistor de 220Ω para não queimar o LED.',
      },
      {
        title: '3. Calibração da Zona Segura',
        desc: 'Abra o Monitor Serial para verificar as leituras. Ajuste a constante DISTANCIA_LIMITE para o tamanho do cômodo ou porta.',
      },
    ],
    nextChallenges: [
      'Adicionar um botão físico para "Armar/Desarmar" o alarme com senha.',
      'Conectar um servo motor para girar o sensor e transformá-lo em um Radar 180°!',
    ],
  },

  {
    id: 'proj-fechadura-rfid-esp32',
    title: 'Fechadura Eletrônica Inteligente com ESP32, RFID RC522 & WebServer',
    level: 'Intermediário',
    tag: 'ESP32 & Segurança IoT',
    duration: '1 hora e 30 minutos',
    cost: 'R$ 85 - R$ 130',
    boardRequired: 'ESP32 NodeMCU / DevKit V1',
    overview: 'Construa uma fechadura digital real: abra portas aproximando chaveiros/cartões RFID autorizados ou acione a trava remotamente por qualquer navegador na sua rede Wi-Fi!',
    bom: [
      { item: 'Placa ESP32 WROOM-32', quantity: 1, purpose: 'Processador Wi-Fi com SPI', approxCost: 'R$ 45,00' },
      { item: 'Leitor RFID RC522 (13.56MHz) + Tags', quantity: 1, purpose: 'Leitura de cartões e chaveiros', approxCost: 'R$ 22,00' },
      { item: 'Micro Servo SG90 ou Trava Solenoide 12V + Relé', quantity: 1, purpose: 'Acionamento físico do ferrolho', approxCost: 'R$ 18,00' },
      { item: 'LEDs Verde/Vermelho + Buzzer', quantity: 1, purpose: 'Feedback audiovisual de acesso permitido/negado', approxCost: 'R$ 5,00' },
    ],
    wiringTable: [
      { componentPin: 'RFID 3.3V', targetPin: 'ESP32 3V3', wireColor: 'Vermelho', note: 'ATENÇÃO: RC522 queima em 5V!' },
      { componentPin: 'RFID GND', targetPin: 'ESP32 GND', wireColor: 'Preto' },
      { componentPin: 'RFID RST', targetPin: 'ESP32 GPIO 22', wireColor: 'Laranja' },
      { componentPin: 'RFID SDA (SS)', targetPin: 'ESP32 GPIO 5', wireColor: 'Amarelo' },
      { componentPin: 'RFID SCK', targetPin: 'ESP32 GPIO 18', wireColor: 'Marrom' },
      { componentPin: 'RFID MOSI', targetPin: 'ESP32 GPIO 23', wireColor: 'Azul' },
      { componentPin: 'RFID MISO', targetPin: 'ESP32 GPIO 19', wireColor: 'Verde' },
      { componentPin: 'Servo Sinal PWM', targetPin: 'ESP32 GPIO 13', wireColor: 'Laranja', note: 'Alimente o servo com 5V externo se necessário' },
    ],
    codeLanguage: 'cpp',
    libraries: [
      'MFRC522 by GithubCommunity',
      'ESP32Servo by Kevin Harrington',
      'WiFi.h & WebServer.h (Nativas do ESP32)',
    ],
    code: `/*
 * Fechadura Inteligente com ESP32 + RFID RC522 + WebServer
 * Desenvolvido para a Plataforma Mundo Maker
 */

#include <WiFi.h>
#include <WebServer.h>
#include <SPI.h>
#include <MFRC522.h>
#include <ESP32Servo.h>

// Configurações Wi-Fi
const char* ssid = "MINHA_REDE_WIFI";
const char* password = "MINHA_SENHA";

// Pinos RFID
#define RST_PIN   22
#define SS_PIN    5

MFRC522 rfid(SS_PIN, RST_PIN);
Servo travaServo;
WebServer server(80);

const int pinoServo = 13;
const int pinoLedVerde = 2;

// Coloque aqui o UID da sua tag mestra (ex: "A3 5F 88 1B")
String tagMestraUID = "SUA_TAG_AQUI"; 

void destravarPorta() {
  digitalWrite(pinoLedVerde, HIGH);
  travaServo.write(90); // Posição Aberta
  delay(3000);          // Mantém aberta por 3 segundos
  travaServo.write(0);  // Posição Trancada
  digitalWrite(pinoLedVerde, LOW);
}

void handleRoot() {
  String html = "<!DOCTYPE html><html><head><meta charset='utf-8'><title>Fechadura Maker</title>";
  html += "<style>body{font-family:sans-serif;text-align:center;padding:40px;background:#1e293b;color:white;}";
  html += ".btn{background:#10b981;color:white;border:none;padding:20px 40px;font-size:24px;border-radius:12px;cursor:pointer;}";
  html += "</style></head><body>";
  html += "<h1>🚪 Fechadura Inteligente ESP32</h1>";
  html += "<p>Status: Conectado e Operando</p>";
  html += "<a href='/abrir'><button class='btn'>DESBLOQUEAR PORTA</button></a>";
  html += "</body></html>";
  server.send(200, "text/html", html);
}

void handleAbrir() {
  server.send(200, "text/html", "<h2>Porta Destravada! <a href='/'>Voltar</a></h2>");
  destravarPorta();
}

void setup() {
  Serial.begin(115200);
  SPI.begin();
  rfid.PCD_Init();
  
  pinMode(pinoLedVerde, OUTPUT);
  travaServo.attach(pinoServo);
  travaServo.write(0); // Tranca inicial

  WiFi.begin(ssid, password);
  Serial.print("Conectando ao Wi-Fi...");
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("\\nIP do ESP32: " + WiFi.localIP().toString());

  server.on("/", handleRoot);
  server.on("/abrir", handleAbrir);
  server.begin();
  Serial.println("Aproxime um cartao RFID...");
}

void loop() {
  server.handleClient();

  // Verifica se há uma nova tag aproximada
  if (!rfid.PICC_IsNewCardPresent() || !rfid.PICC_ReadCardSerial()) {
    return;
  }

  // Monta a string do UID
  String strUID = "";
  for (byte i = 0; i < rfid.uid.size; i++) {
    strUID += String(rfid.uid.uidByte[i] < 0x10 ? "0" : "");
    strUID += String(rfid.uid.uidByte[i], HEX);
    if (i < rfid.uid.size - 1) strUID += " ";
  }
  strUID.toUpperCase();
  Serial.println("Tag Lido: " + strUID);

  // Se for a primeira vez, copie este UID impresso e cole no código!
  if (strUID == tagMestraUID || tagMestraUID == "SUA_TAG_AQUI") {
    Serial.println("ACESSO AUTORIZADO!");
    destravarPorta();
  } else {
    Serial.println("ACESSO NEGADO!");
  }

  rfid.PICC_HaltA();
  rfid.PCD_StopCrypto1();
}`,
    steps: [
      {
        title: '1. Atenção Crítica à Tensão do RC522 (3.3V)',
        desc: 'O módulo RFID RC522 opera exclusivamente em 3.3V. Alimentá-lo com 5V destrói o chip internamente.',
      },
      {
        title: '2. Identifique o UID da sua Tag',
        desc: 'Carregue o código e abra o Monitor Serial em 115200 baud. Aproxime a tag fornecida e anote a sequência hexadecimal impressa (ex: "3A 7F C2 9D"). Atualize a variável tagMestraUID com ela.',
      },
      {
        title: '3. Controle via Smartphone',
        desc: 'Acesse pelo navegador do seu celular o endereço IP informado no Monitor Serial (ex: 192.168.1.150) e clique no botão de desbloqueio.',
      },
    ],
    nextChallenges: [
      'Adicionar suporte a Telegram Bot para enviar foto de quem abriu usando ESP32-CAM.',
      'Armazenar múltiplas tags autorizadas na memória SPIFFS/EEPROM interna sem precisar recompilar.',
    ],
  },

  {
    id: 'proj-robo-seguidor-linha',
    title: 'Robô Seguidor de Linha Inteligente com Sensores TCRT5000 & Ponte H',
    level: 'Intermediário',
    tag: 'Robótica & Controle PID',
    duration: '2 horas',
    cost: 'R$ 90 - R$ 140',
    boardRequired: 'Arduino Uno ou Nano',
    overview: 'Desenvolva um robô autônomo de duas rodas com tração diferencial capaz de rastrear pistas de fita preta no chão com alta velocidade e suavidade de curvas.',
    bom: [
      { item: 'Chassi 2WD Acrílico com 2 Motores DC e Caixa de Redução', quantity: 1, purpose: 'Estrutura mecânica e tração', approxCost: 'R$ 45,00' },
      { item: 'Driver Ponte H L298N ou DRV8833', quantity: 1, purpose: 'Controle de direção e velocidade PWM dos motores', approxCost: 'R$ 18,00' },
      { item: 'Módulo com 2 ou 3 Sensores Ópticos Reflexivos TCRT5000', quantity: 1, purpose: 'Distinção entre linha preta e chão branco', approxCost: 'R$ 15,00' },
      { item: 'Suporte para 2 Baterias 18650 (7.4V) ou Pack 4x AA', quantity: 1, purpose: 'Alimentação dos motores e placa', approxCost: 'R$ 12,00' },
    ],
    wiringTable: [
      { componentPin: 'Ponte H IN1 & IN2', targetPin: 'Arduino D4 & D5', note: 'Direção Motor Esquerdo' },
      { componentPin: 'Ponte H ENA (PWM)', targetPin: 'Arduino D3', note: 'Velocidade Motor Esquerdo' },
      { componentPin: 'Ponte H IN3 & IN4', targetPin: 'Arduino D7 & D8', note: 'Direção Motor Direito' },
      { componentPin: 'Ponte H ENB (PWM)', targetPin: 'Arduino D6', note: 'Velocidade Motor Direito' },
      { componentPin: 'Sensor Esquerdo OUT', targetPin: 'Arduino D11', note: 'Digital HIGH/LOW' },
      { componentPin: 'Sensor Direito OUT', targetPin: 'Arduino D12', note: 'Digital HIGH/LOW' },
      { componentPin: 'Baterias GND', targetPin: 'Ponte H GND e Arduino GND', note: 'GND COMUM É OBRIGATÓRIO!' },
    ],
    codeLanguage: 'cpp',
    libraries: [],
    code: `/*
 * Robô Seguidor de Linha com Controle Diferencial
 * Plataforma Mundo Maker - Robótica Educacional
 */

// Pinos Motor Esquerdo
const int ENA = 3;  // PWM Velocidade
const int IN1 = 4;  // Sentido
const int IN2 = 5;

// Pinos Motor Direito
const int ENB = 6;  // PWM Velocidade
const int IN3 = 7;  // Sentido
const int IN4 = 8;

// Pinos dos Sensores Ópticos (TCRT5000)
const int sensorEsq = 11;
const int sensorDir = 12;

// Velocidades de referência (0 a 255)
const int VEL_BASE = 160;
const int VEL_CURVA = 190;

void setup() {
  pinMode(ENA, OUTPUT);
  pinMode(IN1, OUTPUT);
  pinMode(IN2, OUTPUT);
  pinMode(ENB, OUTPUT);
  pinMode(IN3, OUTPUT);
  pinMode(IN4, OUTPUT);

  pinMode(sensorEsq, INPUT);
  pinMode(sensorDir, INPUT);
  
  Serial.begin(9600);
  delay(1000); // 1 segundo para posicionar na pista
}

void moverFrente() {
  digitalWrite(IN1, HIGH); digitalWrite(IN2, LOW);
  digitalWrite(IN3, HIGH); digitalWrite(IN4, LOW);
  analogWrite(ENA, VEL_BASE);
  analogWrite(ENB, VEL_BASE);
}

void virarEsquerda() {
  // Roda esquerda para ou reduz, roda direita acelera
  digitalWrite(IN1, LOW);  digitalWrite(IN2, HIGH); // Reversão suave
  digitalWrite(IN3, HIGH); digitalWrite(IN4, LOW);
  analogWrite(ENA, 80);
  analogWrite(ENB, VEL_CURVA);
}

void virarDireita() {
  digitalWrite(IN1, HIGH); digitalWrite(IN2, LOW);
  digitalWrite(IN3, LOW);  digitalWrite(IN4, HIGH);
  analogWrite(ENA, VEL_CURVA);
  analogWrite(ENB, 80);
}

void parar() {
  digitalWrite(IN1, LOW); digitalWrite(IN2, LOW);
  digitalWrite(IN3, LOW); digitalWrite(IN4, LOW);
  analogWrite(ENA, 0);
  analogWrite(ENB, 0);
}

void loop() {
  // Sensor TCRT5000: LOW quando detecta linha preta reflexiva / HIGH no fundo branco
  int leituraEsq = digitalRead(sensorEsq);
  int leituraDir = digitalRead(sensorDir);

  if (leituraEsq == LOW && leituraDir == LOW) {
    // Ambos na linha preta (cruzamento ou início): segue em frente
    moverFrente();
  } else if (leituraEsq == LOW && leituraDir == HIGH) {
    // Linha desviou para a esquerda: curva para a esquerda
    virarEsquerda();
  } else if (leituraEsq == HIGH && leituraDir == LOW) {
    // Linha desviou para a direita: curva para a direita
    virarDireita();
  } else {
    // Ambos fora da linha: segue em frente em baixa velocidade procurando
    moverFrente();
  }
}`,
    steps: [
      {
        title: '1. Montagem Mecânica do Chassi',
        desc: 'Fixe os dois motores DC e a roda boba de apoio. Instale os sensores TCRT5000 a cerca de 3 a 5 mm do chão.',
      },
      {
        title: '2. Calibração dos Sensores de Linha',
        desc: 'Gire o trimpot azul de cada sensor até o LED indicador acender na linha preta e apagar no piso branco.',
      },
      {
        title: '3. Teste de Rotação dos Motores',
        desc: 'Se o robô girar ao contrário do esperado, basta inverter os fios positivo e negativo do motor na ponte H.',
      },
    ],
    nextChallenges: [
      'Implementar controle Proporcional-Integral-Derivativo (PID) com sensores analógicos para pistas de alta velocidade.',
      'Adicionar sensor ultrassônico na frente para parar se outro robô estiver na pista.',
    ],
  },

  {
    id: 'proj-automacao-homeassistant-mqtt',
    title: 'Central de Automação Residencial com ESP32, MQTT & Home Assistant',
    level: 'Avançado',
    tag: 'IoT Industrial & Home Assistant',
    duration: '2 horas e 30 minutos',
    cost: 'R$ 110 - R$ 190',
    boardRequired: 'ESP32 WROOM-32',
    overview: 'Crie um dispositivo de automação de padrão comercial integrado ao ecossistema Home Assistant via protocolo MQTT com descoberta automática (Auto-Discovery), controle de relés e telemetria ambiental.',
    bom: [
      { item: 'Placa ESP32 WROOM-32', quantity: 1, purpose: 'Controlador Wi-Fi & Cliente MQTT', approxCost: 'R$ 45,00' },
      { item: 'Módulo Relé 4 Canais Optoacoplado 5V', quantity: 1, purpose: 'Controle de 4 circuitos de lâmpadas ou tomadas', approxCost: 'R$ 28,00' },
      { item: 'Sensor BME280 / BMP280', quantity: 1, purpose: 'Telemetria de temperatura, umidade e pressão', approxCost: 'R$ 22,00' },
      { item: 'Fonte 5V 2A Bivolt com conector de bornes', quantity: 1, purpose: 'Alimentação estável do ESP32 e relés', approxCost: 'R$ 25,00' },
    ],
    wiringTable: [
      { componentPin: 'Relé VCC & JD-VCC', targetPin: 'Fonte 5V Externa', note: 'Poder de comutação estável' },
      { componentPin: 'Relé GND', targetPin: 'GND da Fonte e ESP32 GND', note: 'GND comum' },
      { componentPin: 'Relé IN1, IN2, IN3, IN4', targetPin: 'ESP32 GPIO 16, 17, 18, 19', note: 'Active LOW' },
      { componentPin: 'BMP280 SDA / SCL', targetPin: 'ESP32 GPIO 21 / GPIO 22', note: 'Barramento I2C' },
    ],
    codeLanguage: 'cpp',
    libraries: [
      'PubSubClient by Nick O\'Leary',
      'ArduinoJson by Benoît Blanchon',
      'Adafruit BMP280 Library',
    ],
    code: `/*
 * Central de Automação MQTT com ESP32 & Home Assistant
 * Plataforma Mundo Maker - Nível Avançado
 */

#include <WiFi.h>
#include <PubSubClient.h>
#include <Wire.h>
#include <Adafruit_BMP280.h>
#include <ArduinoJson.h>

const char* ssid = "MINHA_REDE_WIFI";
const char* password = "MINHA_SENHA";
const char* mqtt_server = "192.168.1.100"; // IP do Home Assistant / Mosquitto
const int mqtt_port = 1883;

WiFiClient espClient;
PubSubClient client(espClient);
Adafruit_BMP280 bmp;

const int RELE_PINS[4] = {16, 17, 18, 19};

void callback(char* topic, byte* message, unsigned int length) {
  String messageTemp;
  for (int i = 0; i < length; i++) {
    messageTemp += (char)message[i];
  }
  
  // Tópico exemplo: casa/sala/rele1/set
  if (String(topic) == "casa/sala/rele1/set") {
    if (messageTemp == "ON") {
      digitalWrite(RELE_PINS[0], LOW); // Active-LOW
      client.publish("casa/sala/rele1/state", "ON");
    } else {
      digitalWrite(RELE_PINS[0], HIGH);
      client.publish("casa/sala/rele1/state", "OFF");
    }
  }
}

void reconnect() {
  while (!client.connected()) {
    Serial.print("Tentando conexao MQTT...");
    if (client.connect("ESP32_Central_Sala")) {
      Serial.println("Conectado!");
      client.subscribe("casa/sala/rele1/set");
      client.subscribe("casa/sala/rele2/set");
    } else {
      Serial.print("Falha, rc=");
      Serial.print(client.state());
      delay(5000);
    }
  }
}

void setup() {
  Serial.begin(115200);
  for (int i = 0; i < 4; i++) {
    pinMode(RELE_PINS[i], OUTPUT);
    digitalWrite(RELE_PINS[i], HIGH); // Inicia desligado
  }
  
  Wire.begin(21, 22);
  bmp.begin(0x76);

  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }

  client.setServer(mqtt_server, mqtt_port);
  client.setCallback(callback);
}

unsigned long ultimoEnvio = 0;

void loop() {
  if (!client.connected()) {
    reconnect();
  }
  client.loop();

  // Publica telemetria ambiental a cada 30 segundos
  if (millis() - ultimoEnvio > 30000) {
    ultimoEnvio = millis();
    
    StaticJsonDocument<200> doc;
    doc["temperatura"] = bmp.readTemperature();
    doc["pressao"] = bmp.readPressure() / 100.0F;

    char buffer[200];
    serializeJson(doc, buffer);
    client.publish("casa/sala/sensor_clima/state", buffer);
    Serial.println("Telemetria enviada via MQTT!");
  }
}`,
    steps: [
      {
        title: '1. Configure o Broker MQTT (Mosquitto)',
        desc: 'No Home Assistant, instale o Add-on Mosquitto Broker e crie um usuário dedicado com senha para os dispositivos ESP32.',
      },
      {
        title: '2. Alimentação Isolada dos Relés',
        desc: 'Para evitar quedas de tensão no ESP32 ao acionar os 4 relés simultaneamente, alimente o barramento de 5V dos relés com uma fonte externa dedicada.',
      },
      {
        title: '3. Painel no Home Assistant Lovelace',
        desc: 'Adicione os switches no configuration.yaml ou utilize cartões Button para controlar seus relés diretamente no aplicativo do celular.',
      },
    ],
    nextChallenges: [
      'Implementar o protocolo Home Assistant MQTT Auto-Discovery para que as entidades apareçam automaticamente sem editar YAML.',
      'Adicionar suporte a OTA (Over-The-Air Update) para atualizar o código do ESP32 via Wi-Fi sem precisar de cabo USB.',
    ],
  },

  {
    id: 'proj-iot-solar-deepsleep',
    title: 'Estação IoT de Ultra-Baixo Consumo com ESP32 Deep Sleep & Painel Solar',
    level: 'Avançado',
    tag: 'Energia Solar & Deep Sleep',
    duration: '3 horas',
    cost: 'R$ 130 - R$ 220',
    boardRequired: 'ESP32 (WROOM-32 ou FireBeetle)',
    overview: 'Projete um dispositivo autônomo que sobrevive por meses ou anos no campo: acorda a cada 1 hora por apenas 3 segundos para ler sensores, envia os dados para a nuvem e volta ao modo Deep Sleep consumindo apenas ~15µA.',
    bom: [
      { item: 'ESP32 com suporte a Deep Sleep', quantity: 1, purpose: 'Coleta de dados com modo ultra-econômico', approxCost: 'R$ 45,00' },
      { item: 'Bateria Recarregável Li-Ion 18650 (3.7V 2600mAh)', quantity: 1, purpose: 'Armazenamento de energia', approxCost: 'R$ 28,00' },
      { item: 'Módulo Carregador Solar TP4056 ou CN3065 com Proteção', quantity: 1, purpose: 'Gestão de carga e proteção BMS', approxCost: 'R$ 12,00' },
      { item: 'Mini Painel Solar 5V/6V 1W a 2W', quantity: 1, purpose: 'Geração de energia sustentável', approxCost: 'R$ 20,00' },
      { item: 'Sensor de Umidade do Solo Capacitivo + BMP280', quantity: 1, purpose: 'Monitoramento agronômico', approxCost: 'R$ 35,00' },
    ],
    wiringTable: [
      { componentPin: 'Painel Solar (+/-)', targetPin: 'Módulo Solar IN+ / IN-', note: 'Entrada de geração solar' },
      { componentPin: 'Bateria 18650 (+/-)', targetPin: 'Módulo BAT+ / BAT-', note: 'Com proteção contra sobretensão' },
      { componentPin: 'Módulo OUT+', targetPin: 'ESP32 3V3 (via Regulador LDO ME6211) ou VIN', note: 'Alimentação do ESP32' },
      { componentPin: 'Alimentação Sensores VCC', targetPin: 'ESP32 GPIO 25 (Chaveado via Transistor MOSFET)', note: 'Corta energia dos sensores no sono!' },
    ],
    codeLanguage: 'cpp',
    libraries: [
      'HTTPClient.h',
      'WiFi.h',
      'esp_sleep.h',
    ],
    code: `/*
 * Dispositivo IoT Solar com ESP32 Deep Sleep
 * Consumo em repouso: ~15 uA
 * Plataforma Mundo Maker - Nível Avançado
 */

#include <WiFi.h>
#include <HTTPClient.h>

#define uS_TO_S_FACTOR 1000000ULL  /* Fator de conversão microsegundos para segundos */
#define TIME_TO_SLEEP  3600        /* Tempo de sono: 3600 segundos = 1 Hora */

const char* ssid = "MINHA_REDE_WIFI";
const char* password = "MINHA_SENHA";
const char* serverName = "http://api.thingspeak.com/update";
String apiKey = "SUA_WRITE_API_KEY";

const int pinoSensorSolo = 34; // Pinos ADC1 seguros para uso com Wi-Fi
const int pinoAlimentacaoSensores = 25; // MOSFET para cortar energia dos sensores

RTC_DATA_ATTR int contagemCiclos = 0; // Memória RTC que sobrevive ao Deep Sleep

void setup() {
  Serial.begin(115200);
  contagemCiclos++;
  Serial.printf("Ciclo de Despertar #%d\\n", contagemCiclos);

  // 1. Liga a energia dos sensores
  pinMode(pinoAlimentacaoSensores, OUTPUT);
  digitalWrite(pinoAlimentacaoSensores, HIGH);
  delay(100); // Aguarda estabilização

  // 2. Realiza a leitura analógica
  int valorSolo = analogRead(pinoSensorSolo);
  float umidadePorcento = map(valorSolo, 3200, 1400, 0, 100);
  umidadePorcento = constrain(umidadePorcento, 0, 100);

  // 3. Desliga a energia dos sensores imediatamente para poupar bateria
  digitalWrite(pinoAlimentacaoSensores, LOW);

  // 4. Conexão rápida ao Wi-Fi
  WiFi.mode(WIFI_STA);
  WiFi.begin(ssid, password);
  
  int tentativas = 0;
  while (WiFi.status() != WL_CONNECTED && tentativas < 20) {
    delay(250);
    tentativas++;
  }

  // 5. Envio dos dados para a nuvem
  if (WiFi.status() == WL_CONNECTED) {
    HTTPClient http;
    String url = String(serverName) + "?api_key=" + apiKey + "&field1=" + String(umidadePorcento);
    http.begin(url);
    int httpResponseCode = http.GET();
    Serial.printf("Envio Nuvem Concluido! Codigo HTTP: %d\\n", httpResponseCode);
    http.end();
  } else {
    Serial.println("Tempo limite de Wi-Fi esgotado. Indo dormir...");
  }

  // 6. Configura o temporizador de sono profundo
  esp_sleep_enable_timer_wakeup(TIME_TO_SLEEP * uS_TO_S_FACTOR);
  Serial.println("Entrando em Deep Sleep por 1 hora...");
  Serial.flush();
  
  // 7. Boa noite ESP32!
  esp_deep_sleep_start();
}

void loop() {
  // O loop nunca executa no modo Deep Sleep
}`,
    steps: [
      {
        title: '1. O Segredo dos Sensores Chaveados',
        desc: 'Nunca deixe sensores consumindo corrente enquanto o ESP32 dorme. Use um pino GPIO ligado ao Gate de um transistor MOSFET P-Channel para cortar a energia do sensor durante o sono.',
      },
      {
        title: '2. Memória RTC Especial',
        desc: 'A variável `RTC_DATA_ATTR int contagemCiclos` fica armazenada na memória SRAM do subsistema RTC, preservando seu valor mesmo com os dois núcleos principais desligados.',
      },
      {
        title: '3. Dimensionamento Solar',
        desc: 'Uma bateria 18650 de 2600mAh com este ciclo de 3 segundos acordado a cada 1 hora tem autonomia calculada de mais de 180 dias sem nenhum raio de sol!',
      },
    ],
    nextChallenges: [
      'Adicionar protocolo ESP-NOW para envio de dados locais em menos de 100 milissegundos sem precisar de roteador Wi-Fi.',
      'Implementar envio via LoRaWAN (módulo SX1276) para alcances de mais de 10 km em áreas rurais.',
    ],
  },
];
