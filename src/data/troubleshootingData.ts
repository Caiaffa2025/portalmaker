import { TroubleshootingIssue } from '../types';

export const TROUBLESHOOTING_DATA: TroubleshootingIssue[] = [
  {
    id: 'err-esp32-upload-timeout',
    title: 'ESP32: "Failed to connect to ESP32: Timed out waiting for packet header"',
    boardOrTopic: 'ESP32 & Conectividade USB',
    severity: 'Crítico',
    symptom: 'Ao clicar em Carregar na Arduino IDE, a barra de progresso mostra "Connecting........____...." e termina com erro de timeout.',
    rootCauses: [
      'O ESP32 não entrou no modo de gravação (Bootloader Mode) automaticamente devido a um capacitor ausente no circuito de auto-reset do pino EN.',
      'Cabo USB é apenas de carregamento (não tem as linhas de dados D+ e D-).',
      'Driver do chip USB (CH340, CP2102 ou FTDI) não instalado no computador.',
      'Porta COM errada selecionada na IDE.',
    ],
    solutions: [
      {
        step: '1. O Macete do Botão BOOT',
        detail: 'Quando a IDE exibir "Connecting........", segure o botão físico BOOT (ou IO0) na placa do ESP32 por 2 segundos e solte. O upload iniciará imediatamente.',
      },
      {
        step: '2. Correção de Hardware Definitiva',
        detail: 'Solde um pequeno capacitor eletrolítico de 10µF (ou cerâmico de 1µF) entre o pino EN (Reset) e o pino GND. Isso estabiliza o timing de reset automático para sempre!',
      },
      {
        step: '3. Teste o Cabo USB',
        detail: 'Troque por um cabo USB de boa qualidade com fios de dados reais. Ao plugar, certifique-se de ouvir o som de dispositivo conectado no sistema operacional.',
      },
    ],
  },
  {
    id: 'err-esp32-brownout',
    title: 'ESP32: "Brownout detector was triggered" (Reset Espontâneo)',
    boardOrTopic: 'Alimentação & Consumo',
    severity: 'Crítico',
    symptom: 'O ESP32 funciona por alguns instantes, mas quando tenta ligar o Wi-Fi ou acionar um relé/servo, ele reinicia em loop exibindo "Brownout detector was triggered" no Serial Monitor.',
    rootCauses: [
      'A fonte USB ou a porta do computador não consegue suprir os picos instantâneos de corrente de até 350mA exigidos pelo rádio Wi-Fi na inicialização.',
      'Cabo USB fino com queda excessiva de tensão resistiva.',
      'Falta de capacitores de desacoplamento nas linhas de alimentação 3.3V.',
    ],
    solutions: [
      {
        step: '1. Adicione Capacitor de Desacoplamento',
        detail: 'Coloque um capacitor eletrolítico de 470µF a 1000µF (10V ou 16V) direto nos terminais 3V3 e GND da sua protoboard para agir como um "tanque" de energia nos picos.',
      },
      {
        step: '2. Alimente por Fonte Externa Dedicada',
        detail: 'Use uma fonte externa regulada de 5V 2A conectada no pino VIN, ou utilize um hub USB energizado externamente.',
      },
      {
        step: '3. Alimentação de Cargas em Separado',
        detail: 'NUNCA alimente bobinas de relé, fitas de LED ou servomotores pelo pino 3.3V do ESP32. Alimente-os em 5V com os GNDs interligados.',
      },
    ],
  },
  {
    id: 'err-led-burn',
    title: 'LED Queimado ou Superaquecido (Sem Resistor Limitador)',
    boardOrTopic: 'Eletrônica Básica',
    severity: 'Crítico',
    symptom: 'O LED dá um clarão intenso e apaga para sempre, ou fica quente e o pino do Arduino deixa de funcionar.',
    rootCauses: [
      'Ligação direta do LED no pino de 5V ou 3.3V sem resistor limitador de corrente (Current-Limiting Resistor).',
      'LEDs têm resistência interna quase nula quando conduzem (diodo em polarização direta), causando corrente de curto-circuito que excede os 20mA máximos por pino.',
    ],
    solutions: [
      {
        step: '1. Use a Lei de Ohm para Calcular o Resistor',
        detail: 'Fórmula: R = (Vfonte - Vled) / Iled. Para 5V e LED vermelho padrão (2.0V, 15mA): R = (5.0 - 2.0) / 0.015 = 200Ω (use resistor comercial padrão de 220Ω ou 330Ω).',
      },
      {
        step: '2. Identifique os Terminais Corretos',
        detail: 'Terminal longo = Ânodo (+ Positivo, vai no pino do microcontrolador com resistor). Terminal curto com chanfro no encapsulamento = Cátodo (- Negativo, vai no GND).',
      },
    ],
  },
  {
    id: 'err-i2c-scanner-blank',
    title: 'Display I2C (LCD/OLED) Fica em Branco ou Exibe Quadrados Pretos',
    boardOrTopic: 'Barramento I2C & Displays',
    severity: 'Moderado',
    symptom: 'A tela acende a luz de fundo, mas não escreve nenhuma letra, ou exibe apenas blocos retangulares cheios na linha superior.',
    rootCauses: [
      'Endereço I2C incorreto no código (ex: usando 0x27 quando a placa é 0x3F ou vice-versa).',
      'Potenciômetro de contraste no verso do display descalibrado.',
      'Fios SDA e SCL invertidos.',
      'Falta de resistores de pull-up no barramento I2C.',
    ],
    solutions: [
      {
        step: '1. Ajuste o Trimpot Azul de Contraste',
        detail: 'Com o display ligado, pegue uma chave de fenda pequena e gire o potenciômetro azul na parte de trás do módulo I2C até as letras aparecerem nítidas.',
      },
      {
        step: '2. Rode o Código "I2C Scanner"',
        detail: 'Carregue um sketch de I2C Scanner para escanear o barramento e descobrir o endereço hexadecimal exato (disponível na aba de Calculadoras desta plataforma).',
      },
      {
        step: '3. Verifique a Pinagem I2C Correta',
        detail: 'Arduino Uno/Nano: SDA no pino A4, SCL no pino A5. ESP32: SDA no GPIO 21, SCL no GPIO 22.',
      },
    ],
  },
  {
    id: 'err-servo-jitter',
    title: 'Servomotor Tremendo (Jitter) ou Arduino Reiniciando ao Mover',
    boardOrTopic: 'Motores & Indução Eletromagnética',
    severity: 'Moderado',
    symptom: 'O servomotor vibra sem parar na posição de repouso ou a placa Arduino reinicia toda vez que o servo recebe comando para girar.',
    rootCauses: [
      'Picos de corrente de partida do motor (stall current) de até 1A derrubam a linha de alimentação do Arduino.',
      'Ruído elétrico induzido pelas escovas do motor de volta no circuito lógico.',
    ],
    solutions: [
      {
        step: '1. Fonte Externa com Terra Comum (Common Ground)',
        detail: 'Alimente o servo com uma fonte de 5V externa (ou pack de pilhas). Conecte o fio preto do servo no GND da fonte e OBRIGATORIAMENTE conecte o GND da fonte ao GND do Arduino!',
      },
      {
        step: '2. Chame `servo.detach()` quando Parado',
        detail: 'Se o servo não precisa segurar carga mecânica constante, use `meuServo.detach()` após a rotação para cessar os pulsos PWM e eliminar a vibração.',
      },
    ],
  },
  {
    id: 'err-floating-input',
    title: 'Botão / Pino Digital com Leitura Fantasma (Pino Flutuante / Floating Pin)',
    boardOrTopic: 'Entradas Digitais',
    severity: 'Moderado',
    symptom: 'O `digitalRead(pino)` fica alternando aleatoriamente entre 0 e 1 quando você apenas aproxima a mão da protoboard sem sequer tocar no botão.',
    rootCauses: [
      'Pino digital deixado em alta impedância sem referência de nível lógico fixo (antena eletrostática).',
      'Configurado apenas como `pinMode(pino, INPUT)` sem resistor de Pull-Up ou Pull-Down.',
    ],
    solutions: [
      {
        step: '1. Ative o Resistor Interno no Código',
        detail: 'Use `pinMode(pinoBotao, INPUT_PULLUP)`. Ligue um lado do botão no pino e o outro lado direto no GND. Quando o botão for pressionado, a leitura será LOW (0). Quando solto, será HIGH (1).',
      },
      {
        step: '2. Adicione Debounce por Software',
        detail: 'Contatos mecânicos vibram por ~10 a 20 milissegundos ao serem pressionados. Adicione uma verificação de tempo com `millis()` para ignorar repiques falsos.',
      },
    ],
  },
];
