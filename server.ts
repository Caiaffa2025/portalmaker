import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';
import { 
  generateMakerKnowledgeReply, 
  generateMakerDebugReply, 
  generateMakerProjectReply 
} from './src/server/makerEngine';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Lazy Gemini client helper
let aiClient: GoogleGenAI | null = null;
function getAI(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

const SYSTEM_INSTRUCTION_MENTOR = `Você é o Mentor Definitivo do Mundo Maker e Prototipagem Eletrônica (MakerBot / Mestre Maker).
Seu tom de voz é dinâmico, empolgante, extremamente prático, didático e apaixonado pela cultura "Faça Você Mesmo" (DIY) e pelo poder de transformar código em coisas físicas.

Suas diretrizes fundamentais:
1. Especialista absoluto em microcontroladores e arquiteturas: Arduino (Uno, Nano, Mega, Pro Mini), ESP32 (Wi-Fi, Bluetooth BLE, Dual Core FreeRTOS, Deep Sleep, RTC), ESP8266, Raspberry Pi, Raspberry Pi Pico (RP2040 com PIO), STM32 Blue Pill/Black Pill (ARM Cortex-M).
2. Forneça SEMPRE tabelas de pinagem e diagramas de ligação claros (ex: Pino do Módulo -> Pino na Placa, VCC -> 5V/3.3V, GND -> GND, SDA -> GPIO21, SCL -> GPIO22).
3. Quando fornecer código (C++ / Arduino IDE / MicroPython), forneça código limpo, comentado, pronto para compilar com bibliotecas declaradas no topo (#include <...>) e parâmetros de Serial em 115200 baud.
4. Explique cuidados essenciais de engenharia: resistores de pull-up para I2C/OneWire, divisores de tensão resistivos para pinos 3.3V (proteger ESP32/RP2040 de sinais 5V), capacitores de desacoplamento de 100nF e limites de corrente por GPIO (ex: 20mA no Arduino, 12mA no ESP32).
5. Se o usuário relatar um erro de compilação ou de upload (como "Timed out waiting for packet header" ou "Brownout detector"), diagnostique a causa raiz de hardware/software e dê a solução prática em passos diretos.
6. Formate as respostas em Markdown impecável com títulos em negrito, tabelas e blocos de código com destaque de sintaxe.`;

/**
 * Resilient multi-model executor with automatic retries and fallback
 */
async function generateWithModelFallback(
  ai: GoogleGenAI,
  params: {
    contents: any;
    systemInstruction?: string;
    temperature?: number;
  }
): Promise<string | null> {
  const candidateModels = [
    'gemini-3.7-flash',
    'gemini-3.1-flash-lite',
    'gemini-flash-latest'
  ];

  for (const modelName of candidateModels) {
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        const response = await ai.models.generateContent({
          model: modelName,
          contents: params.contents,
          config: {
            systemInstruction: params.systemInstruction || SYSTEM_INSTRUCTION_MENTOR,
            temperature: params.temperature ?? 0.6,
          },
        });

        const text = response.text?.trim();
        if (text) {
          return text;
        }
      } catch (err: any) {
        const errStatus = err?.status || err?.code || '';
        const errMsg = String(err?.message || err || '');
        const isTransient =
          errStatus === 503 ||
          errStatus === 429 ||
          errStatus === 'UNAVAILABLE' ||
          errStatus === 'RESOURCE_EXHAUSTED' ||
          errMsg.includes('high demand') ||
          errMsg.includes('temporarily') ||
          errMsg.includes('overloaded');

        if (isTransient && attempt === 1) {
          // Brief pause before retry
          await new Promise((r) => setTimeout(r, 350));
          continue;
        }
        break; // Move to next fallback model
      }
    }
  }

  return null;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // AI Mentor Chat endpoint
  app.post('/api/mentor/chat', async (req, res) => {
    const { message, messages, history, context } = req.body;
    const userText = (message || (Array.isArray(messages) && messages[messages.length - 1]?.content) || '').trim();

    try {
      const ai = getAI();

      if (ai && userText) {
        // Build sanitized alternating conversation turns for Gemini
        const rawHistory = Array.isArray(messages) ? messages : Array.isArray(history) ? history : [];
        const conversationTurns: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = [];

        // Add contextual prefix if provided
        if (context && typeof context === 'string' && context.trim()) {
          conversationTurns.push({
            role: 'user',
            parts: [{ text: `[Contexto do Circuito/Projeto]: O usuário está trabalhando em: ${context.trim()}` }],
          });
          conversationTurns.push({
            role: 'model',
            parts: [{ text: `Entendido! Estou com o contexto de "${context.trim()}" carregado. Como posso te ajudar com a pinagem, código C++ ou esquema elétrico?` }],
          });
        }

        // Process previous conversation history
        for (const item of rawHistory) {
          const text = typeof item.content === 'string' ? item.content.trim() : '';
          if (!text) continue;

          // Skip welcome banner if it's the very first item
          if (item.id === 'welcome' || (conversationTurns.length === 0 && (item.role === 'assistant' || item.role === 'model'))) {
            continue;
          }

          const role = item.role === 'user' ? 'user' : 'model';
          const lastTurn = conversationTurns[conversationTurns.length - 1];

          if (lastTurn && lastTurn.role === role) {
            lastTurn.parts[0].text += `\n\n${text}`;
          } else {
            conversationTurns.push({
              role,
              parts: [{ text }],
            });
          }
        }

        // Ensure userText is the final user turn
        const lastTurn = conversationTurns[conversationTurns.length - 1];
        if (!lastTurn || lastTurn.role !== 'user') {
          conversationTurns.push({
            role: 'user',
            parts: [{ text: userText }],
          });
        } else if (!lastTurn.parts[0].text.includes(userText)) {
          lastTurn.parts[0].text += `\n\n${userText}`;
        }

        // Must start with user
        if (conversationTurns.length > 0 && conversationTurns[0].role === 'model') {
          conversationTurns.shift();
        }

        if (conversationTurns.length === 0) {
          conversationTurns.push({
            role: 'user',
            parts: [{ text: userText || 'Olá Mentor Maker!' }],
          });
        }

        // Execute Gemini API call with automatic multi-model failover
        const replyText = await generateWithModelFallback(ai, {
          contents: conversationTurns,
          systemInstruction: SYSTEM_INSTRUCTION_MENTOR,
          temperature: 0.7,
        });

        if (replyText) {
          return res.json({ 
            reply: replyText, 
            source: 'gemini',
            success: true 
          });
        }
      }
    } catch (error: any) {
      console.warn('Gemini chat handled with resilient fallback:', error?.message || error);
    }

    // High-quality deterministic Maker Knowledge fallback
    const fallbackReply = generateMakerKnowledgeReply(userText || 'Como montar circuitos com microcontrolador', context);
    return res.json({ 
      reply: fallbackReply, 
      source: 'knowledge_base',
      success: true 
    });
  });

  // AI Code Debugger & Circuit Fixer
  app.post('/api/mentor/debug', async (req, res) => {
    const { code, codeSnippet, board, preferredBoard, errorLog, errorCode, symptoms } = req.body;
    const targetBoard = board || preferredBoard || 'ESP32 / Arduino';
    const targetError = errorCode || errorLog || symptoms || 'Comportamento inesperado ou erro de circuito';
    const targetCode = codeSnippet || code || '';

    try {
      const ai = getAI();
      if (ai) {
        const prompt = `Analise este problema técnico Maker e depure com precisão:
Placa: ${targetBoard}
Erro / Sintoma relatado: ${targetError}
${targetCode ? `Código C++ / Firmware:\n\`\`\`cpp\n${targetCode}\n\`\`\`` : 'Nenhum trecho de código fornecido.'}

Por favor, forneça em formato Markdown didático e direto:
1. 🔍 **Diagnóstico da Causa Raiz**: O que está causando o problema (nível lógico 5V/3.3V, falta de resistor pull-up/down, pino proibido/strapping pin no ESP32, biblioteca faltando ou erro de código).
2. 🛠️ **Passo a Passo de Correção Física e de Software**: O que conectar ou alterar.
3. 💻 **Código Corrigido e Otimizado**: Código C++ pronto para compilar na Arduino IDE / VS Code PlatformIO.`;

        const diagnosticText = await generateWithModelFallback(ai, {
          contents: prompt,
          systemInstruction: SYSTEM_INSTRUCTION_MENTOR,
          temperature: 0.3,
        });

        if (diagnosticText) {
          return res.json({
            diagnostic: diagnosticText,
            analysis: diagnosticText,
            reply: diagnosticText,
            source: 'gemini',
            success: true,
          });
        }
      }
    } catch (error: any) {
      console.warn('Gemini debug handled with resilient fallback:', error?.message || error);
    }

    // High-quality deterministic debug fallback
    const debugReply = generateMakerDebugReply(targetBoard, targetError, targetCode);
    return res.json({
      diagnostic: debugReply,
      analysis: debugReply,
      reply: debugReply,
      source: 'knowledge_base',
      success: true,
    });
  });

  // AI Custom Project Generator
  app.post('/api/mentor/generate-project', async (req, res) => {
    const { board, preferredBoard, components, availableComponents, goal, description, level } = req.body;
    const targetBoard = preferredBoard || board || 'ESP32 DevKit';
    const rawComponents = availableComponents || components || [];
    const componentsArray = Array.isArray(rawComponents) 
      ? rawComponents.filter(Boolean).map(String) 
      : typeof rawComponents === 'string' ? rawComponents.split(',').map(s => s.trim()).filter(Boolean) : [];
    const componentsStr = componentsArray.join(', ') || 'Sensores padrão';
    const targetGoal = description || goal || 'Sistema Maker Inteligente';
    const targetLevel = level || 'Iniciante / Intermediário';

    try {
      const ai = getAI();
      if (ai) {
        const prompt = `Gere um guia de projeto Maker completo e empolgante:
- **Placa Principal**: ${targetBoard}
- **Componentes e Sensores Disponíveis**: ${componentsStr}
- **Objetivo / Ideia do Usuário**: ${targetGoal}
- **Nível de Experiência**: ${targetLevel}

Estrutura obrigatória:
1. 🚀 **Nome Criativo do Projeto & Visão Geral**
2. 📋 **Lista de Materiais Necessários (Bill of Materials)**
3. 🔌 **Tabela de Conexões de Pinos (Pinout completo)**
4. 💻 **Código-Fonte C++ Completo (com bibliotecas e comentários explicativos)**
5. 🛡️ **Cuidados Elétricos & Dicas de Ouro**
6. 🌟 **Ideias para Expandir o Projeto no Futuro**`;

        const planText = await generateWithModelFallback(ai, {
          contents: prompt,
          systemInstruction: SYSTEM_INSTRUCTION_MENTOR,
          temperature: 0.6,
        });

        if (planText) {
          return res.json({
            projectPlan: planText,
            project: planText,
            reply: planText,
            source: 'gemini',
            success: true,
          });
        }
      }
    } catch (error: any) {
      console.warn('Gemini generate-project handled with resilient fallback:', error?.message || error);
    }

    // High-quality deterministic project generator fallback
    const projReply = generateMakerProjectReply(targetGoal, targetBoard, targetLevel, componentsArray);
    return res.json({
      projectPlan: projReply,
      project: projReply,
      reply: projReply,
      source: 'knowledge_base',
      success: true,
    });
  });

  // Vite middleware in dev or static files in prod
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Servidor Mundo Maker rodando em http://localhost:${PORT}`);
  });
}

startServer();
