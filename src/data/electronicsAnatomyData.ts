export interface BoardComponentLocation {
  id: string;
  name: string;
  category: 'mcu' | 'power' | 'clock' | 'usb' | 'rf' | 'memory' | 'protection' | 'passive' | 'interface';
  partNumber: string;
  role: string;
  specs: string;
  voltage: string;
  whyItMatters: string;
  schematicDetail: string;
  commonFailure: string;
  fixTip: string;
  xPercent: number; // For interactive visual pinpointer
  yPercent: number;
}

export interface BoardAnatomy {
  id: string;
  title: string;
  subtitle: string;
  family: 'arduino' | 'esp32' | 'pico' | 'stm32';
  pcbType: string;
  layerCount: number;
  operatingVoltage: string;
  recommendedInput: string;
  quiescentCurrent: string;
  mcuModel: string;
  coreArch: string;
  diagramColor: string;
  summary: string;
  powerDistribution: {
    source: string;
    protection: string;
    regulation: string;
    filtering: string;
  };
  components: BoardComponentLocation[];
}

export interface ElectronicsEncyclopediaCategory {
  id: string;
  title: string;
  iconName: string;
  shortDesc: string;
  heroColor: string;
  articles: Array<{
    id: string;
    title: string;
    subtitle: string;
    theory: string;
    internalCircuit: string;
    keyParameters: Record<string, string>;
    realWorldExamples: string[];
    circuitDiagramAscii?: string;
    troubleshootingSymptoms: string[];
    proTips: string[];
  }>;
}

