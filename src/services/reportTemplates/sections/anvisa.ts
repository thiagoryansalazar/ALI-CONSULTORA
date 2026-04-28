// services/reportTemplates/sections/anvisa.ts
import { UserProfile } from '../../../types';

export const getAnvisaSection = (profile: UserProfile): string[] => {
  const sections: string[] = [];
  
  sections.push('**ANVISA - Agência Nacional de Vigilância Sanitária**');
  sections.push('');
  
  if (profile.produto?.toLowerCase().includes('bolo') || 
      profile.produto?.toLowerCase().includes('pão') ||
      profile.produto?.toLowerCase().includes('doce')) {
    sections.push('📌 **Para produtos de panificação e confeitaria:**');
    sections.push('• RDC 216/2004 - Boas Práticas para Serviços de Alimentação');
    sections.push('• RDC 429/2020 - Rotulagem Nutricional');
  }
  
  if (profile.refrigeracao) {
    sections.push('');
    sections.push('📌 **Requisitos de refrigeração:**');
    sections.push('• Manter temperatura entre 2°C e 8°C durante armazenamento');
    sections.push('• Registrar temperaturas diariamente');
  }
  
  return sections;
};