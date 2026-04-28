// services/reportTemplates/baseTemplate.ts
import { UserProfile } from '../../types';

export interface ReportSection {
  title: string;
  content: string[];
  priority: 'critical' | 'warning' | 'info';
}

export interface BaseReportData {
  produto: string;
  processo: string;
  contexto: string;
  diagnostico: string;
  secoes: ReportSection[];
  pontosFortes: string[];
  pontosAtencao: string[];
  pontosCriticos: string[];
  proximosPassos: string[];
  dataGeracao: string;
  tipoGeracao: 'online' | 'offline' | 'hibrido';
}

export const createBaseTemplate = (profile: UserProfile): BaseReportData => {
  const data = new Date();
  const dataFormatada = data.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  return {
    produto: profile.produto || 'Produto artesanal',
    processo: profile.localProducao || 'Produção caseira',
    contexto: `${profile.cidade || 'Local'}/${profile.estado || 'UF'}`,
    diagnostico: '',
    secoes: [],
    pontosFortes: [
      'Iniciativa empreendedora no setor de alimentos',
      'Produto com potencial para mercado local',
      'Interesse em regularização do negócio'
    ],
    pontosAtencao: [],
    pontosCriticos: [],
    proximosPassos: [
      'Contatar Vigilância Sanitária municipal',
      'Consultar SEBRAE para cursos de BPF',
      'Avaliar necessidade de consultoria especializada'
    ],
    dataGeracao: dataFormatada,
    tipoGeracao: 'offline'
  };
};