export const BOARDS_ANATOMY_LIST: BoardAnatomy[] = [
  {
    id: 'arduino-uno-r3',
    title: 'Arduino Uno R3',
    subtitle: 'A placa educacional clássica de 8-bits baseada em arquitetura Harvard AVR',
    family: 'arduino',
    pcbType: 'FR-4 Dupla Face (2 Layers), 1.6mm de espessura com planos de terra',
    layerCount: 2,
    operatingVoltage: '5.0V DC (Nível Lógico TTL)',
    recommendedInput: '7V a 12V DC via Jack P4 (2.1mm centro positivo) ou 5.0V via USB-B',
    quiescentCurrent: '~45mA a 50mA (devido aos LEDs, reguladores e conversor USB)',
    mcuModel: 'Microchip ATmega328P (Encapsulamento DIP-28 ou TQFP-32)',
    coreArch: '8-bit AVR RISC @ 16 MHz com 32 Registradores de Uso Geral',
    diagramColor: '#00979D', // Arduino Teal
    summary: 'O Arduino Uno R3 possui um circuito de alimentação resiliente com seleção automática de fonte (USB vs DC Jack via Amp-Op LM358), proteção por fusível polímero PTC de 500mA e conversor USB-Serial dedicado programável (ATmega16U2) ou CH340.',
    powerDistribution: {
      source: 'Jack P4 (7-12V) ou Porta USB Tipo B (5V protegido).',
      protection: 'Diodo M7 anti-inversão no Jack P4 e Fusível PTC de 500mA na porta USB.',
      regulation: 'Regulador Linear LDO AMS1117-5.0 (ou LM7805/NCP1117) + LP2985-3.3V (para saída auxiliar de 3.3V 150mA).',
      filtering: 'Capacitores eletrolíticos de 47µF a 100µF na entrada e saída do LDO, combinados com cerâmicos de 100nF nos pinos VCC/AVCC.',
    },
    components: [
      {
        id: 'atmega328p',
        name: 'Microcontrolador Principal (MCU)',
        category: 'mcu',
        partNumber: 'ATmega328P-PU (DIP-28)',
        role: 'Executa as instruções de firmware compiladas, gerencia os 14 GPIOs digitais, 6 canais analógicos e periféricos de hardware (Timers, PWM, UART, SPI, I2C).',
        specs: '16 MHz • 32 KB Flash (0.5KB Bootloader Optiboot) • 2 KB SRAM • 1 KB EEPROM • 20mA max por pino',
        voltage: '5.0V DC (Tolera 1.8V a 5.5V)',
        whyItMatters: 'É o cérebro da placa. Na versão DIP, pode ser removido do soquete e colocado diretamente em uma placa customizada ou substituído se queimar.',
        schematicDetail: 'Conectado aos pinos digitais 0-13, analógicos A0-A5, cristal de 16MHz (pinos 9 e 10) e linha de RESET com resistor pull-up de 10kΩ ao 5V.',
        commonFailure: 'Queima da porta de I/O ao injetar mais de 5.5V ou puxar mais de 40mA (limite absoluto) por pino (ex: ligar motor ou relé direto sem transistor).',
        fixTip: 'Se a placa tiver soquete DIP, basta extrair o chip queimado e inserir um novo ATmega328P gravado com o Optiboot (custo ~R$ 15).',
        xPercent: 55,
        yPercent: 65,
      },
      {
        id: 'ams1117-50',
        name: 'Regulador de Tensão Linear (LDO 5V)',
        category: 'power',
        partNumber: 'AMS1117-5.0 / NCP1117ST50T3G (SOT-223)',
        role: 'Reduz a tensão de entrada do Jack P4 (7V a 12V) para os 5.0V estáveis exigidos pelo microcontrolador e barramento.',
        specs: 'Saída 5.0V ±1% • Corrente máx: 800mA a 1A • Dropout Voltage: 1.1V a 1.3V • Limite térmico: 125°C',
        voltage: 'Entrada: 6.5V a 15V (Ideal 7V-9V) | Saída: 5.0V',
        whyItMatters: 'Dissipa o excesso de tensão em forma de calor puro: P_diss = (V_in - 5V) * I. Se alimentar com 12V e puxar 500mA, ele dissipará 3.5 Watts, esquentando até queimar!',
        schematicDetail: 'Recebe VIN após o diodo M7 e alimenta a trilha principal de 5V da placa.',
        commonFailure: 'Superaquecimento ao ligar muitos servomotores no pino 5V com fonte de 12V conectada no Jack P4.',
        fixTip: 'Alimente cargas pesadas (motores, fitas LED) com fonte externa separada com terras (GND) interligados.',
        xPercent: 20,
        yPercent: 55,
      },
      {
        id: 'crystal-16mhz',
        name: 'Cristal de Quartzo Fundamental',
        category: 'clock',
        partNumber: '16.000 MHz HC-49S / SMD (Carga 18pF-22pF)',
        role: 'Fornece a referência de tempo ultra-estável por efeito piezoelétrico para o clock da CPU e precisão das comunicações seriais (baud rates).',
        specs: '16.000 MHz ±20 ppm de tolerância • 2x Capacitores de carga cerâmicos de 22pF ao GND',
        voltage: 'Nível de oscilação senoidal de baixa amplitude nos pinos XTAL1 / XTAL2',
        whyItMatters: 'Sem clock, a CPU não executa nenhuma linha de código. Cristais de quartzo têm desvio inferior a 0.002%, essencial para UART não desincronizar.',
        schematicDetail: 'Conectado aos pinos 9 (XTAL1) e 10 (XTAL2) do ATmega328P em topologia de oscilador Pierce.',
        commonFailure: 'Trilha rompida, solda fria ou capacitor de carga de 22pF danificado após queda mecânica.',
        fixTip: 'Verifique com osciloscópio (ponta 10X) se há onda senoidal de 16MHz no pino 9.',
        xPercent: 42,
        yPercent: 62,
      },
      {
        id: 'usb-bridge-16u2',
        name: 'Conversor USB-Serial / Interface de Gravação',
        category: 'usb',
        partNumber: 'ATmega16U2 (Original) ou WCH CH340G / CH340C (Clones)',
        role: 'Converte os pacotes de dados USB do computador em sinais UART TTL assíncronos (TX/RX) para gravação do firmware via bootloader.',
        specs: 'USB 2.0 Full Speed (12 Mbps) • Firmware DFU (permite transformar o Arduino em Teclado/Mouse/MIDI USB no modelo com 16U2)',
        voltage: '5.0V alimentado pela porta USB',
        whyItMatters: 'Permite programar a placa com um clique na IDE sem necessidade de gravador externo de silício (AVR-ISP/ST-Link).',
        schematicDetail: 'Conectado aos pinos D+ e D- da USB com resistores de 22Ω e ao pino DTR com capacitor de 100nF para acionar o auto-reset.',
        commonFailure: 'No modelo CH340, falta de driver instalado no Windows. No 16U2, perda de firmware por descarga eletrostática (ESD).',
        fixTip: 'Instale o driver oficial WCH CH341SER ou use o modo DFU no Atmel FLIP para regravar o 16U2.',
        xPercent: 28,
        yPercent: 32,
      },
      {
        id: 'ptc-polyfuse',
        name: 'Fusível Polímero Ressetável (Polyfuse)',
        category: 'protection',
        partNumber: 'MF-MSMF050 (0.5A 6V SMD 1812 / 1206)',
        role: 'Protege a porta USB do seu computador contra curto-circuitos acidentais provocados na protoboard.',
        specs: 'Corrente de desarme (Trip Current): 500mA • Corrente de retenção: 250mA • Tensão máx: 6V',
        voltage: 'Linha VBUS USB (5.0V)',
        whyItMatters: 'Se você fechar um curto entre 5V e GND na protoboard, o polímero aquece instantaneamente, aumenta sua resistência para Megaohms e corta a corrente, protegendo a placa-mãe do PC.',
        schematicDetail: 'Inserido em série logo após o conector USB Tipo-B na linha de 5V VBUS.',
        commonFailure: 'Se permanecer em curto por muito tempo, a placa desliga. Ao remover o curto, o fusível esfria e volta a conduzir em poucos segundos.',
        fixTip: 'Se a placa não ligar via USB mas ligar via Jack P4, meça a continuidade do fusível com o multímetro.',
        xPercent: 12,
        yPercent: 28,
      },
      {
        id: 'auto-power-lm358',
        name: 'Comparador de Tensão & MOSFET de Chaveamento',
        category: 'power',
        partNumber: 'LM358 (Amp-Op Duplo) + FDN340P (MOSFET Canal P)',
        role: 'Seleciona automaticamente a melhor fonte de energia. Se houver alimentação no Jack P4 (>6.6V), ele corta o fornecimento da USB para não sobrecarregar o PC.',
        specs: 'Divisor resistivo compara VIN/2 com 3.3V de referência. Se VIN/2 > 3.3V, comuta a porta do MOSFET desligando a USB.',
        voltage: '5V / 3.3V',
        whyItMatters: 'Permite plugar o cabo USB para ver o Monitor Serial enquanto a placa está alimentada por uma bateria de 12V sem risco de enviar 12V para a porta USB do notebook!',
        schematicDetail: 'Saída do Amp-Op vai ao Gate do MOSFET canal P que bloqueia o 5V_USB.',
        commonFailure: 'MOSFET queimado pode causar retorno de corrente para a porta USB.',
        fixTip: 'Mantenha os terras comuns e evite ligar fontes externas superiores a 12V no Jack P4.',
        xPercent: 32,
        yPercent: 48,
      },
      {
        id: 'decoupling-caps',
        name: 'Capacitores de Desacoplamento & Filtragem',
        category: 'passive',
        partNumber: '100nF (0.1µF) Cerâmico SMD 0805 + 47µF Eletrolítico',
        role: 'Absorvem ruídos de alta frequência gerados pelo chaveamento dos transistores internos da CPU e fornecem picos instantâneos de corrente.',
        specs: '100nF 50V X7R Cerâmico (baixa ESR) + 47µF 25V Eletrolítico de Alumínio',
        voltage: '5.0V / 3.3V',
        whyItMatters: 'Sem capacitores de 100nF colados nos pinos de alimentação do microcontrolador, o chaveamento digital causaria quedas de tensão na trilha (dV = L*di/dt), travando a CPU.',
        schematicDetail: 'Colocados em paralelo entre VCC e GND, e entre AVCC e AGND para estabilizar a leitura do ADC.',
        commonFailure: 'Capacitor em curto fecha terra com alimentação e a placa não liga.',
        fixTip: 'Sempre adicione capacitores de 100nF nos seus próprios circuitos integrados em placas perfuradas.',
        xPercent: 68,
        yPercent: 72,
      },
      {
        id: 'reset-circuit',
        name: 'Circuito de Auto-Reset e Botão Tátil',
        category: 'interface',
        partNumber: 'Resistor 10kΩ Pull-up + Diodo 1N4148 + Capacitor 100nF DTR + Pushbutton 6x6mm',
        role: 'Gera um pulso baixo (0V) de curta duração no pino RESET para reiniciar o microcontrolador no momento exato em que a IDE envia novo código.',
        specs: 'Constante de tempo RC ~ 1ms • Diodo de clamp para proteger contra picos reversos de alta tensão',
        voltage: '5.0V Pull-up (ativo em nível baixo 0V)',
        whyItMatters: 'Graças ao circuito diferenciador com o capacitor de 100nF no sinal DTR da USB, você não precisa apertar o botão RESET manualmente toda vez que clica em "Carregar".',
        schematicDetail: 'Pino RESET mantido em 5V por resistor de 10kΩ. Capacitor em série com DTR puxa pino momentaneamente a 0V.',
        commonFailure: 'Se o capacitor de auto-reset abrir, a IDE reporta "avrdude: stk500_recv(): programmer is not responding".',
        fixTip: 'Você pode segurar o botão Reset e soltá-lo assim que a IDE exibir "Uploading..." para gravar manualmente.',
        xPercent: 18,
        yPercent: 78,
      },
    ],
  },
  {
    id: 'esp32-devkit-v1',
    title: 'ESP32 NodeMCU DevKit V1 (30/38 Pinos)',
    subtitle: 'O monstro do IoT: Dual-Core 240MHz com Wi-Fi 802.11 b/g/n, BLE 4.2/5.0 e rádio integrado',
    family: 'esp32',
    pcbType: 'FR-4 Dupla Camada com área de antena sem cobre (Keepout Area)',
    layerCount: 2,
    operatingVoltage: '3.3V DC (NÃO Tolera 5V nos GPIOs!)',
    recommendedInput: '5V DC via Micro-USB ou 5V no pino VIN/5V (LDO interno rebaixa para 3.3V)',
    quiescentCurrent: '~15mA a 50mA ativo; ~10µA a 15µA em Deep Sleep',
    mcuModel: 'Espressif ESP32-D0WDQ6 (SoC) dentro do módulo ESP-WROOM-32',
    coreArch: 'Dual-Core 32-bit Xtensa LX6 @ 240 MHz (até 600 DMIPS) + Coprocessador ULP',
    diagramColor: '#f27d26', // Orange Maker
    summary: 'O ESP32 DevKit reúne em um único módulo o SoC de silício, memória Flash SPI externa de 4MB a 16MB, cristal de 40MHz com capacitores de casamento, filtro balun RF de 50Ω e antena traçada em cobre tipo MIFA, tudo protegido por blindagem metálica contra interferências.',
    powerDistribution: {
      source: 'Micro-USB (5V) ou pino VIN (5V a 9V).',
      protection: 'Diodo Schottky SS14 / B5819W contra corrente reversa.',
      regulation: 'Regulador Linear LDO AMS1117-3.3V ou AP2112K (600mA com excelente rejeição de ruído PSRR e baixa corrente quiescente).',
      filtering: 'Capacitor eletrolítico de tântalo/cerâmico de 10µF a 22µF na saída de 3.3V para suprir o pico de 400mA durante o chaveamento do rádio Wi-Fi.',
    },
    components: [
      {
        id: 'esp-wroom-32',
        name: 'Módulo Blindado ESP-WROOM-32',
        category: 'mcu',
        partNumber: 'ESP-WROOM-32D / ESP32-WROOM-32E (Espressif)',
        role: 'Contém o chip SoC de silício ESP32, a memória Flash SPI, o oscilador de 40MHz e todos os componentes de rádio RF encapsulados sob blindagem metálica.',
        specs: '240 MHz Dual Core • 520 KB SRAM • 448 KB ROM • 4 MB SPI Flash • Wi-Fi 802.11 b/g/n (150 Mbps) • Bluetooth v4.2 BR/EDR & BLE',
        voltage: '3.0V a 3.6V (Típico 3.3V)',
        whyItMatters: 'A blindagem metálica (Metal Shield Can) garante conformidade com FCC/CE/Anatel, bloqueando ruídos eletromagnéticos gerados pela CPU que degradariam o sinal de Wi-Fi.',
        schematicDetail: 'Possui 38 pads castelados soldados na placa base, conectando alimentação, GPIOs, barramento I2C/SPI e antena.',
        commonFailure: 'Brownout Reset (loop de reinicialização constante) caso a alimentação de 3.3V sofra queda abaixo de 2.8V durante a inicialização do rádio Wi-Fi.',
        fixTip: 'Coloque um capacitor eletrolítico de 100µF a 470µF entre os pinos 3V3 e GND da placa para amortecer picos de consumo do rádio.',
        xPercent: 50,
        yPercent: 32,
      },
      {
        id: 'pcb-antenna-mifa',
        name: 'Antena de Traçado PCB (MIFA 2.4 GHz)',
        category: 'rf',
        partNumber: 'Meandered Inverted-F Antenna (Traçado de Cobre em Zig-Zag)',
        role: 'Transmite e recebe ondas eletromagnéticas nas frequências de 2.400 GHz a 2.4835 GHz para Wi-Fi e Bluetooth.',
        specs: 'Ganho aproximado: +2 dBi • Impedância de entrada: 50 Ohms casados com rede LC • Padrão de irradiação omnidirecional',
        voltage: 'Sinais RF de alta frequência (~milivolts)',
        whyItMatters: 'O formato em meandro reduz o comprimento físico da antena de 31mm (quarto de onda em 2.4GHz) para menos de 8mm, cabendo no topo da placa.',
        schematicDetail: 'Deve ficar posicionada SEMPRE para fora da placa de circuito impresso, com área livre de planos de terra (Keepout Area) por baixo.',
        commonFailure: 'Colocar o ESP32 dentro de caixa metálica ou posicionar a antena sobre o plano de terra da protoboard reduz o alcance de 100m para menos de 2 metros!',
        fixTip: 'Nunca cubra a área da antena com cobre, solda, cabos ou caixas metálicas. Se precisar de longo alcance, use a versão com conector IPEX e antena externa dipolar.',
        xPercent: 50,
        yPercent: 8,
      },
      {
        id: 'ams1117-33',
        name: 'Regulador de Tensão LDO (3.3V 800mA/1A)',
        category: 'power',
        partNumber: 'AMS1117-3.3 / ME6211 / AP2112K (SOT-223 / SOT-23-5)',
        role: 'Converte os 5V da porta USB ou do pino VIN para os 3.3V limpos exigidos pelo ESP32 e periféricos.',
        specs: 'Saída fixa 3.3V • Corrente máx: 800mA a 1A • Dropout: 1.1V • Rejeição de ruído PSRR: 60dB',
        voltage: 'Entrada: 4.75V a 12V | Saída: 3.3V ±1.5%',
        whyItMatters: 'O ESP32 consome picos de até 450mA quando transmite pacotes Wi-Fi a +20dBm de potência. Reguladores fracos (como o de 150mA do Arduino Nano) não aguentam e desligam o chip.',
        schematicDetail: 'Alimentado pelo 5V_USB via diodo Schottky e fornece o barramento 3V3 com capacitores de 10µF e 100nF na saída.',
        commonFailure: 'Regulador falsificado ou de baixa qualidade que entra em proteção térmica ao alimentar o ESP32 e sensores ao mesmo tempo.',
        fixTip: 'Em placas de alta qualidade (Adafruit/SparkFun), usa-se o AP2112K que possui dropout minúsculo de 250mV e suporta baterias LiPo de 3.7V.',
        xPercent: 32,
        yPercent: 80,
      },
      {
        id: 'cp2102-ch340c',
        name: 'Ponte USB para UART Serial',
        category: 'usb',
        partNumber: 'Silicon Labs CP2102 (QFN-28) ou WCH CH340C (SOP-16)',
        role: 'Comunica com o computador para transferir firmware e exibir logs no Serial Monitor a velocidades de até 921600 baud ou 2 Mbps.',
        specs: 'Baud rates de 300 bps a 2 Mbps • Suporte completo a linhas de controle de fluxo DTR e RTS',
        voltage: '3.3V / 5.0V USB',
        whyItMatters: 'O CP2102 possui oscilador interno de precisão e excelente estabilidade de gravação em altas velocidades comparado a clones antigos.',
        schematicDetail: 'Pinos TXD e RXD conectados aos pinos GPIO1 (U0TXD) e GPIO3 (U0RXD) do ESP32.',
        commonFailure: 'Pinos GPIO1 ou GPIO3 usados acidentalmente no código para outros sensores, bloqueando a comunicação com a IDE.',
        fixTip: 'Evite conectar circuitos externos aos pinos D1 (TX) e D3 (RX) do ESP32.',
        xPercent: 50,
        yPercent: 82,
      },
      {
        id: 'auto-flash-circuit',
        name: 'Circuito de Auto-Gravação (Transistores DTR/RTS)',
        category: 'interface',
        partNumber: '2x Transistores NPN S8050 / MMBT3904 (Encapsulamento SOT-23)',
        role: 'Controla os pinos EN (Reset) e GPIO0 do ESP32 para colocá-lo automaticamente no modo de gravação (Bootloader ROM) sem exigir que você pressione o botão BOOT com a mão.',
        specs: 'Lógica booleana de chaveamento cruzado entre as linhas DTR e RTS da porta serial',
        voltage: '3.3V',
        whyItMatters: 'Resolve o processo de download de firmware do ESP32, que exige colocar GPIO0 em nível LOW enquanto o pino EN sobe de LOW para HIGH.',
        schematicDetail: 'Coletor de Q1 conectado ao EN, Coletor de Q2 conectado ao GPIO0. Bases acionadas por resistores de 10kΩ a partir de DTR e RTS.',
        commonFailure: 'Erro "Failed to connect to ESP32: Timed out waiting for packet header" em placas sem capacitor de 10µF no pino EN.',
        fixTip: 'Solde um capacitor eletrolítico de 10µF (ou cerâmico de 1µF) entre os pinos EN e GND da placa para estabilizar o timing do auto-flash.',
        xPercent: 68,
        yPercent: 80,
      },
      {
        id: 'spi-flash-memory',
        name: 'Memória Não-Volátil SPI NOR Flash',
        category: 'memory',
        partNumber: 'Winbond W25Q32JVSSIQ (4MB / 32Mbit) ou W25Q128 (16MB)',
        role: 'Armazena permanentemente o bootloader, a tabela de partições, o código compilado do firmware, o sistema de arquivos SPIFFS/LittleFS e credenciais NVS.',
        specs: 'Quad-SPI (QIO) @ 80 MHz • Taxa de transferência até 40 MB/s • Vida útil: 100.000 ciclos de escrita',
        voltage: '3.3V (VCC)',
        whyItMatters: 'O silício do SoC ESP32 não possui memória Flash interna na maioria das versões; ele executa o código diretamente da Flash externa via cache SRAM de alta velocidade.',
        schematicDetail: 'Conectada internamente aos pinos GPIO6 a GPIO11 do ESP32 (por isso esses pinos nunca podem ser usados externamente!).',
        commonFailure: 'Tentar usar os pinos GPIO6-11 da placa faz o ESP32 travar instantaneamente porque corta o acesso à memória de programa.',
        fixTip: 'Nunca conecte fios nos pinos marcados como CLK, SD0, SD1, SD2, SD3, CMD na barra lateral do ESP32.',
        xPercent: 50,
        yPercent: 44,
      },
      {
        id: 'crystal-40mhz',
        name: 'Cristal Oscilador de Alta Precisão (40 MHz)',
        category: 'clock',
        partNumber: 'Cristal de Quartzo 40.000 MHz SMD 3225 (4 Terminais)',
        role: 'Gera a frequência base que o circuito PLL (Phase-Locked Loop) interno do ESP32 multiplica para atingir 80 MHz, 160 MHz ou 240 MHz.',
        specs: '40.000 MHz ±10 ppm • 4 Terminais (2 de sinal + 2 de blindagem aterrada)',
        voltage: 'Níveis de RF ultra-baixos',
        whyItMatters: 'A precisão da sintonia dos canais de Wi-Fi e Bluetooth depende criticamente da estabilidade térmica deste cristal de 40MHz.',
        schematicDetail: 'Fica encapsulado sob a carcaça metálica do módulo com capacitores de sintonia calibrados de fábrica no silício.',
        commonFailure: 'Raríssimo defeito devido à proteção metálica robusta.',
        fixTip: 'Em placas personalizadas, mantenha o cristal a menos de 3mm do SoC com plano de terra contínuo por baixo.',
        xPercent: 40,
        yPercent: 30,
      },
      {
        id: 'en-boot-buttons',
        name: 'Botões Táteis EN (Reset) e BOOT (GPIO0)',
        category: 'interface',
        partNumber: 'Micro Pushbuttons SMD 3x4mm',
        role: 'Permitem reset manual (pino EN) e entrada forçada no modo ROM Download Bootloader (segurando BOOT ao ligar).',
        specs: 'Vida útil > 50.000 acionamentos • Resistores pull-up de 10kΩ internos/externos',
        voltage: '3.3V (GND quando pressionado)',
        whyItMatters: 'Se o auto-flash falhar ou o código travar em loop de kernel panic, segurar o botão BOOT enquanto conecta o cabo força a placa a aguardar novo código.',
        schematicDetail: 'Pressionar EN coloca o pino CHIP_PU em 0V. Pressionar BOOT coloca GPIO0 em 0V.',
        commonFailure: 'Botão amassado ou com oxidação após umidade na bancada.',
        fixTip: 'Para regravar manualmente: segure BOOT, clique em Upload na IDE, quando aparecer "Connecting...", solte o botão BOOT.',
        xPercent: 20,
        yPercent: 92,
      },
    ],
  },
  {
    id: 'raspberry-pi-pico',
    title: 'Raspberry Pi Pico (RP2040)',
    subtitle: 'A revolução do silício da Raspberry Pi: Dual ARM Cortex-M0+ com periféricos PIO exclusivos',
    family: 'pico',
    pcbType: 'FR-4 Dupla Face de alta precisão com furos castelados para solda direta SMD',
    layerCount: 2,
    operatingVoltage: '3.3V DC (Regulado internamente a 1.1V para o Core da CPU)',
    recommendedInput: '1.8V a 5.5V no pino VSYS (Aceita baterias Li-Ion, 3x pilhas AA ou 5V USB)',
    quiescentCurrent: '~18mA em execução normal; ~1.5mA em modo SLEEP; ~0.8mA em DORMANT',
    mcuModel: 'Raspberry Pi RP2040 (Silício proprietário TSMC 40nm)',
    coreArch: 'Dual-Core ARM Cortex-M0+ @ 133 MHz (Overclock estável até 250 MHz) + 8 Máquinas de Estado PIO',
    diagramColor: '#C51A4A', // Raspberry Pink
    summary: 'O Raspberry Pi Pico utiliza um regulador Buck-Boost moderno (RT6150B) que permite operar com qualquer tensão entre 1.8V e 5.5V, dispensando chips conversores USB-Serial dedicados graças ao periférico USB 1.1 nativo embutido no silício do RP2040.',
    powerDistribution: {
      source: 'Micro-USB (5V) ou pino VSYS (1.8V a 5.5V).',
      protection: 'Diodo Schottky de barreira baixa entre VBUS e VSYS.',
      regulation: 'Regulador Chaveado Buck-Boost RT6150B-33GQW (800mA) com eficiência >85% e conversão interna para 1.1V Core LDO.',
      filtering: 'Capacitores cerâmicos multicamada MLCC de alta densidade colocados estrategicamente nos 4 cantos do chip QFN-56.',
    },
    components: [
      {
        id: 'rp2040-mcu',
        name: 'Microcontrolador RP2040 (Silício Raspberry Pi)',
        category: 'mcu',
        partNumber: 'RP2040-B2 (Encapsulamento QFN-56 7x7mm)',
        role: 'Executa programas C/C++ (Pico SDK) e MicroPython, com 2 núcleos ARM Cortex-M0+ e blocos de I/O programável (PIO) que emulam hardware como DVI/VGA, I2S e CAN-Bus.',
        specs: '133 MHz Dual Core • 264 KB SRAM em 6 bancos independentes • 30 GPIOs multifunção • USB 1.1 Host/Device nativo',
        voltage: '3.3V I/O | 1.1V Núcleo Digital (gerado por LDO interno)',
        whyItMatters: 'O bloco PIO (Programmable I/O) permite criar periféricos digitais arbitrários sem gastar ciclos de clock da CPU.',
        schematicDetail: 'Conectado diretamente à Flash QSPI via pinos dedicados e à porta USB com resistores de terminação integrados no silício.',
        commonFailure: 'Curto nos pinos de 3.3V ou injeção de 5V nos GPIOs (o RP2040 NÃO tolera 5V).',
        fixTip: 'Use sempre conversores de nível lógico (Level Shifter) de 3.3V para 5V para conectar módulos de 5V no Pico.',
        xPercent: 50,
        yPercent: 55,
      },
      {
        id: 'buck-boost-rt6150',
        name: 'Regulador Chaveado Buck-Boost (3.3V 800mA)',
        category: 'power',
        partNumber: 'Richtek RT6150B-33GQW (WDFN-10L 3x3mm) + Indutor de 2.2µH',
        role: 'Regula a tensão de saída fixada em 3.3V tanto elevando (Boost) quando a bateria cai para 2V quanto rebaixando (Buck) quando a USB fornece 5V.',
        specs: 'Eficiência até 92% • Entrada 1.8V a 5.5V • Frequência de chaveamento: 1 MHz • Modo PWM/PSM de economia',
        voltage: 'Entrada: 1.8V a 5.5V | Saída: 3.3V ±2%',
        whyItMatters: 'Muito superior aos reguladores lineares AMS1117 que jogam fora energia em calor. Permite que o Pico funcione até o esgotamento total de 2 ou 3 pilhas AA.',
        schematicDetail: 'Acompanhado por um indutor SMD de potência de 2.2µH blindado e capacitores de entrada/saída de 10µF MLCC.',
        commonFailure: 'Danificar o indutor de potência por impacto físico ou solda com temperatura excessiva.',
        fixTip: 'O pino 3V3_EN permite desligar completamente a alimentação da placa para modo de ultra-baixo consumo com relógio externo.',
        xPercent: 30,
        yPercent: 32,
      },
      {
        id: 'winbond-qspi-flash',
        name: 'Memória Flash QSPI (2MB a 16MB)',
        category: 'memory',
        partNumber: 'Winbond W25Q16JVUXIQ (2MB / 16Mbit) em encapsulamento DFN-8',
        role: 'Guarda o código binário UF2, arquivos Python e dados gravados pelo usuário, comunicando a até 133 MHz via Quad-SPI.',
        specs: 'Interface Quad-SPI de 4 bits de dados • Leitura XIP (Execute In Place) direta da Flash com cache de 16KB',
        voltage: '3.3V DC',
        whyItMatters: 'Como o RP2040 não tem Flash embutida no silício, a tecnologia XIP busca as instruções na Flash externa tão rápido que parece memória interna.',
        schematicDetail: 'Conectada às linhas QSPI_CLK, QSPI_CS, QSPI_SD0..3 do microcontrolador.',
        commonFailure: 'Corrupção do sistema de arquivos após desconectar a alimentação durante a gravação de arquivos MicroPython.',
        fixTip: 'Grave o arquivo oficial `flash_nuke.uf2` da Raspberry Pi para zerar completamente a memória e recuperar a placa.',
        xPercent: 50,
        yPercent: 38,
      },
      {
        id: 'bootsel-button',
        name: 'Botão BOOTSEL & Modo Mass Storage',
        category: 'interface',
        partNumber: 'Pushbutton SMD conectado à linha de Chip Select da Flash',
        role: 'Quando pressionado ao plugar na USB, impede a inicialização da Flash e faz a ROM interna do RP2040 montar um Pen Drive virtual (disco RPI-RP2) no PC.',
        specs: 'Gravação por arrastar e soltar (Drag and Drop) de arquivos .UF2 sem precisar instalar drivers de porta COM!',
        voltage: '3.3V',
        whyItMatters: 'Tornou a gravação de microcontroladores tão simples quanto copiar uma música para um pen drive.',
        schematicDetail: 'Aterra o pino QSPI_SS da Flash através de um resistor limitador.',
        commonFailure: 'Pressionar com força excessiva e soltar a carcaça metálica do botão da placa.',
        fixTip: 'Não aperte o botão com canetas pontiagudas; use a ponta do dedo com leveza.',
        xPercent: 50,
        yPercent: 22,
      },
      {
        id: 'crystal-12mhz',
        name: 'Cristal Oscilador Base (12.000 MHz)',
        category: 'clock',
        partNumber: '12.000 MHz SMD 3225 com capacitores de 15pF',
        role: 'Base de tempo para o sintetizador PLL interno do RP2040 que gera os clocks de 48 MHz (USB nativo) e 133 MHz (Core CPU).',
        specs: '12.000 MHz ±30 ppm',
        voltage: 'Oscilação Pierce em 3.3V',
        whyItMatters: 'O periférico USB 1.1 exige tolerância de clock de 0.25% para sincronizar os pacotes de dados sem erros de CRC.',
        schematicDetail: 'Pinos XIN e XOUT do chip RP2040.',
        commonFailure: 'Extremamente raro.',
        fixTip: 'O RP2040 também conta com um oscilador interno em anel (ROSC) que pode ser usado caso o cristal falhe.',
        xPercent: 68,
        yPercent: 55,
      },
      {
        id: 'castellated-holes',
        name: 'Furos Castelados (Castellated Pads)',
        category: 'interface',
        partNumber: 'Pads de borda metalizados em meia-lua (40 pinos 2.54mm)',
        role: 'Permitem usar a placa tanto com barras de pinos para protoboard quanto soldada diretamente como um módulo de superfície (SMD) sobre a sua placa-mãe.',
        specs: 'Banhados a ouro com pitch padrão de 2.54mm (0.1 polegada)',
        voltage: 'Barramento completo',
        whyItMatters: 'Você pode prototipar em protoboard e, quando criar seu produto final, soldar o Pico direto na placa sem conectores altos, reduzindo custos e altura.',
        schematicDetail: 'Trilhas de cobre robustas com tolerância para refluxo de pasta de solda em fornos SMD.',
        commonFailure: 'Puxar fio soldado sem aquecer a solda e arrancar o pad de cobre da placa.',
        fixTip: 'Use ferro de solda com temperatura controlada a 320°C e fluxo de solda para não queimar a máscara de solda verde.',
        xPercent: 8,
        yPercent: 50,
      },
    ],
  },
  {
    id: 'stm32-blue-pill',
    title: 'STM32F103C8T6 "Blue Pill"',
    subtitle: 'A placa industrial econômica de 32-bits ARM Cortex-M3 mais famosa do mundo maker',
    family: 'stm32',
    pcbType: 'FR-4 Dupla Face de baixo custo (Azul clássico) com jumpers de boot amarelos',
    layerCount: 2,
    operatingVoltage: '3.3V DC (Pinos marcados com "FT" toleram 5.0V de entrada)',
    recommendedInput: '5V via Micro-USB ou 5V no pino 5V (LDO interno rebaixa para 3.3V)',
    quiescentCurrent: '~12mA a 30mA ativo; ~3µA em modo Standby (com retenção de RTC)',
    mcuModel: 'STMicroelectronics STM32F103C8T6 (ou clones CS32F103 / GD32F103)',
    coreArch: '32-bit ARM Cortex-M3 @ 72 MHz com controlador de interrupções NVIC e DMA de 7 canais',
    diagramColor: '#002B49', // ST Deep Navy
    summary: 'A Blue Pill é amplamente usada em instrumentação e máquinas CNC. Possui cristais duplos (um de 8MHz para a CPU e outro de 32.768kHz para o relógio de tempo real RTC com bateria externa de backup), porta de depuração SWD de 4 pinos e jumpers de configuração BOOT0/BOOT1.',
    powerDistribution: {
      source: 'Micro-USB (5V) ou pino 5V externo.',
      protection: 'Diodo de proteção de entrada.',
      regulation: 'Regulador Linear LDO RT9193-33 ou XC6206 (3.3V 300mA com baixa corrente de repouso).',
      filtering: 'Capacitores cerâmicos de 100nF distribuídos em todos os pares de pinos VDD/VSS do encapsulamento LQFP-48.',
    },
    components: [
      {
        id: 'stm32f103-mcu',
        name: 'Microcontrolador ARM Cortex-M3',
        category: 'mcu',
        partNumber: 'STM32F103C8T6 (Encapsulamento LQFP-48 7x7mm)',
        role: 'Executa programas C/C++ (STM32CubeIDE / Keil / Arduino Core) com barramento industrial avançado, DMA de 7 canais, 2 ADCs de 12-bits a 1 Msps e 3 portas UART.',
        specs: '72 MHz ARM Cortex-M3 • 64 KB (ou 128KB) Flash • 20 KB SRAM • 37 GPIOs (a maioria 5V tolerant)',
        voltage: '2.0V a 3.6V (Típico 3.3V)',
        whyItMatters: 'O controlador DMA transfere dados entre periféricos (como ADC e SPI) direto para a memória RAM sem gastar 1 ciclo de processador.',
        schematicDetail: 'Conectado a todos os pinos periféricos, barramento SWD e cristais de 8MHz e 32.768kHz.',
        commonFailure: 'Comprar placas com clones não-oficiais (CS32F103 ou CKS32F103) que exigem trocar o Device ID no gravador ST-Link.',
        fixTip: 'No OpenOCD ou STM32CubeProgrammer, altere o CPUTAPID de `0x1ba01477` para `0x2ba01477` caso detecte clone.',
        xPercent: 50,
        yPercent: 55,
      },
      {
        id: 'crystal-8mhz',
        name: 'Cristal Oscilador de Alta Velocidade (HSE 8 MHz)',
        category: 'clock',
        partNumber: '8.000 MHz Cristal Tubular/HC-49S com capacitores de 20pF',
        role: 'Gera a referência para o PLL interno que multiplica o clock por 9 vezes para atingir os 72 MHz nominais de operação.',
        specs: '8.000 MHz ±20 ppm',
        voltage: 'Níveis de oscilação senoidal em 3.3V',
        whyItMatters: 'Garante que os temporizadores avançados de controle de motores (TIM1) e o barramento CAN operem com precisão de microssegundos.',
        schematicDetail: 'Conectado aos pinos OSC_IN (pino 5) e OSC_OUT (pino 6) do LQFP-48.',
        commonFailure: 'Solda frouxa no encapsulamento cilíndrico metálico após vibrações mecânicas.',
        fixTip: 'Ressolde com fluxo no terminal inferior do cristal caso a placa não responda.',
        xPercent: 68,
        yPercent: 35,
      },
      {
        id: 'rtc-crystal-32k',
        name: 'Cristal de Baixa Velocidade RTC (LSE 32.768 kHz)',
        category: 'clock',
        partNumber: '32.768 kHz Cristal tipo Garfo de Sintonia (Tuning Fork) 2x6mm',
        role: 'Alimenta o contador do Relógio de Tempo Real (RTC) interno para manter horas, minutos, segundos e calendário operando mesmo quando a placa é desligada.',
        specs: '32.768 kHz (= 2^15 Hz) • Capacitância de carga de 6pF a 12pF',
        voltage: 'Pino VBAT com bateria externa tipo moeda de 3V (CR2032)',
        whyItMatters: 'Como 32768 é exatamente 2 elevado a 15, um simples divisor binário de 15 bits gera um pulso perfeito de 1 Hertz (1 segundo) consumindo apenas 1 microampere!',
        schematicDetail: 'Conectado aos pinos PC14 e PC15 do STM32 e alimentado pelo pino VBAT.',
        commonFailure: 'Ruído de acoplamento caso linhas de sinal de alta frequência passem perto das trilhas do cristal.',
        fixTip: 'Mantenha as trilhas do cristal isoladas com anel de guarda aterrado no PCB.',
        xPercent: 32,
        yPercent: 35,
      },
      {
        id: 'boot-jumpers',
        name: 'Jumpers de Seleção de Boot (BOOT0 e BOOT1)',
        category: 'interface',
        partNumber: '2x Barras de 3 Pinos com Shunts Plásticos Amarelos',
        role: 'Configuram onde o processador vai buscar a primeira instrução de código ao ser ligado (Memória Flash principal, ROM Bootloader serial ou SRAM).',
        specs: 'BOOT0=0 / BOOT1=0: Executa Firmware da Flash (Uso Normal) | BOOT0=1 / BOOT1=0: Modo Bootloader UART (Gravação Serial)',
        voltage: '3.3V / GND',
        whyItMatters: 'Permite desbrickar ou gravar a placa usando apenas um conversor USB-Serial comum (FTDI/CH340) conectado aos pinos PA9 (TX) e PA10 (RX) sem gravador ST-Link.',
        schematicDetail: 'Conectados a resistores pull-down de 10kΩ comutando os pinos BOOT0 e BOOT1 para 3.3V ou GND.',
        commonFailure: 'Esquecer o jumper BOOT0 na posição "1" após gravar: a placa não roda o código novo ao ser reiniciada.',
        fixTip: 'Retorne sempre o jumper BOOT0 para a posição "0" (GND) para inicialização autônoma do programa gravado.',
        xPercent: 50,
        yPercent: 18,
      },
      {
        id: 'usb-pullup-resistor',
        name: 'Resistor de Pull-up da USB D+ (Bug Histórico dos 1.5kΩ)',
        category: 'passive',
        partNumber: 'Resistor SMD de Pull-up na linha USB D+ (R10 na placa)',
        role: 'Sinaliza para o computador que há um dispositivo USB Full Speed (12 Mbps) conectado na porta.',
        specs: 'Padrão exigido pela especificação USB: 1.5 kΩ ligado ao 3.3V | Bug clássico: placas chinesas vêm com 10 kΩ ou 4.7 kΩ incorretos!',
        voltage: '3.3V',
        whyItMatters: 'Com resistor de 10kΩ em vez de 1.5kΩ, o computador não detecta o dispositivo USB nativo e exibe o erro "Dispositivo USB não reconhecido" no Windows.',
        schematicDetail: 'Conectado entre o pino PA12 (USB D+) e o barramento de 3.3V.',
        commonFailure: 'Erro de reconhecimento de USB no STM32duino.',
        fixTip: 'Verifique se o resistor R10 marcado como "103" (10kΩ) está presente. Substitua por um resistor de 1.5kΩ (marcado "152") para consertar o USB nativo.',
        xPercent: 25,
        yPercent: 82,
      },
      {
        id: 'swd-header',
        name: 'Conector de Gravação & Debug SWD (Serial Wire Debug)',
        category: 'interface',
        partNumber: 'Barra de 4 pinos: 3.3V, SWDIO, SWCLK, GND',
        role: 'Interface padrão da ARM para gravação ultrarrápida e depuração em tempo real (breakpoints, leitura de registradores e inspeção de memória passo a passo).',
        specs: 'Protocolo ARM SWD de 2 vias (SWDIO dados bidirecional + SWCLK clock de até 10 MHz)',
        voltage: '3.3V e GND',
        whyItMatters: 'Permite depurar código linha por linha direto no silício com um gravador ST-Link V2 de R$ 20, sem gastar memória Flash com bootloaders pesados.',
        schematicDetail: 'Pinos dedicados PA13 (SWDIO) e PA14 (SWCLK) com resistores pull-up/pull-down internos.',
        commonFailure: 'Ligar o pino 3.3V do ST-Link junto com o cabo USB conectado na placa (dupla alimentação de fontes não casadas).',
        fixTip: 'Ao usar o ST-Link, conecte apenas SWDIO, SWCLK e GND caso a placa já esteja alimentada pelo cabo USB.',
        xPercent: 50,
        yPercent: 94,
      },
    ],
  },
];

