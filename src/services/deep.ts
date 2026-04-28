import { SYSTEM_INSTRUCTION } from '../constants';
import { UserProfile, ChatMessage } from '../types';
import { checkRules } from './rules';
import { checkKnowledge } from './knowledge';
import { reportGenerator } from './reportGenerator';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`;

export class GeminiService {
  private apiKey: string;
  private requestQueue: Promise<any> = Promise.resolve();
  private lastRequestTime = 0;
  private consecutiveErrors = 0;

  constructor() {
    this.apiKey = API_KEY || '';
  }

  // Controlador de taxa de requisições
  private async rateLimit() {
    const now = Date.now();
    const timeSinceLast = now - this.lastRequestTime;
    
    // Aguarda pelo menos 1.5 segundos entre requisições
    if (timeSinceLast < 1500) {
      await new Promise(resolve => setTimeout(resolve, 1500 - timeSinceLast));
    }
    
    this.lastRequestTime = Date.now();
  }

  // Backoff exponencial para erros 429
  private async handleRateLimit(retryCount: number = 0): Promise<boolean> {
    if (retryCount >= 3) return false; // Máximo 3 tentativas
    
    const waitTime = Math.min(1000 * Math.pow(2, retryCount) + Math.random() * 1000, 30000);
    console.log(`⏳ Limite excedido. Tentativa ${retryCount + 1}/3. Aguardando ${Math.round(waitTime/1000)}s...`);
    
    await new Promise(resolve => setTimeout(resolve, waitTime));
    return true;
  }

  private buildContextPrompt(profile: UserProfile, moduleHint?: string): string {
    return `
CONTEXTO DO USUÁRIO ATUAL:
- Nome: ${profile.nome || 'Não informado'}
- Local: ${profile.cidade || 'Não informado'} / ${profile.estado || 'Não informado'}
- Produto: ${profile.produto || 'Não informado'}
- Origem Animal: ${profile.origemAnimal ? 'Sim' : 'Não'}
- Local de Produção: ${profile.localProducao || 'Não informado'}
- Pessoas envolvidas: ${profile.quantidadePessoas || 'Não informado'}
- Possui Refrigeração: ${profile.refrigeracao ? 'Sim' : 'Não'}
- Vendido Embalado: ${profile.embalado || 'Não informado'}
- Onde Vende: ${profile.ondeVende || 'Não informado'}
- Já faz controles: ${profile.fazControle || 'Não informado'}
- Pretende Crescer: ${profile.pretendeCrescer || 'Não informado'}
- Módulo Ativo: ${moduleHint || 'Geral'}
    `.trim();
  }

  private async callGeminiAPI(
    profile: UserProfile,
    message: string,
    history: ChatMessage[],
    moduleHint?: string,
    retryCount = 0
  ): Promise<string> {
    if (!this.apiKey) {
      return 'Configuração pendente. Entre em contato com o suporte.';
    }

    // Aplica rate limiting
    await this.rateLimit();

    const contextPrompt = this.buildContextPrompt(profile, moduleHint);

    const contents = [
      { role: 'user', parts: [{ text: contextPrompt }] },
      { role: 'model', parts: [{ text: 'Contexto recebido. Pode enviar sua dúvida!' }] },
      ...history.map(h => ({
        role: h.role === 'model' ? 'model' : 'user',
        parts: [{ text: h.text }]
      })),
      { role: 'user', parts: [{ text: message }] }
    ];

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000);

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents,
          systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
          generationConfig: { temperature: 0.7, maxOutputTokens: 2048, topP: 0.95 }
        }),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const err = await response.text();
        console.error('Erro Gemini:', response.status, err);
        
        // Tratamento específico para erro 429
        if (response.status === 429) {
          this.consecutiveErrors++;
          
          // Tenta novamente com backoff
          if (await this.handleRateLimit(retryCount)) {
            return this.callGeminiAPI(profile, message, history, moduleHint, retryCount + 1);
          }
          
          return '⏳ Muitas requisições. Aguarde um momento e tente novamente.';
        }
        
        if (response.status === 403) return '🔒 Erro de autenticação. Verifique a API Key.';
        if (response.status === 400) {
          console.error('Bad Request - verifique o formato da requisição');
          return '❌ Erro no formato da requisição. Contate o suporte.';
        }
        
        throw new Error(`HTTP ${response.status}`);
      }

      // Reset contador de erros em caso de sucesso
      this.consecutiveErrors = 0;
      
      const data = await response.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!text) throw new Error('Resposta vazia');
      return text;

    } catch (error) {
      clearTimeout(timeoutId);
      if (error instanceof Error) {
        if (error.name === 'AbortError') return '⏱️ A requisição demorou muito. Tente novamente.';
        if (error.message.includes('Failed to fetch')) return '🌐 Erro de conexão. Verifique sua internet.';
      }
      throw error;
    }
  }

  async generateResponse(
    profile: UserProfile,
    message: string,
    history: ChatMessage[] = [],
    moduleHint?: string
  ): Promise<string> {
    // PRIORIDADE 1: Regras locais (não usam API)
    const ruleResult = checkRules(message, profile);
    if (ruleResult.matched && ruleResult.response) {
      return ruleResult.response;
    }

    // PRIORIDADE 2: Conhecimento local (não usam API)
    const knowledgeResult = checkKnowledge(message);
    if (knowledgeResult) {
      return knowledgeResult;
    }

    // PRIORIDADE 3: API com fallback
    try {
      // Se tiver muitos erros consecutivos, avisa antes
      if (this.consecutiveErrors > 2) {
        return '🔄 A API está sobrecarregada. Usando modo offline. Posso ajudar com informações básicas sobre BPF, rotulagem ou legislação?';
      }
      
      return await this.callGeminiAPI(profile, message, history, moduleHint);
    } catch (_err) {
      return '😕 Desculpe, tive um problema técnico. Poderia tentar novamente em alguns instantes?';
    }
  }

  async generateReport(profile: UserProfile, history: ChatMessage[]): Promise<string | null> {
    console.log('📝 Iniciando geração de relatório...');
    
    // ✅ PRIORIDADE 1: Se API está com muitos erros, vai direto para gerador local
    if (this.consecutiveErrors > 2) {
      console.log('📊 API sobrecarregada, usando gerador local de relatórios');
      const reportData = reportGenerator.generateReport(profile, history);
      const reportText = reportGenerator.formatReportToString(reportData);
      console.log('✅ Relatório local gerado com sucesso');
      return reportText;
    }
    
    // ✅ PRIORIDADE 2: Tenta API primeiro
    const reportPrompt = `
