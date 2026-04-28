
export enum ModuleType {
  HOME = 'Início',
  ANVISA = 'ANVISA',
  MAPA = 'MAPA',
  LEGISLACAO = 'Legislação',
  CUSTOS = 'Custos e Serviços',
  ESPECIALISTAS = 'Especialistas',
  ROTULAGEM = 'Rotulagem Nutricional',
  SHELF_LIFE = 'Vida de Prateleira',
  BPF = 'Boas Práticas (BPF)',
  ISO = 'ISO'
}

export interface UserProfile {
  nome?: string;
  cidade?: string;
  estado?: string;
  produto?: string;
  origemAnimal?: boolean;
  localProducao?: string;
  quantidadePessoas?: string;
  refrigeracao?: boolean;
  embalado?: string;
  ondeVende?: string;
  fazControle?: string;
  pretendeCrescer?: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp?: string;
}

export interface ConsultationState {
  profile: UserProfile;
  currentModule: ModuleType;
  history: ChatMessage[];
  report?: {
    produto: string;
    processo: string;
    contexto: string;
    diagnostico: string;
  };
}
