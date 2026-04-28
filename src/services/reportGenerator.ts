// services/reportGenerator.ts
import { UserProfile, ChatMessage } from '../types';
import { createBaseTemplate, BaseReportData } from './reportTemplates/baseTemplate';
import { getAnvisaSection } from './reportTemplates/sections/anvisa';
import { getBPFSection } from './reportTemplates/sections/bpf';

export class ReportGenerator {
  
  generateReport(profile: UserProfile, history: ChatMessage[]): BaseReportData {
    // Começa com template base
    const report = createBaseTemplate(profile);
    
    // Analisa a conversa
    const insights = this.analyzeConversation(history);
    
    // Adiciona seções
    report.secoes = [
      {
        title: 'Boas Práticas de Fabricação',
        content: getBPFSection(profile),
        priority: 'critical'
      },
      {
        title: 'Legislação ANVISA',
        content: getAnvisaSection(profile),
        priority: 'info'
      }
    ];
    
    // Personaliza diagnóstico
    if (insights.temasAbordados.length > 0) {
      report.diagnostico = `Com base na conversa, você demonstrou interesse em: ${insights.temasAbordados.join(', ')}. `;
    }
    
    // Adiciona pontos da conversa
    report.pontosAtencao = insights.pontosAtencao;
    
    // Marca como híbrido
    report.tipoGeracao = 'hibrido';
    
    return report;
  }
  
  private analyzeConversation(history: ChatMessage[]) {
    const temasAbordados: string[] = [];
    const pontosAtencao: string[] = [];
    
    const userMessages = history.filter(msg => msg.role === 'user');
    
    userMessages.forEach(msg => {
      const text = msg.text.toLowerCase();
      
      if (text.includes('validade') || text.includes('shelf')) {
        temasAbordados.push('validade');
        pontosAtencao.push('Definir vida útil do produto');
      }
      
      if (text.includes('rótulo') || text.includes('embalagem')) {
        temasAbordados.push('rotulagem');
      }
      
      if (text.includes('alvará') || text.includes('licença')) {
        temasAbordados.push('regularização');
        pontosAtencao.push('Regularização sanitária pendente');
      }
    });
    
    return { temasAbordados, pontosAtencao };
  }
  
  formatReportToString(report: BaseReportData): string {
    let text = '';
    
    text += `PRODUTO: ${report.produto}\n`;
    text += `PROCESSO: ${report.processo}\n`;
    text += `CONTEXTO: ${report.contexto}\n`;
    text += `DIAGNÓSTICO: ${report.diagnostico}\n\n`;
    
    report.secoes.forEach(section => {
      text += `\n### ${section.title}\n`;
      section.content.forEach(line => {
        text += `${line}\n`;
      });
    });
    
    text += `\n### ✅ PONTOS FORTES\n`;
    report.pontosFortes.forEach(p => text += `- ${p}\n`);
    
    text += `\n### ⚠️ ATENÇÃO\n`;
    report.pontosAtencao.forEach(p => text += `- ${p}\n`);
    
    text += `\n### 🛑 CRÍTICO\n`;
    report.pontosCriticos.forEach(p => text += `- ${p}\n`);
    
    text += `\n### 🎯 PRÓXIMOS PASSOS\n`;
    report.proximosPassos.forEach((p, i) => text += `${i+1}. ${p}\n`);
    
    text += `\n---\n`;
    text += `*Relatório gerado em ${report.dataGeracao}*\n`;
    
    return text;
  }
}

export const reportGenerator = new ReportGenerator();