export const ELECTRONICS_ENCYCLOPEDIA: ElectronicsEncyclopediaCategory[] = [
  {
    id: 'power-management',
    title: 'Alimentação, LDOs & Reguladores de Tensão',
    iconName: 'Zap',
    shortDesc: 'A espinha dorsal de qualquer circuito: como tensões são rebaixadas, protegidas e filtradas sem queimar seus componentes.',
    heroColor: 'from-amber-500/20 to-orange-500/20',
    articles: [
      {
        id: 'linear-ldo',
        title: 'Reguladores Lineares LDO (AMS1117, LM7805, AP2112K)',
        subtitle: 'Como funcionam os rebaixadores contínuos e por que eles esquentam',
        theory: `Um regulador linear (LDO - Low Dropout) atua como um resistor variável eletrônico controlado por um transistor de passagem interno (geralmente BJT NPN ou MOSFET Canal P). Uma referência interna de bandgap (1.25V) compara a tensão de saída através de um divisor resistivo de realimentação com um amplificador de erro.
        
A dissipação de potência térmica obedece à equação elementar:
P_dissipação = (V_entrada - V_saída) * I_carga + (V_entrada * I_quiescente)

Exemplo Real de Perigo:
Se você alimentar um Arduino com 12V no Jack P4 e puxar 400mA no pino 5V:
P = (12V - 5V) * 0.4A = 2.8 Watts!
Como a resistência térmica (R_θJA) de um encapsulamento SOT-223 é de aproximadamente 90°C/W em placa padrão:
Aumento de Temperatura ΔT = 2.8W * 90°C/W = +252°C acima da temperatura ambiente! O regulador entrará em proteção térmica ou queimará instantaneamente.`,
        internalCircuit: 'Referência Bandgap (1.25V) → Amplificador Operacional de Erro → Transistor de Passagem de Potência (Pass Element) → Divisor Resistivo de Feedback (R1/R2) → Proteção contra Sobrecarga Térmica (Thermal Shutdown).',
        keyParameters: {
          'Dropout Voltage (V_drop)': 'Diferença mínima entre entrada e saída para manter regulação (AMS1117 = 1.1V; AP2112K = 0.25V; LM7805 = 2.0V)',
          'Corrente Máxima (I_out)': 'Capacidade máxima de corrente contínua (AMS1117 = 800mA a 1A)',
          'PSRR (Power Supply Rejection Ratio)': 'Capacidade de atenuar ondulações e ruídos da fonte (típico 60dB a 75dB)',
          'Quiescent Current (I_q)': 'Corrente que o próprio regulador consome para funcionar (AMS1117 ~ 5mA; AP2112K ~ 55µA; ME6211 ~ 25µA)',
        },
        realWorldExamples: [
          'AMS1117-5.0 no Arduino Uno R3',
          'AMS1117-3.3 no ESP32 DevKit V1 clone',
          'AP2112K-3.3 nas placas Adafruit Feather e SparkFun ESP32',
          'LP2985-3.3 no Arduino Mega para geração do barramento 3.3V',
        ],
        circuitDiagramAscii: `
  VIN (7V - 12V) ──┬──────[ REGULADOR LDO AMS1117 ]──────┬── VOUT (5.0V / 3.3V)
                   │             [ SOT-223 ]             │
                ┌──┴──┐                               ┌──┴──┐
                │ C_in│ 10µF - 47µF                   │C_out│ 10µF - 100µF
                │     │ (Eletrolítico/Tântalo)        │     │ (Baixa ESR)
                └──┬──┘                               └──┬──┘
                   │                                     │
  GND ─────────────┴─────────────────────────────────────┴── GND
        `,
        troubleshootingSymptoms: [
          'Placa reinicia sozinha ao acionar Wi-Fi ou motores (queda por dropout excessivo).',
          'Regulador pelando ao toque (mais de 70°C) indica VIN muito alto ou excesso de carga.',
          'Saída de 3.3V medindo 4.2V ou 5.0V: o LDO entrou em curto catastrófico e queimou o microcontrolador a jusante!',
        ],
        proTips: [
          'Para alimentar circuitos com baterias de lítio de 3.7V, NUNCA use o AMS1117 (seu dropout de 1.1V exige pelo menos 4.4V na entrada para dar 3.3V). Use o AP2112K ou XC6206.',
          'Sempre coloque o capacitor de saída com baixa ESR recomendado no datasheet; sem ele, LDOs podem entrar em auto-oscilação de alta frequência.',
        ],
      },
      {
        id: 'buck-converters',
        title: 'Reguladores Chaveados Step-Down (Buck Converters)',
        subtitle: 'Alta eficiência (>90%) para IoT alimentado por bateria e placas modernas',
        theory: `Diferente dos LDOs que queimam a diferença de tensão em calor puro, o regulador chaveado (Buck) liga e desliga um transistor MOSFET em altíssima frequência (500 kHz a 2 MHz). A energia é armazenada temporariamente no campo magnético de um indutor de potência e filtrada por capacitores cerâmicos.
        
A eficiência típica varia entre 85% e 96%:
Eficiência = P_saída / P_entrada = (V_out * I_out) / (V_in * I_in)

Se você rebaixar 12V para 3.3V puxando 1A com um conversor Buck (90% eficiência):
Potência de saída = 3.3W
Potência consumida da fonte = 3.3W / 0.90 = 3.66W
Corrente puxada da fonte de 12V = 3.66W / 12V = apenas 305mA!
O circuito gera apenas 0.36W de calor (quase frio ao toque).`,
        internalCircuit: 'Gerador PWM de Alta Frequência → Driver de Gate → MOSFET High-Side + MOSFET Low-Side Síncrono → Indutor de Potência SMD → Capacitor de Filtro de Saída → Amplificador de Feedback.',
        keyParameters: {
          'Frequência de Chaveamento': 'Geralmente 1.0 MHz a 2.4 MHz (frequências maiores permitem indutores fisicamente menores)',
          'Ripple de Saída (V_ripple)': 'Ondulação residual de chaveamento (típico 10mV a 30mV)',
          'Indutância Recomendada': 'Normalmente entre 1.0µH e 4.7µH blindados',
        },
        realWorldExamples: [
          'RT6150B Buck-Boost no Raspberry Pi Pico',
          'MP2307 / MP1584 nos módulos conversores Step-Down de bancada',
          'SY8089 nos módulos ESP32-S3 de alto desempenho',
        ],
        troubleshootingSymptoms: [
          'Ruído audível (zumbido agudo em bobina mal impregnada sob carga pulsante).',
          'Ruído no conversor ADC analógico provocado pelo chaveamento de alta frequência.',
        ],
        proTips: [
          'Em projetos de áudio de alta fidelidade ou sensores analógicos de eletrocardiograma (ECG), adicione uma conta de ferrite (Ferrite Bead) e um capacitor de 100nF após o conversor Buck para filtrar o ruído de chaveamento.',
        ],
      },
      {
        id: 'protection-devices',
        title: 'Diodos de Proteção, Diodos Schottky & Fusíveis Polyfuse',
        subtitle: 'Os guardiões invisíveis que salvam sua placa de inversões e curto-circuitos',
        theory: `Diodos em placas de desenvolvimento cumprem duas funções críticas:
1. Bloqueio de Tensão Reversa: Se você inverter os fios (+) e (-) de uma bateria de 12V no conector, um diodo em série (como o M7 ou SS14) impede que a corrente circule no sentido inverso, bloqueando a destruição de todos os chips.
2. Isolamento de Fontes Concorrentes (OR-ing): Diodos Schottky (como o SS14 ou B5819W) têm queda direta ultra-baixa (V_F ≈ 0.25V a 0.35V comparado a 0.7V dos diodos de silício comuns), permitindo plugar USB e fonte externa ao mesmo tempo sem que uma empurre corrente para dentro da outra.

Fusível Polímero Ressetável (PPTC):
Feito de matriz polimérica preenchida com partículas microscópicas de carbono condutivo. Em temperatura normal, a resistência é ínfima (< 0.2Ω). Em caso de curto-circuito, o calor gerado por I²R expande o polímero amorfo, separando as partículas de carbono e aumentando a resistência para milhares de Ohms, desarmando o circuito. Ao remover o curto, o fusível esfria e volta ao normal sozinho!`,
        internalCircuit: 'Diodo Schottky em antiparalelo ou série + Fusível PPTC SMD na linha VBUS de 5V da porta USB.',
        keyParameters: {
          'V_F (Forward Voltage)': '0.25V - 0.35V no SS14 (Schottky) vs 0.7V - 1.1V no M7 (1N4007 SMD)',
          'Trip Current do PTC': 'Corrente em que o fusível abre (típico 500mA na linha USB)',
          'Hold Current do PTC': 'Corrente máxima que o fusível conduz continuamente sem desarmar (típico 250mA a 300mA)',
        },
        realWorldExamples: [
          'Diodo SS14 na entrada de 5V do ESP32',
          'Fusível PTC Bourns MF-MSMF050 no Arduino Uno',
          'Diodos de supressão ESD (TVS Arrays USBLC6-2SC6) nos pinos D+ e D- da USB',
        ],
        troubleshootingSymptoms: [
          'Placa não liga pela USB mas liga por fonte externa: o fusível PTC ou diodo de entrada abriram.',
          'Queda excessiva de tensão na linha de 5V (medindo 4.3V em vez de 4.9V): diodo retificador comum usado no lugar de um Schottky.',
        ],
        proTips: [
          'Ao projetar placas, prefira sempre diodos Schottky da série SS14 (1A 40V) ou SS34 (3A 40V) em encapsulamento SMA/SMB devido à baixíssima queda de tensão.',
        ],
      },
    ],
  },
  {
    id: 'mcu-silicon-memory',
    title: 'Microcontroladores, SoCs & Memórias',
    iconName: 'Cpu',
    shortDesc: 'Anatomia do silício: como os registradores, memórias Flash NOR, SRAM e barramentos QSPI executam o seu código.',
    heroColor: 'from-blue-500/20 to-cyan-500/20',
    articles: [
      {
        id: 'mcu-die-architecture',
        title: 'Anatomia do Die de Silício: Flash vs SRAM vs EEPROM',
        subtitle: 'Para onde vai cada byte do seu programa quando você clica em Compilar',
        theory: `Um microcontrolador integra em uma única pastilha de silício monocristalino (Die):
1. Núcleo de Processamento (ALU + Registradores + Decodificador de Instruções): Realiza cálculos lógicos e aritméticos a cada pulso de clock.
2. Memória Flash NOR (Não-Volátil): Armazena o código de máquina compilado (.hex / .bin) e tabelas constantes (PROGMEM). Mantém os dados mesmo sem energia por mais de 20 anos. Organizada em blocos de setores de 4KB.
3. Memória SRAM (Static RAM - Volátil): Células de 6 transistores (6T) ultra-rápidas que guardam variáveis de tempo de execução, a pilha de chamadas de funções (Call Stack) e o Heap de alocação dinâmica. Perde tudo ao desligar a energia.
4. Memória EEPROM / NVS (Não-Volátil de Acesso por Byte): Guarda configurações pequenas (senhas Wi-Fi, calibrações) que podem ser lidas e gravadas byte a byte sem apagar setores inteiros. Suporta cerca de 100.000 a 1.000.000 de ciclos de escrita.`,
        internalCircuit: 'Barramento de Endereços + Barramento de Dados + Unidade de Gerenciamento de Memória (MMU/MPU) + Controlador de Interrupções Vetorizadas (NVIC).',
        keyParameters: {
          'Flash Memory': 'ATmega328P: 32 KB | ESP32: 4 MB a 16 MB | RP2040: 2 MB a 16 MB | STM32F103: 64 KB a 128 KB',
          'SRAM': 'ATmega328P: 2 KB | ESP32: 520 KB | RP2040: 264 KB | STM32F103: 20 KB',
          'Tempo de Acesso à SRAM': '1 ciclo de clock (< 5 nanosegundos no ESP32 / RP2040)',
          'Consumo Dinâmico da CPU': '~0.1 mA/MHz a 0.5 mA/MHz dependendo da litografia do silício',
        },
        realWorldExamples: [
          'Stack Overflow no Arduino Uno quando variáveis locais consomem mais de 2048 bytes de RAM.',
          'Armazenamento de credenciais de rede na partição NVS (Non-Volatile Storage) do ESP32.',
        ],
        troubleshootingSymptoms: [
          'Arduino reinicia aleatoriamente quando você usa muitas variáveis de texto String(): estouro de SRAM colidindo com o Stack!',
          'Variável gravada com EEPROM.write() não persiste se a gravação não for finalizada antes de cortar a força.',
        ],
        proTips: [
          'No Arduino Uno, sempre envolva textos fixos com a macro F(), ex: Serial.println(F("Texto na Flash")); para não gastar a preciosa SRAM de 2KB!',
        ],
      },
      {
        id: 'spi-nor-flash-qspi',
        title: 'Memória Externa Quad-SPI Flash (W25Q32 / W25Q128) & PSRAM',
        subtitle: 'Como o ESP32 e o RP2040 executam programas armazenados fora do chip principal',
        theory: `Microcontroladores modernos como o ESP32 e o RP2040 usam a técnica XIP (Execute In Place). Em vez de embutir 4MB de Flash dentro do chip (o que encareceria a pastilha de silício), eles usam um chip dedicado de memória Flash SPI rápida ao lado do processador.
        
Modos de Barramento SPI:
- Standard SPI: 1 via de dados serial (MOSI/MISO) → 1 bit por ciclo de clock.
- Dual SPI (DIO): 2 vias de dados bidirecionais → 2 bits por ciclo.
- Quad SPI (QIO): 4 vias de dados simultâneas (IO0, IO1, IO2, IO3) a 80 MHz → 320 Megabits por segundo (40 MB/s)!
        
O controlador de cache interno do SoC mantém as instruções mais recentes em SRAM ultra-rápida. Quando há um "Cache Miss", ele busca o bloco na Flash QSPI via DMA em fração de microsegundo.

PSRAM (Pseudo-Static RAM):
Utilizada no ESP32-WROVER e ESP32-S3 para adicionar 8MB de memória RAM externa, fundamental para rodar modelos de Inteligência Artificial TinyML, decodificar imagens de câmeras OV2640 (ESP32-CAM) e armazenar buffers de áudio MP3/FLAC.`,
        internalCircuit: 'Linhas de barramento QSPI_CLK, QSPI_CS, QSPI_D0, QSPI_D1, QSPI_D2, QSPI_D3 conectando o SoC diretamente à memória Flash Winbond W25Qxx.',
        keyParameters: {
          'Frequência de Barramento QSPI': '40 MHz a 120 MHz',
          'Taxa de Transferência Máxima': 'Até 60 MB/s em Quad-SPI DDR',
          'Vida Útil de Escrita da Flash': '100.000 ciclos de gravação por setor',
        },
        realWorldExamples: [
          'Chip Winbond W25Q32JVSSIQ (4MB) no módulo ESP-WROOM-32',
          'Chip Winbond W25Q16JV (2MB) no Raspberry Pi Pico',
          'Chip PSRAM APMemory APS6404L de 8MB no ESP32-CAM',
        ],
        troubleshootingSymptoms: [
          'Ao conectar sensores nos pinos GPIO6, 7, 8, 9, 10 ou 11 do ESP32, a placa trava e entra em "Guru Meditation Error (LoadStoreError)" porque esses pinos são usados pelo barramento Flash!',
        ],
        proTips: [
          'Nunca use os pinos centrais marcados com CLK/SD0/SD1/SD2/SD3 no ESP32; eles são exclusivos do barramento SPI Flash.',
        ],
      },
    ],
  },
  {
    id: 'clock-timing',
    title: 'Osciladores, Cristais de Quartzo & RTCs',
    iconName: 'Clock',
    shortDesc: 'A pulsação do circuito: o efeito piezoelétrico, ressonância mecânica e como timers mantêm a sincronia de nanossegundos.',
    heroColor: 'from-emerald-500/20 to-teal-500/20',
    articles: [
      {
        id: 'quartz-crystal-piezo',
        title: 'Cristais de Quartzo Fundamentais (16MHz, 40MHz, 12MHz, 8MHz)',
        subtitle: 'O efeito piezoelétrico gerando estabilidade de frequência de partes por milhão (PPM)',
        theory: `O cristal de quartzo é uma lâmina milimetricamente lapidada de dióxido de silício (SiO2). Ao aplicar uma tensão elétrica em suas faces metalizadas, ele se deforma mecanicamente; ao soltar, ele vibra em uma frequência de ressonância natural exata e gera uma tensão elétrica alternada de volta (efeito piezoelétrico inverso).

Circuito Oscilador Pierce:
Composto por um inversor lógico CMOS interno ao microcontrolador, um resistor de realimentação de alta resistência (1MΩ a 10MΩ) e dois capacitores de carga externos (C1 e C2, tipicamente 18pF a 22pF).

Cálculo da Capacitância de Carga dos Capacitores:
C_L = (C1 * C2) / (C1 + C2) + C_parasita_da_placa

Se o datasheet do cristal exigir C_L = 18pF e a placa tiver ~4pF de capacitância parasita:
(C * C) / (2 * C) = 18pF - 4pF = 14pF  ==>  C / 2 = 14pF  ==>  C1 = C2 = 28pF (usar 27pF ou 22pF padrão).`,
        internalCircuit: 'Inversor Lógico CMOS (Pinos XTAL1 / XTAL2) + Resistor de Bias RF + Cristal de Quartzo em paralelo + Capacitores C1 e C2 aterrados no GND analógico.',
        keyParameters: {
          'Tolerância de Frequência': '±10 ppm a ±30 ppm (0.001% a 0.003% de desvio)',
          'Estabilidade Térmica': 'Curva parabólica de temperatura entre -40°C e +85°C',
          'Capacitância de Carga (C_L)': 'Geralmente 12pF, 18pF ou 20pF',
        },
        realWorldExamples: [
          'Cristal de 16.000 MHz no ATmega328P (Arduino Uno)',
          'Cristal de 40.000 MHz no ESP-WROOM-32 (ESP32)',
          'Cristal de 12.000 MHz no Raspberry Pi Pico (RP2040)',
          'Cristal de 8.000 MHz na Blue Pill (STM32F103)',
        ],
        troubleshootingSymptoms: [
          'Monitor Serial exibindo caracteres estranhos / corrompidos (baud rate fora de sintonia por cristal inadequado ou capacitor de carga incorreto).',
          'Microcontrolador não liga e não responde ao gravador: cristal parado.',
        ],
        proTips: [
          'Em PCBs de alta frequência, as trilhas que conectam o cristal aos pinos da CPU devem ser as mais curtas possíveis (< 5mm) e cercadas por um anel de plano de terra para não captar ruídos de chaveamento digital.',
        ],
      },
      {
        id: 'rtc-32768-crystal',
        title: 'Cristais RTC de 32.768 kHz (Tuning Fork)',
        subtitle: 'A mágica da matemática binária (2^15) para relógios de tempo real de ultra-baixo consumo',
        theory: `Por que a frequência de 32.768 kHz é o padrão mundial para todos os relógios de pulso, computadores e microcontroladores?
        
A resposta está na base 2:
2^15 = 32.768!
        
Isso significa que você precisa de apenas uma cadeia de 15 flip-flops binários em cascata (contadores divisores por 2). A cada 32.768 oscilações do cristal, o último estágio transiciona exatamente 1 vez por segundo (1.000000 Hz)!
        
Além disso, operar em 32.768 kHz consome uma quantidade minúscula de energia: menos de 1 microampere (1 µA), permitindo que uma simples bateria moeda CR2032 de 220mAh mantenha o relógio interno do STM32 ou ESP32 funcionando por mais de 10 anos ininterruptos!`,
        internalCircuit: 'Oscilador de Baixa Potência (LSE) + Bateria de Backup no pino VBAT + Divisor de 15 bits + Registradores de Segundos/Minutos/Horas/Data.',
        keyParameters: {
          'Frequência': 'Exatamente 32.768 kHz (32.768 vibrações por segundo)',
          'Corrente de Operação': '0.5 µA a 1.2 µA',
          'Formato Mecânico': 'Cilindro metálico 2x6mm ou encapsulamento cerâmico SMD 3215',
        },
        realWorldExamples: [
          'Cristal tubular de 32.768 kHz na placa STM32 Blue Pill',
          'Módulos de relógio externo DS3231 e DS1307',
          'Pinos XTAL_32K_P / XTAL_32K_N no ESP32 para Deep Sleep timer',
        ],
        troubleshootingSymptoms: [
          'Relógio de tempo real adiantando ou atrasando vários minutos por semana: capacitância de carga incorreta ou cristal de baixa qualidade térmica.',
        ],
        proTips: [
          'Para aplicações que exigem precisão absoluta de tempo sem conexão à internet (NTP), use o chip DS3231 (TCXO), que possui um sensor de temperatura interno que compensa a frequência do cristal em tempo real.',
        ],
      },
    ],
  },
  {
    id: 'usb-serial-communication',
    title: 'Interfaces USB-Serial & Circuitos de Gravação',
    iconName: 'Cable',
    shortDesc: 'Como os chips conversores transformam os pacotes USB do PC em sinais UART e como o auto-reset aciona o bootloader.',
    heroColor: 'from-purple-500/20 to-pink-500/20',
    articles: [
      {
        id: 'usb-uart-bridges',
        title: 'Conversores USB-Serial (CH340, CP2102, FT232RL, 16U2)',
        subtitle: 'Comparativo técnico entre os chips de comunicação que ligam o computador à placa',
        theory: `Microcontroladores clássicos conversam usando o protocolo UART (Universal Asynchronous Receiver-Transmitter), que envia pulsos de 0V e 5V/3.3V em duas linhas (TX e RX). Já os computadores modernos só possuem portas USB, que transmitem dados em alta velocidade de forma diferencial (D+ e D-) encapsulados em pacotes de protocolo complexos.
        
A ponte USB-UART é um circuito integrado dedicado que:
1. Apresenta-se para o Sistema Operacional como uma "Porta Serial Virtual" (Virtual COM Port / VCP).
2. Converte os pacotes de dados USB em bytes seriais no nível lógico da placa.
3. Controla linhas de handshaking (DTR, RTS, CTS, DSR) para gerenciar o auto-reset.`,
        internalCircuit: 'Transceiver USB Físico + Buffer FIFO de Recepção/Transmissão (128 a 512 bytes) + Controlador UART com Gerador de Baud Rate + Regulador Interno de 3.3V.',
        keyParameters: {
          'CH340G / CH340C': 'Econômico, onipresente em placas clones. O modelo CH340C tem oscilador interno embutido.',
          'CP2102 / CP2104': 'Fabricado pela Silicon Labs. Excelente estabilidade, oscilador interno de cristal calibrado, suporta até 2 Mbps.',
          'FT232RL': 'Padrão industrial da FTDI com EEPROM interna para gravar PID/VID e número de série customizado.',
          'ATmega16U2': 'Microcontrolador programável no Arduino Uno R3; permite trocar o firmware para emular teclado/mouse HID.',
        },
        realWorldExamples: [
          'CH340C no ESP32 DevKit V1 clone',
          'CP2102 no NodeMCU ESP8266 oficial',
          'ATmega16U2 no Arduino Uno R3 original',
        ],
        troubleshootingSymptoms: [
          'Porta COM não aparece no Gerenciador de Dispositivos: cabo USB defeituoso (cabo só de carga que não tem os fios D+ e D-) ou falta do driver CH341SER.',
          'Erro "avrdude: ser_open(): can\'t open device": porta COM ocupada por outro programa (ex: Cura, repetier ou outro Serial Monitor aberto).',
        ],
        proTips: [
          'Tenha certeza de testar seu cabo USB: mais de 60% dos cabos que acompanham caixas de som e fones de ouvido possuem apenas os fios de alimentação (VBUS e GND) e não têm as vias de dados!',
        ],
      },
      {
        id: 'auto-reset-transistor-logic',
        title: 'Circuito de Auto-Reset & Auto-Flash Transistorizado',
        subtitle: 'Como o DTR do Arduino e os transistores cruzados do ESP32 reiniciam o chip no momento certo',
        theory: `Sem auto-reset, você teria que pressionar o botão RESET da placa com a mão na fração de segundo exata em que a IDE termina de compilar e começa a enviar o firmware.

No Arduino (Circuito Diferenciador RC):
A linha DTR da USB fica em nível alto (HIGH). Quando a IDE abre a porta serial, o driver puxa DTR para nível baixo (LOW). O capacitor de 100nF em série com o pino RESET transmite essa transição brusca como um pulso negativo curto de 0V, reiniciando o ATmega328P e dando a partida no Optiboot Bootloader.

No ESP32 (Circuito de Transistores Cruzados DTR/RTS):
O ESP32 exige duas condições para entrar em modo de gravação:
1. Pino GPIO0 deve ser mantido em nível LOW (0V).
2. Pino EN (Reset) deve receber um pulso de reset (LOW seguido de HIGH).
        
Dois transistores NPN (Q1 e Q2, ex: S8050 / MMBT3904) realizam uma lógica de chaveamento cruzado controlada pelas linhas DTR e RTS do conversor serial:
- Quando RTS=0 e DTR=1 ==> GPIO0 vai para LOW
- Quando RTS=1 e DTR=0 ==> EN vai para LOW (Reset)
Isso permite que a ferramenta esptool.py comande o reset e o modo bootloader via software de forma transparente!`,
        internalCircuit: 'Transistores Q1 e Q2 em configuração coletor aberto com resistores de base de 10kΩ conectados a DTR e RTS.',
        keyParameters: {
          'Capacitor de Auto-Reset': '100nF cerâmico (C_DTR)',
          'Resistor de Pull-Up do Reset': '10 kΩ ao VCC',
          'Transistores de Auto-Flash': 'MMBT3904 / S8050 / MMBT2222 SMD',
        },
        realWorldExamples: [
          'Capacitor C5 no esquema oficial do Arduino Uno R3',
          'Transistores Q1 e Q2 no esquema de referência NodeMCU ESP32',
        ],
        troubleshootingSymptoms: [
          'ESP32 não grava e reporta "A fatal error occurred: Failed to connect to ESP32": o capacitor de 10µF no pino EN está ausente ou o transistor de auto-flash está com atraso de subida.',
        ],
        proTips: [
          'Se o seu ESP32 der erro de conexão durante o upload, solde um capacitor de 10µF entre os pinos EN e GND da placa. Isso corrige o atraso de subida do pino EN e faz o auto-flash funcionar 100% das vezes!',
        ],
      },
    ],
  },
  {
    id: 'rf-wireless-antennas',
    title: 'Rádio Frequência (RF), Wi-Fi & Antenas PCB',
    iconName: 'Wifi',
    shortDesc: 'Casamento de impedância a 50 Ohms, antenas MIFA traçadas em cobre, filtros balun e blindagens metálicas.',
    heroColor: 'from-sky-500/20 to-blue-500/20',
    articles: [
      {
        id: 'mifa-pcb-antennas',
        title: 'Antenas de Traçado PCB MIFA (Meandered Inverted-F Antenna)',
        subtitle: 'Como um traçado em ziguezague no cobre da placa transmite ondas eletromagnéticas a 2.4 GHz',
        theory: `A frequência de 2.4 GHz usada por Wi-Fi 802.11 b/g/n e Bluetooth tem um comprimento de onda (λ) no ar de:
λ = c / f = (300.000.000 m/s) / (2.400.000.000 Hz) = 0.125 metros = 12.5 cm

Uma antena monopolo clássica de quarto de onda (λ/4) precisaria ter:
Comprimento = 12.5 cm / 4 ≈ 3.12 cm (31.2 mm).

Uma haste de 3.1cm é grande demais para caber no módulo minúsculo do ESP32. Por isso, os engenheiros de RF criaram a antena MIFA:
1. O condutor de 31mm é dobrado em meandros (ziguezague) no topo da placa de fibra FR-4, reduzindo seu comprimento físico para menos de 7mm!
2. O dielétrico do substrato de fibra de vidro (constante dielétrica ε_r ≈ 4.4) reduz a velocidade de propagação, encurtando ainda mais o comprimento elétrico necessário.
3. Uma linha de derivação para o plano de terra (Inverted-F) cria uma indutância paralela que cancela a capacitância parasita, casando a impedância de entrada perfeitamente em 50 Ohms.`,
        internalCircuit: 'Pino LNA_IN / PA_OUT do SoC → Rede de Casamento de Impedância LC (Indutor 1.8nH + Capacitor 1.2pF) → Antena MIFA com Keepout de Terra.',
        keyParameters: {
          'Frequência Central': '2.442 GHz (Canal 7 do Wi-Fi)',
          'Impedância Característica': '50 Ohms (Z0 = 50 Ω)',
          'Perda de Retorno (S11)': '< -10 dB (menos de 10% da potência é refletida de volta)',
          'Ganho Máximo': '+2.0 dBi omnidirecional',
        },
        realWorldExamples: [
          'Antena traçada em cobre no topo do módulo ESP-WROOM-32',
          'Antena no Raspberry Pi Pico W',
          'Módulos NRF24L01 de 2.4GHz',
        ],
        troubleshootingSymptoms: [
          'Alcance do Wi-Fi do ESP32 caindo para menos de 3 metros quando instalado dentro de caixa plástica colado em uma bateria ou placa de circuito.',
          'Potência de transmissão fraca ou desconexões constantes em ambientes industriais.',
        ],
        proTips: [
          'Regra de Ouro do Layout de RF: NUNCA coloque planos de cobre, pilhas, fios, sensores ou caixas metálicas por baixo ou ao lado da área da antena do ESP32. A área sob a antena deve ser "Keepout" (cobre completamente removido em todas as camadas).',
        ],
      },
    ],
  },
  {
    id: 'passives-pcb-anatomy',
    title: 'Componentes Passivos, Filtros & Anatomia do PCB',
    iconName: 'Layers',
    shortDesc: 'Resistores pull-up/pull-down, capacitores MLCC de desacoplamento, contas de ferrite, substrato FR-4 e planos de terra.',
    heroColor: 'from-emerald-500/20 to-green-500/20',
    articles: [
      {
        id: 'decoupling-capacitors-mlcc',
        title: 'Capacitores Cerâmicos MLCC (100nF) & Desacoplamento de Ruído',
        subtitle: 'Por que cada circuito integrado exige um capacitor de 100nF colado aos pinos de alimentação',
        theory: `Quando um processador de 32-bits comuta milhares de transistores internos de LOW para HIGH simultaneamente, ele puxa um pico brutal de corrente em frações de picossegundo (di/dt astronômico).

Mesmo uma trilha de cobre de apenas 1 centímetro no PCB possui uma indutância parasita intrínseca (L ≈ 5nH a 10nH).
Pela Lei de Faraday-Lenz:
Queda de Tensão Indutiva V_ruído = L * (di / dt)

Se o di/dt for elevado, a tensão na linha de alimentação despenca momentaneamente de 3.3V para 2.5V (Voltage Sag), causando travamento imediato da CPU (Kernel Panic / Reset).

O capacitor cerâmico multicamada SMD (MLCC) de 100nF (0.1µF) possui baixíssima resistência série equivalente (ESR < 0.05Ω) e baixíssima indutância parasita (ESL). Ele atua como um reservatório local de elétrons instantâneo, fornecendo a corrente de alta frequência antes que a trilha de alimentação sinta a queda.`,
        internalCircuit: 'Capacitor Cerâmico 100nF X7R SMD 0805 ou 0603 soldado diretamente entre o pino VDD e o pino GND com via para o plano de terra.',
        keyParameters: {
          'Valor Padrão': '100 nF (0.1 µF = 104)',
          'Dielétrico Recomendado': 'X7R ou X5R (estáveis com variação de temperatura e tensão contínua)',
          'Frequência de Auto-Ressonância (SRF)': 'Entre 10 MHz e 30 MHz para 100nF SMD 0603',
        },
        realWorldExamples: [
          'Capacitores C1, C2, C3, C4 ao redor do microcontrolador ATmega328P',
          'Capacitores nos 4 pares de pinos VDD do STM32F103',
        ],
        troubleshootingSymptoms: [
          'Microcontrolador trava ou reinicia aleatoriamente quando um pino digital aciona um LED ou quando o PWM comuta.',
          'Leituras analógicas do ADC com ruído oscilante de dezenas de contagens.',
        ],
        proTips: [
          'Coloque SEMPRE o capacitor de 100nF o mais próximo fisicamente possível dos pinos VCC/GND do chip (menos de 2mm). Colocar o capacitor longe na placa anula quase todo o seu efeito protetor devido à indutância da trilha intermediária!',
        ],
      },
      {
        id: 'pullup-pulldown-resistors',
        title: 'Resistores Pull-up, Pull-down & Amortecimento em Série',
        subtitle: 'Eliminando estados lógicos flutuantes (High-Z) e reflexões de alta velocidade',
        theory: `Uma porta de entrada de um microcontrolador baseada em transistores MOSFET (CMOS) possui uma impedância de entrada gigantesca (mais de 100 Megaohms). Se você deixar um pino de entrada desconectado ("flutuando"), ele age como uma minúscula antena que capta ondas de rádio, ruído eletrostático da sua mão e o campo de 60Hz da rede elétrica da tomada, oscilando loucamente entre 0 e 1.

Resistor Pull-up (10 kΩ):
Conecta o pino ao VCC (5V ou 3.3V). Quando o botão não está pressionado, o pino é puxado com segurança para nível HIGH. Ao pressionar o botão para o GND, a corrente consumida é minúscula:
I = VCC / R = 5V / 10.000Ω = apenas 0.5 mA!

Resistores de Amortecimento em Série (Series Damping 22Ω - 33Ω):
Nas linhas de dados USB de alta velocidade (D+ e D-), a transição rápida dos pulsos gera reflexão de sinal nas pontas do cabo. Resistores de 22Ω a 33Ω casam a impedância da saída do chip com a impedância característica do cabo USB (90Ω diferencial), amortecendo o overshoot e eliminando erros de comunicação.`,
        internalCircuit: 'Pino de Entrada CMOS ← Resistor de 10kΩ conectado ao VCC (Pull-up) ou ao GND (Pull-down) + Botão comutador.',
        keyParameters: {
          'Pull-up de Reset': '10 kΩ (equilíbrio ideal entre consumo baixo e imunidade a ruído)',
          'Pull-up de Barramento I2C (SDA/SCL)': '4.7 kΩ para 100 kHz (Standard Mode) ou 2.2 kΩ para 400 kHz (Fast Mode)',
          'Resistores de Amortecimento USB': '22 Ω a 33 Ω com 1% de precisão',
        },
        realWorldExamples: [
          'Resistor R1 de 10kΩ no pino RESET do Arduino Uno',
          'Resistores de 22Ω nas linhas D+ e D- da porta USB',
          'Resistores de 4.7kΩ nos módulos sensores I2C (BMP280, MPU6050)',
        ],
        troubleshootingSymptoms: [
          'Botão digital lendo "pressionado" aleatoriamente sem ninguém encostar: falta de resistor pull-up/pull-down (pino em estado flutuante).',
          'Barramento I2C travando em `Wire.endTransmission()`: ausência de resistores de pull-up nas linhas SDA e SCL.',
        ],
        proTips: [
          'Você pode ativar o resistor de pull-up interno do microcontrolador diretamente no código usando `pinMode(PINO, INPUT_PULLUP);`, dispensando o resistor físico na protoboard!',
        ],
      },
      {
        id: 'pcb-stackup-fr4',
        title: 'Anatomia Física do PCB: Substrato FR-4, Planos de Terra & Vias',
        subtitle: 'Como a placa de circuito impresso é fabricada e por que o plano de terra contínuo é essencial',
        theory: `Uma placa de circuito impresso (PCB) de desenvolvimento é composta por camadas prensadas a quente:
1. Substrato FR-4 (Flame Retardant 4): Placa rígida de tecido de fibra de vidro entrelaçada impregnada com resina epóxi antichamas (espessura padrão de 1.6mm).
2. Folhas de Cobre (Copper Foil): Camadas condutoras laminadas em cima e embaixo, com espessura padrão de 1 oz/ft² (35 micrômetros) ou 2 oz/ft² (70 micrômetros para alta corrente).
3. Máscara de Solda (Solder Mask): Camada de polímero isolante (verde, azul, preta, vermelha) que cobre as trilhas para impedir oxidação do cobre e curtos durante a soldagem.
4. Serigrafia (Silkscreen): Tinta branca de alta durabilidade impressa com os nomes dos pinos (D13, GND, 5V), logotipos e contornos dos componentes.

A Importância Sagrada do Plano de Terra (Ground Plane):
Em placas de 2 ou 4 camadas, a camada inferior (ou intermediária) é mantida quase 100% preenchida com cobre conectado ao GND.
Isso cria um caminho de retorno de corrente de baixíssima impedância logo abaixo de cada trilha de sinal, confinando o campo eletromagnético (Loop de Corrente Mínimo) e blindando o circuito contra interferências e emissões de RF.`,
        internalCircuit: 'Empilhamento físico: Top Silkscreen → Top Solder Mask → Top Copper (1oz) → FR-4 Core (1.5mm) → Bottom Copper Ground Plane (1oz) → Bottom Solder Mask → Bottom Silkscreen.',
        keyParameters: {
          'Constante Dielétrica do FR-4 (ε_r)': 'Aproximadamente 4.2 a 4.5 a 1 GHz',
          'Espessura do Cobre (1 oz)': '35 µm (suporta ~1A por mm de largura de trilha com aquecimento de 10°C)',
          'Tensão de Ruptura Dielétrica': '> 20 kV/mm',
        },
        realWorldExamples: [
          'Placa azul clássica de 2 camadas do Arduino Uno',
          'Placa preta fosca com acabamento ENIG (ouro químico) do ESP32 DevKit',
        ],
        troubleshootingSymptoms: [
          'Trilha de cobre torrada ou descolando do FR-4: passagem de corrente muito superior à espessura calculada da trilha.',
        ],
        proTips: [
          'Vias Térmicas (Thermal Vias): Ao soldar reguladores LDO ou transistores SMD, coloque pequenas vias metalizadas debaixo do pad de cobre do componente para conduzir o calor para o plano de terra da face oposta da placa.',
        ],
      },
    ],
  },
];

