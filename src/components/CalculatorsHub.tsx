import React, { useState } from 'react';
import { 
  Calculator, 
  Zap, 
  BatteryCharging, 
  Cpu, 
  Copy, 
  Check, 
  Flame,
  Layers,
  ArrowRight
} from 'lucide-react';

export const CalculatorsHub: React.FC = () => {
  const [activeCalc, setActiveCalc] = useState<'led' | 'divider' | 'battery' | 'i2c'>('led');

  // LED Resistor State
  const [supplyVoltage, setSupplyVoltage] = useState<number>(5.0);
  const [ledColor, setLedColor] = useState<string>('red');
  const [ledCurrentMa, setLedCurrentMa] = useState<number>(15);

  const LED_PRESETS: Record<string, { name: string; vf: number; hex: string }> = {
    red: { name: 'Vermelho / Laranja', vf: 2.0, hex: '#ef4444' },
    yellow: { name: 'Amarelo', vf: 2.1, hex: '#eab308' },
    green: { name: 'Verde Padrão', vf: 2.2, hex: '#22c55e' },
    blue: { name: 'Azul Alto Brilho', vf: 3.2, hex: '#3b82f6' },
    white: { name: 'Branco Frio/Quente', vf: 3.2, hex: '#f8fafc' },
    uv: { name: 'UV / Ultravioleta', vf: 3.4, hex: '#a855f7' },
  };

  const currentLedVf = LED_PRESETS[ledColor]?.vf || 2.0;
  const rawResistance = Math.max(0, (supplyVoltage - currentLedVf) / (ledCurrentMa / 1000));
  const ledPowerWatts = (supplyVoltage - currentLedVf) * (ledCurrentMa / 1000);

  // Find standard E24 resistor approximation
  const E24_VALUES = [
    10, 11, 12, 13, 15, 16, 18, 20, 22, 24, 27, 30, 33, 36, 39, 43, 47, 51, 56, 62, 68, 75, 82, 91,
    100, 120, 150, 180, 200, 220, 240, 270, 300, 330, 360, 390, 430, 470, 510, 560, 620, 680, 750, 820, 910,
    1000, 1200, 1500, 1800, 2200, 3300, 4700, 10000
  ];
  const nearestResistor = E24_VALUES.reduce((prev, curr) => 
    Math.abs(curr - rawResistance) < Math.abs(prev - rawResistance) ? curr : prev
  , 220);

  // Voltage Divider State
  const [vIn, setVIn] = useState<number>(5.0);
  const [r1, setR1] = useState<number>(1000); // 1k
  const [r2, setR2] = useState<number>(2000); // 2k
  const vOut = (vIn * r2) / (r1 + r2);

  // Battery Deep Sleep Estimator State
  const [batteryMah, setBatteryMah] = useState<number>(2600);
  const [awakeCurrentMa, setAwakeCurrentMa] = useState<number>(140);
  const [awakeTimeSec, setAwakeTimeSec] = useState<number>(3);
  const [sleepCurrentUa, setSleepCurrentUa] = useState<number>(15);
  const [sleepTimeMin, setSleepTimeMin] = useState<number>(60);

  const cycleTimeSec = awakeTimeSec + sleepTimeMin * 60;
  const avgCurrentMa = ((awakeCurrentMa * awakeTimeSec) + ((sleepCurrentUa / 1000) * (sleepTimeMin * 60))) / cycleTimeSec;
  const totalHours = batteryMah / avgCurrentMa;
  const totalDays = totalHours / 24;
  const totalMonths = totalDays / 30.4;

  // I2C Scanner Code
  const [copiedI2C, setCopiedI2C] = useState(false);
  const i2cScannerCode = `/*
 * Scanner Universal de Barramento I2C
 * Descobre endereços de LCDs, BMP280, MPU6050, OLEDs, etc.
 * Plataforma Mundo Maker
 */

#include <Wire.h>

void setup() {
  // Para ESP32: Wire.begin(21, 22);
  // Para Arduino Uno/Nano: Wire.begin();
  Wire.begin();
  Serial.begin(115200);
  while (!Serial); // Aguarda conexão Serial
  Serial.println("\\n--- SCANNER I2C MUNDO MAKER ---");
}

void loop() {
  byte error, address;
  int nDevices = 0;

  Serial.println("Escaneando barramento I2C...");

  for (address = 1; address < 127; address++) {
    Wire.beginTransmission(address);
    error = Wire.endTransmission();

    if (error == 0) {
      Serial.print("Dispositivo I2C encontrado no endereco 0x");
      if (address < 16) Serial.print("0");
      Serial.print(address, HEX);
      Serial.print(" (");
      
      // Identificadores comuns
      if (address == 0x27 || address == 0x3F) Serial.print("Geralmente Display LCD 16x2 I2C");
      else if (address == 0x3C || address == 0x3D) Serial.print("Geralmente Display OLED SSD1306");
      else if (address == 0x68) Serial.print("Geralmente MPU6050 ou RTC DS3231");
      else if (address == 0x76 || address == 0x77) Serial.print("Geralmente BMP280 / BME280");
      else Serial.print("Modulo Customizado");
      
      Serial.println(")");
      nDevices++;
    } else if (error == 4) {
      Serial.print("Erro desconhecido no endereco 0x");
      if (address < 16) Serial.print("0");
      Serial.println(address, HEX);
    }
  }

  if (nDevices == 0) {
    Serial.println("Nenhum dispositivo I2C encontrado! Verifique VCC, GND, SDA e SCL.\\n");
  } else {
    Serial.println("Varredura concluida.\\n");
  }

  delay(5000); // Repete a cada 5 segundos
}`;

  return (
    <div className="space-y-8 animate-fadeIn w-full max-w-full overflow-hidden min-w-0">
      {/* Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#1a1a1a] via-[#121212] to-[#0a0a0a] border border-[#333333] p-5 sm:p-8 shadow-2xl">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#151515] border border-[#f27d26]/40 text-[#f27d26] text-[10px] font-bold uppercase tracking-widest mb-4">
            <Calculator className="w-3.5 h-3.5" />
            Ferramentas Práticas de Cálculo
          </div>
          <h1 className="text-2xl sm:text-4xl font-light text-white tracking-tight">
            Calculadoras Maker de <span className="font-bold italic text-[#f27d26]">Bancada</span>
          </h1>
          <p className="mt-3 text-[#999999] text-xs sm:text-base leading-relaxed">
            Elimine o chute: calcule resistores exatos para LEDs, dimensionadores de divisor de tensão 5V para 3.3V, estimativa real de meses de autonomia com ESP32 em Deep Sleep e gerador de I2C Scanner.
          </p>
        </div>
      </div>

      {/* Calculator Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-2 border-b border-[#222222] w-full max-w-full">
        {[
          { id: 'led', label: '1. Resistor para LED & Lei de Ohm', icon: <Zap className="w-4 h-4 shrink-0" /> },
          { id: 'divider', label: '2. Divisor de Tensão (5V -> 3.3V)', icon: <Layers className="w-4 h-4 shrink-0" /> },
          { id: 'battery', label: '3. Autonomia de Bateria (Deep Sleep)', icon: <BatteryCharging className="w-4 h-4 shrink-0" /> },
          { id: 'i2c', label: '4. I2C Scanner Generator', icon: <Cpu className="w-4 h-4 shrink-0" /> },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveCalc(tab.id as any)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 ${
              activeCalc === tab.id
                ? 'bg-[#f27d26] text-black shadow-md shadow-[#f27d26]/20'
                : 'bg-[#111111] text-[#888888] hover:text-white hover:bg-[#151515] border border-[#222222]'
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* CALC 1: LED RESISTOR */}
      {activeCalc === 'led' && (
        <div className="rounded-2xl bg-[#0a0a0a] border border-[#222222] p-4 sm:p-6 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 min-w-0 max-w-full overflow-hidden">
          <div className="lg:col-span-6 space-y-4 min-w-0 max-w-full">
            <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <Zap className="w-5 h-5 text-[#f27d26]" />
              Calculadora de Resistor Limitador para LED
            </h3>
            <p className="text-xs text-[#888888] leading-relaxed">
              Fórmula da Lei de Ohm: <code className="text-[#f27d26] font-mono">R = (Vfonte - Vled) / Iled</code>
            </p>

            <div className="space-y-4 pt-2">
              {/* Supply Voltage */}
              <div>
                <label className="text-xs font-bold text-[#cccccc] block mb-1">
                  Tensão da Fonte (Vfonte): <strong className="text-[#f27d26]">{supplyVoltage.toFixed(1)}V</strong>
                </label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {[3.3, 5.0, 9.0, 12.0].map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setSupplyVoltage(v)}
                      className={`px-3 py-1 text-xs rounded-lg font-semibold border transition-all ${
                        supplyVoltage === v
                          ? 'bg-[#f27d26] text-black font-bold border-[#f27d26]'
                          : 'bg-[#111111] text-[#888888] border-[#222222] hover:text-white'
                      }`}
                    >
                      {v}V {v === 5 ? '(Arduino)' : v === 3.3 ? '(ESP32)' : ''}
                    </button>
                  ))}
                </div>
                <input
                  type="range"
                  min="2"
                  max="24"
                  step="0.1"
                  value={supplyVoltage}
                  onChange={(e) => setSupplyVoltage(parseFloat(e.target.value))}
                  className="w-full accent-[#f27d26]"
                />
              </div>

              {/* LED Color Selection */}
              <div>
                <label className="text-xs font-bold text-[#cccccc] block mb-1.5">
                  Cor do LED (Define a Queda de Tensão Vf):
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {Object.entries(LED_PRESETS).map(([key, item]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setLedColor(key)}
                      className={`p-2.5 rounded-xl border text-xs font-bold text-left flex items-center gap-2 transition-all ${
                        ledColor === key
                          ? 'border-[#f27d26] bg-[#151515] text-white shadow-md'
                          : 'border-[#222222] bg-[#0d0d0d] text-[#888888] hover:border-[#333333]'
                      }`}
                    >
                      <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: item.hex }} />
                      <div className="truncate">
                        <div>{item.name}</div>
                        <div className="text-[10px] text-[#666666] font-normal">Vf: {item.vf}V</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Current */}
              <div>
                <label className="text-xs font-bold text-[#cccccc] block mb-1">
                  Corrente Desejada (Iled): <strong className="text-[#f27d26]">{ledCurrentMa} mA</strong>
                </label>
                <input
                  type="range"
                  min="5"
                  max="30"
                  step="1"
                  value={ledCurrentMa}
                  onChange={(e) => setLedCurrentMa(parseInt(e.target.value))}
                  className="w-full accent-[#f27d26]"
                />
                <div className="flex justify-between text-[10px] text-[#666666] mt-1">
                  <span>5mA (Econômico)</span>
                  <span>15mA (Brilho Padrão)</span>
                  <span>25mA (Máximo seguro)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Results Box */}
          <div className="lg:col-span-6 flex flex-col justify-between p-5 sm:p-6 bg-[#050505] rounded-2xl border border-[#222222]">
            <div>
              <span className="text-xs uppercase tracking-wider font-bold text-[#777777] block mb-3">
                Resultado do Cálculo
              </span>

              <div className="space-y-4">
                <div className="p-4 bg-[#111111] rounded-xl border border-[#222222]">
                  <span className="text-xs text-[#777777] block">Resistência Teórica Exata:</span>
                  <span className="text-2xl sm:text-3xl font-black text-[#f27d26] font-mono">
                    {rawResistance.toFixed(1)} Ω
                  </span>
                </div>

                <div className="p-4 bg-emerald-950/20 rounded-xl border border-emerald-500/30">
                  <span className="text-xs text-emerald-400 font-bold block">Resistor Comercial Mais Próximo (Série E24):</span>
                  <span className="text-3xl sm:text-4xl font-black text-emerald-300 font-mono">
                    {nearestResistor} Ω
                  </span>
                  <span className="text-xs text-[#777777] block mt-1">
                    (Potência dissipada: {(ledPowerWatts * 1000).toFixed(1)} mW — use resistor de 1/4W padrão)
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 rounded-xl bg-[#111111] border border-[#222222] text-xs text-[#cccccc] leading-relaxed">
              <strong className="text-[#f27d26] block mb-1">Como ligar fisicamente:</strong>
              Conecte o resistor de {nearestResistor}Ω em série com o terminal longo (Ânodo) do LED e ligue ao pino digital do microcontrolador. O terminal chanfrado (Cátodo) vai ao GND.
            </div>
          </div>
        </div>
      )}

      {/* CALC 2: VOLTAGE DIVIDER */}
      {activeCalc === 'divider' && (
        <div className="rounded-2xl bg-[#0a0a0a] border border-[#222222] p-5 sm:p-6 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          <div className="lg:col-span-6 space-y-4">
            <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <Layers className="w-5 h-5 text-cyan-400" />
              Calculadora de Divisor de Tensão (Voltage Divider)
            </h3>
            <p className="text-xs text-[#888888] leading-relaxed">
              Ideal para converter sinais de 5V (como Echo do HC-SR04) para 3.3V seguros para o ESP32 ou Raspberry Pi.
              Fórmula: <code className="text-cyan-400 font-mono">Vout = Vin × (R2 / (R1 + R2))</code>
            </p>

            <div className="space-y-4 pt-2">
              <div>
                <label className="text-xs font-bold text-[#cccccc] block mb-1">
                  Tensão de Entrada (Vin): <strong className="text-cyan-400">{vIn.toFixed(1)} V</strong>
                </label>
                <input
                  type="range"
                  min="1"
                  max="24"
                  step="0.5"
                  value={vIn}
                  onChange={(e) => setVIn(parseFloat(e.target.value))}
                  className="w-full accent-cyan-400"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#cccccc] block mb-1">
                  Resistor Superior R1 (em Ohms): <strong className="text-cyan-400">{r1} Ω ({r1 >= 1000 ? `${r1/1000}kΩ` : `${r1}Ω`})</strong>
                </label>
                <input
                  type="range"
                  min="100"
                  max="20000"
                  step="100"
                  value={r1}
                  onChange={(e) => setR1(parseInt(e.target.value))}
                  className="w-full accent-cyan-400"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#cccccc] block mb-1">
                  Resistor Inferior R2 (em Ohms): <strong className="text-cyan-400">{r2} Ω ({r2 >= 1000 ? `${r2/1000}kΩ` : `${r2}Ω`})</strong>
                </label>
                <input
                  type="range"
                  min="100"
                  max="20000"
                  step="100"
                  value={r2}
                  onChange={(e) => setR2(parseInt(e.target.value))}
                  className="w-full accent-cyan-400"
                />
              </div>

              <div className="pt-2">
                <span className="text-xs text-[#888888] block mb-1.5 font-semibold">Predefinições Rápidas:</span>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => { setVIn(5); setR1(1000); setR2(2000); }}
                    className="px-3 py-1.5 bg-[#111111] hover:bg-[#181818] rounded-lg text-xs font-semibold text-cyan-300 border border-[#222222]"
                  >
                    5V para 3.3V (1kΩ + 2kΩ)
                  </button>
                  <button
                    onClick={() => { setVIn(12); setR1(10000); setR2(4700); }}
                    className="px-3 py-1.5 bg-[#111111] hover:bg-[#181818] rounded-lg text-xs font-semibold text-cyan-300 border border-[#222222]"
                  >
                    12V para 3.8V (10kΩ + 4.7kΩ)
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between p-5 sm:p-6 bg-[#050505] rounded-2xl border border-[#222222]">
            <div>
              <span className="text-xs uppercase tracking-wider font-bold text-[#777777] block mb-3">
                Tensão Resultante no Pino
              </span>

              <div className="p-6 bg-[#111111] rounded-xl border border-[#222222] text-center">
                <span className="text-xs text-[#777777] block mb-1">Tensão de Saída (Vout):</span>
                <span className="text-4xl sm:text-5xl font-black text-cyan-400 font-mono">
                  {vOut.toFixed(2)} V
                </span>
                <div className="mt-3">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                    vOut <= 3.35 && vOut >= 3.0
                      ? 'bg-emerald-950/40 text-emerald-300 border border-emerald-500/40'
                      : vOut > 3.35
                      ? 'bg-rose-950/40 text-rose-300 border border-rose-500/40'
                      : 'bg-amber-950/40 text-amber-300 border border-amber-500/40'
                  }`}>
                    {vOut <= 3.35 && vOut >= 3.0
                      ? '✓ SEGURO PARA ESP32 / PICO (3.3V)'
                      : vOut > 3.35
                      ? '⚠ ATENÇÃO: Tensão excede 3.3V (Pode queimar GPIOs)'
                      : 'Nível Lógico Baixo'}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4 p-3.5 rounded-xl bg-[#111111] border border-[#222222] text-xs text-[#aaaaaa] leading-relaxed font-mono overflow-x-auto">
              Sinal 5V -&gt; [ Resistor R1 {r1}Ω ] --- Ponto Vout ({vOut.toFixed(2)}V) --- [ Resistor R2 {r2}Ω ] -&gt; GND
            </div>
          </div>
        </div>
      )}

      {/* CALC 3: BATTERY DEEP SLEEP */}
      {activeCalc === 'battery' && (
        <div className="rounded-2xl bg-[#0a0a0a] border border-[#222222] p-5 sm:p-6 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          <div className="lg:col-span-6 space-y-4">
            <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <BatteryCharging className="w-5 h-5 text-emerald-400" />
              Calculadora de Autonomia em Deep Sleep (ESP32 / Bateria)
            </h3>
            <p className="text-xs text-[#888888] leading-relaxed">
              Descubra quanto tempo seu sensor IoT sobreviverá alimentado por uma bateria 18650 com base no tempo acordado vs tempo dormindo.
            </p>

            <div className="space-y-4 pt-2">
              <div>
                <label className="text-xs font-bold text-[#cccccc] block mb-1">
                  Capacidade da Bateria: <strong className="text-emerald-400">{batteryMah} mAh</strong> (Ex: Bateria 18650 padrão = 2600mAh)
                </label>
                <input
                  type="range"
                  min="500"
                  max="10000"
                  step="100"
                  value={batteryMah}
                  onChange={(e) => setBatteryMah(parseInt(e.target.value))}
                  className="w-full accent-emerald-400"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#cccccc] block mb-1">
                  Tempo Acordado (Wi-Fi + Leitura): <strong className="text-emerald-400">{awakeTimeSec} segundos</strong>
                </label>
                <input
                  type="range"
                  min="1"
                  max="30"
                  step="1"
                  value={awakeTimeSec}
                  onChange={(e) => setAwakeTimeSec(parseInt(e.target.value))}
                  className="w-full accent-emerald-400"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#cccccc] block mb-1">
                  Intervalo em Deep Sleep: <strong className="text-emerald-400">{sleepTimeMin} minutos</strong>
                </label>
                <input
                  type="range"
                  min="1"
                  max="360"
                  step="5"
                  value={sleepTimeMin}
                  onChange={(e) => setSleepTimeMin(parseInt(e.target.value))}
                  className="w-full accent-emerald-400"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between p-5 sm:p-6 bg-[#050505] rounded-2xl border border-[#222222]">
            <div>
              <span className="text-xs uppercase tracking-wider font-bold text-[#777777] block mb-3">
                Estimativa de Sobrevivência Energética
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div className="p-4 bg-[#111111] rounded-xl border border-[#222222]">
                  <span className="text-xs text-[#777777] block">Autonomia em Dias:</span>
                  <span className="text-2xl sm:text-3xl font-black text-emerald-400 font-mono">
                    {totalDays.toFixed(0)} dias
                  </span>
                </div>
                <div className="p-4 bg-[#111111] rounded-xl border border-[#222222]">
                  <span className="text-xs text-[#777777] block">Autonomia em Meses:</span>
                  <span className="text-2xl sm:text-3xl font-black text-cyan-400 font-mono">
                    {totalMonths.toFixed(1)} meses
                  </span>
                </div>
              </div>

              <div className="p-3.5 bg-[#111111] rounded-xl border border-[#222222] text-xs text-[#cccccc] space-y-1">
                <div>Consumo Médio Ponderado: <strong className="text-emerald-300">{avgCurrentMa.toFixed(3)} mA</strong></div>
                <div>Ciclos de envio por dia: <strong className="text-white">{(1440 / (sleepTimeMin + awakeTimeSec/60)).toFixed(0)} transmissões</strong></div>
              </div>
            </div>

            <div className="mt-4 text-xs text-[#777777]">
              💡 Dica: Ao usar um mini painel solar de 5V 1W com placa TP4056, a bateria se torna praticamente eterna no campo!
            </div>
          </div>
        </div>
      )}

      {/* CALC 4: I2C SCANNER */}
      {activeCalc === 'i2c' && (
        <div className="rounded-2xl bg-[#0a0a0a] border border-[#222222] p-5 sm:p-6 shadow-2xl space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                <Cpu className="w-5 h-5 text-[#f27d26]" />
                Gerador de Código I2C Scanner
              </h3>
              <p className="text-xs text-[#888888] mt-0.5">
                Carregue este sketch no seu Arduino ou ESP32 para descobrir automaticamente o endereço de qualquer tela ou sensor.
              </p>
            </div>
            <button
              onClick={() => {
                navigator.clipboard.writeText(i2cScannerCode);
                setCopiedI2C(true);
                setTimeout(() => setCopiedI2C(false), 2000);
              }}
              className="flex items-center gap-1.5 bg-[#f27d26] hover:bg-[#ff8c3a] text-black font-extrabold px-4 py-2 rounded-xl text-xs uppercase tracking-wider shadow-md transition-all"
            >
              {copiedI2C ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copiedI2C ? 'Código Copiado!' : 'Copiar Scanner I2C'}</span>
            </button>
          </div>

          <div className="rounded-xl bg-[#050505] p-4 border border-[#222222] font-mono text-xs text-emerald-400/90 max-h-80 overflow-y-auto overflow-x-auto max-w-full scrollbar-thin">
            <pre className="overflow-x-auto max-w-full"><code>{i2cScannerCode}</code></pre>
          </div>
        </div>
      )}
    </div>
  );
};
