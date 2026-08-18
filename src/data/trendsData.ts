export interface InnovationTrend {
  id: string;
  category: 'TinyML & IA na Borda' | 'Wearables & Saúde' | 'Sustentabilidade & AgroTech' | 'Conectividade de Longo Alcance';
  title: string;
  tagline: string;
  description: string;
  hardwareStack: string[];
  softwareStack: string[];
  keyChallenges: string[];
  realWorldImpact: string;
  sampleArchitecture: string;
}

export const INNOVATION_TRENDS: InnovationTrend[] = [
  {
    id: 'trend-tinyml-esp32cam',
    category: 'TinyML & IA na Borda',
    title: 'Visão Computacional e Reconhecimento de Padrões na Borda com ESP32-CAM & Edge Impulse',
    tagline: 'Rodando redes neurais convolucionais (CNNs) diretamente em microcontroladores de R$ 45 sem enviar imagens para a nuvem.',
    description: 'A revolução do TinyML permite que dispositivos minúsculos executem inferência de Machine Learning localmente com latência de milissegundos, total privacidade de dados e consumo elétrico de fração de watt.',
    hardwareStack: ['ESP32-CAM (OV2640 2MP + 4MB PSRAM)', 'MicroSD Class 10', 'Antena externa 2.4GHz'],
    softwareStack: ['Edge Impulse Studio', 'TensorFlow Lite for Microcontrollers (TFLite)', 'ESP-WHO Framework'],
    keyChallenges: [
      'Quantização de modelos de 32-bit float para int8 para caber na memória RAM limitada (PSRAM)',
      'Otimização de taxas de quadros (FPS) mantendo aquecimento sob controle',
    ],
    realWorldImpact: 'Câmeras de segurança com contagem de pessoas anônima, detecção de pragas agrícolas em folhas e leitura automática de hidrômetros analógicos.',
    sampleArchitecture: 'Lente Câmera OV2640 -> DMA Buffer (PSRAM) -> Modelo Quantizado Int8 TFLite -> Inferência em 120ms -> Acionamento de Alarme/MQTT.',
  },
  {
    id: 'trend-wearable-health',
    category: 'Wearables & Saúde',
    title: 'Biossensores Vestíveis com Transmissão BLE & Monitoramento Contínuo de SpO2/BPM',
    tagline: 'Construção de pulseiras e anéis biomédicos DIY para telemetria de sinais vitais e detecção de arritmias.',
    description: 'Com sensores fotopletismográficos (PPG) como o MAX30102 e microcontroladores com Bluetooth Low Energy (ESP32-C3 ou nRF52840), makers criam dispositivos vestíveis ultra-leves que sincronizam dados de saúde com smartphones.',
    hardwareStack: ['Sensor Óptico MAX30102 / MAX30100', 'ESP32-C3 Mini ou Seeed XIAO BLE', 'Bateria LiPo 3.7V 150mAh com circuito BMS'],
    softwareStack: ['NimBLE-Arduino', 'Algoritmo de Detecção de Picos R-R', 'Flutter / Web Bluetooth API'],
    keyChallenges: [
      'Filtragem de ruídos causados por movimento do braço (Motion Artifacts) usando acelerômetro integrado',
      'Gerenciamento térmico para contato confortável com a pele humana',
    ],
    realWorldImpact: 'Monitoramento remoto de idosos em casa, detecção precoce de apneia do sono e biofeedback para atletas amadores.',
    sampleArchitecture: 'LEDs Vermelho & Infravermelho -> Fotodiodo -> Filtro Passa-Faixa Digital -> Cálculo de SpO2 e BPM -> Pacote BLE GATT Characteristic -> App Celular.',
  },
  {
    id: 'trend-smart-irrigation',
    category: 'Sustentabilidade & AgroTech',
    title: 'Irrigação Automatizada com Energia Solar, Sensores Capacitivos & Previsão Meteorológica',
    tagline: 'Economia de até 60% de água na agricultura familiar através de algoritmos de evapotranspiração.',
    description: 'Sistemas que combinam leitura da umidade profunda do solo, temperatura ambiente e previsão do tempo via API para decidir exatamente quando e quanto regar, acionando mini-bombas ou válvulas solenoides com energia 100% solar.',
    hardwareStack: ['ESP32 com Deep Sleep', 'Sensor de Umidade do Solo Capacitivo V1.2', 'Válvula Solenoide Biestável 12V (Pulso)', 'Painel Solar 10W + Bateria 18650'],
    softwareStack: ['OpenWeatherMap API', 'FreeRTOS Tasks', 'Blynk IoT / Home Assistant Dashboard'],
    keyChallenges: [
      'Alimentação ininterrupta em períodos de múltiplos dias nublados e chuvosos',
      'Proteção contra intempéries e umidade (gabinete estanque IP65 com resina conformal coating)',
    ],
    realWorldImpact: 'Hortas urbanas comunitárias resilientes, redução drástica de desperdício de água potável e aumento da produtividade vegetal.',
    sampleArchitecture: 'Sensor Capacitivo -> ADC1 ESP32 -> Consulta Previsão de Chuva via Wi-Fi -> Decisão Lógica -> Pulso na Válvula Solenoide -> Deep Sleep.',
  },
  {
    id: 'trend-lorawan-rural',
    category: 'Conectividade de Longo Alcance',
    title: 'Redes LoRa e LoRaWAN de Longo Alcance para Monitoramento Rural e Florestal',
    tagline: 'Comunicação sem fio de até 15 km de alcance sem necessidade de chip 4G/5G ou sinal de celular.',
    description: 'A modulação LoRa (Long Range) permite transmitir pequenos pacotes de dados por quilômetros através de matas e morros usando frequência sub-GHz (915 MHz no Brasil), conectando fazendas e estações de alerta contra queimadas.',
    hardwareStack: ['Módulo LoRa SX1276 / Heltec WiFi LoRa 32', 'Antena Omnidirecional 915MHz 5dBi', 'Sensor de Gás e Fumaça MQ-2 / BME680'],
    softwareStack: ['RadioHead Library', 'The Things Network (TTN)', 'Protocolo LoRaWAN 1.0.3'],
    keyChallenges: [
      'Respeito às regras da ANATEL de limite de ciclo de trabalho (Duty Cycle) na faixa de 915MHz',
      'Posicionamento de gateways em pontos elevados com linha de visada (Line of Sight)',
    ],
    realWorldImpact: 'Detecção precoce de focos de incêndio florestal, monitoramento de nível de represas e rastreamento de gado no pasto.',
    sampleArchitecture: 'Nó Sensor com LoRa -> Pacote RF 915MHz (até 15km) -> Gateway LoRaWAN -> Internet (Wi-Fi/Ethernet) -> Servidor The Things Network.',
  },
];