Com base em toda a nossa conversa e no perfil do usuário, gere um RELATÓRIO CONSULTIVO completo.
Use EXATAMENTE este formato (Português BR):

PRODUTO: [descrição do produto]
PROCESSO: [como produz]
CONTEXTO: [situação da empresa]
DIAGNÓSTICO:

### ✅ PONTOS FORTES
- [2-3 aspectos positivos]

### ⚠️ ATENÇÃO
- [2-3 pontos para melhorar]

### 🛑 CRÍTICO
- [1-2 pontos urgentes]

### 🎯 PRÓXIMOS PASSOS
1. [Ação imediata]
2. [Médio prazo]
3. [Longo prazo]
    `;

    try {
      console.log('🟡 Tentando gerar relatório via API...');
      const result = await this.callGeminiAPI(profile, reportPrompt, history, 'GERADOR DE RELATÓRIO');
      
      // Verifica se resultado é válido
      if (result && 
          !result.startsWith('⏳') && 
          !result.startsWith('🔒') && 
          !result.startsWith('🌐') && 
          !result.startsWith('⏱️') && 
          !result.startsWith('Configuração') &&
          !result.startsWith('❌')) {
        
        console.log('✅ Relatório gerado via API com sucesso');
        return result;
      }
      
      console.log('⚠️ API retornou mensagem de erro, usando fallback');
      
    } catch (error) {
      console.log('🔴 Erro na API, usando gerador local:', error);
    }
    
    // ✅ PRIORIDADE 3: Fallback para gerador local (sempre funciona)
    console.log('📊 Usando gerador local de relatórios (fallback)');
    const reportData = reportGenerator.generateReport(profile, history);
    const reportText = reportGenerator.formatReportToString(reportData);
    console.log('✅ Relatório local gerado com sucesso');
    return reportText;
  }
}

export const gemini = new GeminiService();