export const BOARD_TROUBLESHOOTING_GUIDE = [
  {
    id: 'fried-ldo',
    title: 'Regulador AMS1117 Queimado / Superaquecendo',
    symptoms: 'A placa esquenta muito perto do conector Jack P4, cheira a queimado ou a tensão medida no pino 5V/3.3V está em 0V ou >6V.',
    cause: 'Alimentação com tensão superior a 12V no Jack P4 enquanto muitos periféricos (servos, relés, telas) puxavam corrente da placa.',
    repairSteps: [
      'Desconecte imediatamente a alimentação externa.',
      'Meça a resistência entre o pino de saída do LDO e o GND com o multímetro na escala de continuidade/diodo. Se apitar (0 Ohms), o LDO está em curto.',
      'Dessolde o chip SOT-223 com soprador térmico a 350°C ou ferro de solda com malha dessoldadora.',
      'Substitua por um novo AMS1117-5.0 ou AMS1117-3.3.',
      'Alimente a placa primeiro pela porta USB para verificar se o microcontrolador principal sobreviveu.',
    ],
  },
  {
    id: 'esp32-brownout',
    title: 'ESP32 em Loop de Brownout Reset',
    symptoms: 'O Monitor Serial exibe repetidamente: `rst:0x10 (RTCWDT_RTC_RESET)` ou `Brownout detector was triggered`. O ESP32 reinicia sem parar ao tentar conectar no Wi-Fi.',
    cause: 'Queda brusca na tensão de 3.3V provocada pelo pico de corrente de 400mA que o amplificador de potência RF puxa no momento da transmissão dos pacotes Wi-Fi.',
    repairSteps: [
      'Troque o cabo USB por um cabo de menor comprimento e maior bitola de cobre (24 AWG ou 22 AWG).',
      'Conecte a placa diretamente a uma porta USB traseira da placa-mãe do PC ou a uma fonte de 5V 2A externa.',
      'Solde um capacitor eletrolítico de 100µF a 470µF (10V ou 16V) diretamente entre os pinos 3V3 e GND do ESP32.',
    ],
  },
  {
    id: 'ch340-com-not-detected',
    title: 'Porta COM não Reconhecida / "Dispositivo USB Desconhecido"',
    symptoms: 'Ao plugar o cabo USB, a IDE não lista nenhuma porta serial e o Windows emite som de erro ou não detecta nada.',
    cause: 'Cabo USB defeituoso (apenas de carga), falta de driver do CH340/CP2102 ou fusível PTC de 500mA aberto por curto-circuito prévio.',
    repairSteps: [
      'Teste com outro cabo USB comprovadamente capaz de transferir dados.',
      'Instale o pacote de drivers oficiais WCH CH341SER (para placas com CH340) ou Silicon Labs CP210x VCP Drivers.',
      'Verifique se o LED "ON" / "PWR" da placa acende. Se não acender, meça a tensão no fusível PTC SMD perto do conector USB.',
    ],
  },
  {
    id: 'esp32-timeout-boot',
    title: 'Erro "Failed to connect to ESP32: Timed out waiting for packet header"',
    symptoms: 'A IDE compila o código com sucesso, mas ao iniciar a gravação, o esptool fica exibindo `Connecting........_____.....` até dar erro de timeout.',
    cause: 'O circuito de auto-flash não conseguiu manter o pino GPIO0 em LOW durante a borda de subida do pino EN (Reset).',
    repairSteps: [
      'Solução Imediata: Mantenha o botão físico "BOOT" pressionado na placa assim que a IDE exibir `Connecting...` e solte assim que começar a barra de progresso em porcentagem.',
      'Solução Definitiva de Hardware: Solde um capacitor cerâmico de 10µF (ou eletrolítico de 10µF) entre o pino EN e o pino GND do ESP32.',
    ],
  },
];
