import { UserProfile } from '../types';

interface RuleResponse {
  matched: boolean;
  response?: string;
}

const GREETINGS = ['oi', 'olá', 'ola', 'bom dia', 'boa tarde', 'boa noite', 'hey', 'hello'];
const THANKS = ['obrigado', 'obrigada', 'valeu', 'thanks', 'grato', 'grata'];
const HELP_KEYWORDS = ['ajuda', 'help', 'o que você faz', 'o que voce faz', 'como funciona'];
const GOODBYE = ['tchau', 'até mais', 'ate mais', 'adeus', 'bye'];

function normalize(text: string): string {
  return text.toLowerCase().trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function containsAny(text: string, keywords: string[]): boolean {
  const n = normalize(text);
  return keywords.some(k => n.includes(normalize(k)));
}

export function checkRules(message: string, profile: UserProfile): RuleResponse {
  const msg = message.trim();

  if (containsAny(msg, GREETINGS) && msg.length < 30) {
    const name = profile.nome ? `, ${profile.nome}` : '';
    return {
      matched: true,
      response: `Olá${name}! 👋 Sou a ALI Consultora. Estou aqui para te ajudar com regulamentações de alimentos, ANVISA, MAPA, rotulagem e muito mais. Como posso te orientar hoje?`
    };
  }

  if (containsAny(msg, THANKS)) {
    return {
      matched: true,
      response: `De nada! 😊 Estou sempre aqui para ajudar. Tem mais alguma dúvida sobre seu negócio de alimentos?`
    };
  }

  if (containsAny(msg, GOODBYE)) {
    return {
      matched: true,
      response: `Até mais! Foi um prazer te ajudar. Boas vendas e sucesso no negócio! 🚀`
    };
  }

  if (containsAny(msg, HELP_KEYWORDS)) {
    return {
      matched: true,
      response: `Posso te ajudar com:\n\n✅ **Rotulagem** — exigências da ANVISA (RDC 429)\n✅ **BPF** — Boas Práticas de Fabricação (RDC 216)\n✅ **Shelf-life** — prazo de validade dos seus produtos\n✅ **MAPA** — produtos de origem animal\n✅ **Custos** — estimativas de regularização\n✅ **ISO** — quando e como certificar\n\nSobre qual tema quer saber mais?`
    };
  }

  if (normalize(msg).includes('quem e voce') || normalize(msg).includes('quem é você') || normalize(msg).includes('o que e ali') || normalize(msg).includes('o que é ali')) {
    return {
      matched: true,
      response: `Sou a **ALI** — Assistente de Legalização Inteligente! 🤖\n\nFui criada para ajudar microempreendedores de alimentos a entender as regras da ANVISA e MAPA de forma simples e prática.\n\n⚠️ Importante: Não substituo consultores presenciais ou laudos oficiais.`
    };
  }

  return { matched: false };
}