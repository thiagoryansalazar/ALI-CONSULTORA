// services/reportTemplates/sections/bpf.ts
import { UserProfile } from '../../../types';

export const getBPFSection = (profile: UserProfile): string[] => {
  const sections: string[] = [];
  
  sections.push('**Boas Práticas de Fabricação (BPF)**');
  sections.push('');
  
  sections.push('✅ **Estrutura Física:**');
  if (profile.localProducao === 'casa') {
    sections.push('• Cozinha doméstica precisa de adaptações:');
    sections.push('  - Superfícies lisas e laváveis');
    sections.push('  - Ventilação adequada');
    sections.push('  - Telas em janelas');
    sections.push('  - Ausência de ralos abertos');
  } else {
    sections.push('• Ambiente comercial: verificar se atende RDC 216');
  }
  
  sections.push('');
  sections.push('✅ **Manipuladores:**');
  sections.push('• Uniformes limpos e exclusivos');
  sections.push('• Cabelos presos e protegidos');
  sections.push('• Sem adornos (anéis, pulseiras, relógios)');
  sections.push('• Exames médicos periódicos');
  
  if (profile.quantidadePessoas && parseInt(profile.quantidadePessoas) > 1) {
    sections.push('');
    sections.push('⚠️ **Múltiplos manipuladores:**');
    sections.push('• Treinamento obrigatório para todos');
    sections.push('• Manual de BPF disponível');
  }
  
  return sections;
};