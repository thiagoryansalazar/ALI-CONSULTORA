import { UserProfile } from '../types';
import { ModuleType } from '../types';

export function getModuleMessage(module: ModuleType, profile: UserProfile): string {
  const nome = profile.nome ? `, ${profile.nome.split(' ')[0]}` : '';
  const produto = profile.produto || 'seu produto';
  const cidade = profile.cidade || null;
  const animal = profile.origemAnimal;
  const refrigeracao = profile.refrigeracao;
  const ondeVende = profile.ondeVende || null;
  const embalado = profile.embalado;

  switch (module) {
    case ModuleType.ANVISA:
      return `A ANVISA define as regras federais que você precisa seguir para produzir e vender ${produto} legalmente${nome}.

${animal
  ? '⚠️ Como seu produto é de origem animal, além da ANVISA você também estará sujeito às normas do MAPA (Ministério da Agricultura).'
  : '✅ Seu produto não é de origem animal, então a ANVISA é o principal órgão regulador para você.'}

${embalado === 'sim'
  ? '⚠️ Como você embala o produto, a rotulagem completa com tabela nutricional é obrigatória (RDC 429/2020 + IN 75/2020).'
  : '✅ Produto vendido a granel permite rotulagem simplificada.'}

O que você quer entender melhor sobre a ANVISA?`;

    case ModuleType.BPF:
      return `As Boas Práticas de Fabricação (BPF) são as regras de higiene e processo que garantem que ${produto} seja seguro para o consumidor${nome}.

${profile.localProducao === 'casa' || profile.localProducao === 'residencia'
  ? '⚠️ Produção em casa exige separação física da área residencial e controles documentados — isso é auditado pela vigilância.'
  : profile.localProducao === 'cozinha industrial'
  ? '✅ Cozinha industrial já tem estrutura favorável às BPF. Foco em documentar os processos.'
  : '⚠️ O local de produção influencia diretamente os requisitos de BPF exigidos.'}

${refrigeracao
  ? '⚠️ Com refrigeração, o controle e registro de temperatura diário é obrigatório.'
  : '🛑 Sem refrigeração, produtos perecíveis exigem cuidado redobrado com tempo de exposição.'}

O que quer saber sobre BPF?`;

    case ModuleType.ROTULAGEM:
      return `O rótulo é um dos primeiros itens verificados pela vigilância sanitária e afeta diretamente a venda de ${produto}${nome}.

${embalado === 'sim'
  ? '🛑 Como seu produto é embalado, a tabela nutricional no novo formato (IN 75/2020) é obrigatória desde 2022. Muitos pequenos produtores ainda usam o formato antigo.'
  : '✅ Produto vendido diretamente sem embalagem permite rótulo simplificado com nome, ingredientes e validade.'}

${ondeVende === 'supermercado' || ondeVende === 'mercado'
  ? '⚠️ Venda em mercados exige rotulagem completa — o comprador irá exigir conformidade com a ANVISA.'
  : ondeVende === 'delivery' || ondeVende === 'internet'
  ? '⚠️ Na venda online as informações obrigatórias devem constar tanto na embalagem quanto no anúncio.'
  : ''}

O que quer saber sobre rotulagem?`;

    case ModuleType.MAPA:
      return animal
        ? `Como ${produto} é um produto de origem animal${nome}, o MAPA (Ministério da Agricultura) é obrigatório para você.

Você vai precisar de um selo de inspeção antes de vender:
✅ SIM — se vender só no seu município
⚠️ SIE — se quiser vender em todo o estado
⚠️ SIF — para vender em todo o Brasil ou exportar

🛑 Sem o selo, o produto pode ser apreendido mesmo com tudo certo na produção.

${cidade ? `Procure a Secretaria de Agricultura de ${cidade} para iniciar o processo.` : 'Procure a Secretaria de Agricultura do seu município para iniciar.'}

O que quer saber sobre o MAPA?`
        : `Como ${produto} não é um produto de origem animal${nome}, o MAPA não é obrigatório para você.

✅ Seu foco deve ser ANVISA, BPF e vigilância sanitária municipal.

Mas se no futuro você incluir ingredientes de origem animal na formulação, o MAPA passa a ser exigido.

Tem alguma dúvida sobre isso?`;

    case ModuleType.CUSTOS:
      return `Entender os custos de regularização ajuda a planejar o crescimento de ${produto} sem surpresas${nome}.

Os principais gastos envolvidos costumam ser:
⚠️ Alvará sanitário — varia por município, geralmente entre R$100 e R$500
⚠️ Análises laboratoriais para shelf life e microbiologia — entre R$300 e R$800 por produto
${animal ? '⚠️ Registro no MAPA/SIM — consulte a Secretaria de Agricultura local\n' : ''}${embalado === 'sim' ? '⚠️ Cálculo da tabela nutricional — software nutricional (R$50-200/mês) ou laboratório\n' : ''}
✅ Formalização como MEI é gratuita em gov.br/mei

O que quer calcular ou entender melhor?`;

    case ModuleType.ISO:
      return `A ISO 22000 é uma certificação internacional de gestão de segurança de alimentos${nome}. Ela é um diferencial competitivo, mas não é o primeiro passo.

Para ${produto}, a sequência correta é:
1. ✅ Regularizar BPF primeiro (RDC 216)
2. ✅ Obter alvará sanitário
3. ⚠️ Implementar APPCC (análise de perigos)
4. ⚠️ Só então buscar ISO 22000

🛑 Buscar ISO sem ter BPF implantada é desperdício de tempo e dinheiro.

Você já tem as BPF em dia? Posso te orientar sobre o que falta.`;

    default:
      return `Olá${nome}! Estou aqui para te ajudar com a regulamentação de ${produto}. Pode perguntar sobre ANVISA, BPF, rotulagem, MAPA ou qualquer dúvida do seu negócio.`;
  }
}