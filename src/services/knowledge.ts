interface KnowledgeEntry {
  keywords: string[];
  response: string;
}

const knowledgeBase: KnowledgeEntry[] = [

  // ── ROTULAGEM E EMBALAGEM ──
  {
    keywords: ['rótulo', 'rotulagem', 'etiqueta', 'label'],
    response: `📦 **Rotulagem Obrigatória (RDC 429/2020 + IN 75/2020)**

✅ Todo produto embalado deve ter:
- Denominação do produto
- Lista de ingredientes (ordem decrescente)
- Conteúdo líquido
- Identificação do fabricante (nome, CNPJ, endereço)
- Prazo de validade
- Número do lote
- Tabela nutricional (novos critérios desde out/2022)
- Informação sobre alérgenos obrigatória

⚠️ Produtos artesanais vendidos diretamente ao consumidor têm rotulagem simplificada.
🛑 Sem rótulo adequado, produto pode ser apreendido pela vigilância sanitária.`
  },
  {
    keywords: ['embalagem', 'embalado', 'envase', 'sachet', 'pote', 'frasco'],
    response: `📦 **Embalagens para Alimentos**

✅ Use apenas embalagens com símbolo de "apto para contato com alimentos" (copo e garfo).
⚠️ Embalagens devem ser íntegras, limpas e sem odores.
⚠️ Vedação deve impedir contaminação durante transporte e armazenamento.
🛑 Embalagens recicladas ou reutilizadas de outros produtos são proibidas.

Materiais aprovados: vidro, polipropileno (PP), polietileno (PE), PET alimentício.`
  },
  {
    keywords: ['tabela nutricional', 'informação nutricional', 'calorias', 'nutrientes'],
    response: `📊 **Tabela Nutricional (IN 75/2020 — vigente desde out/2022)**

✅ Obrigatória em todos os alimentos embalados.
Declarar obrigatoriamente: valor energético, carboidratos, açúcares totais, açúcares adicionados, proteínas, gorduras totais, gorduras saturadas, gorduras trans, fibras e sódio.

⚠️ Novidade: declarar % de valores diários com base em 2.000 kcal.
⚠️ Fonte de análise: tabela TACO, software ou laboratório acreditado.
🛑 Não copiar tabela de outro produto — cada formulação tem sua composição.`
  },
  {
    keywords: ['alérgeno', 'alergia', 'glúten', 'lactose', 'amendoim', 'soja'],
    response: `⚠️ **Declaração de Alérgenos (RDC 429/2020)**

🛑 Obrigatório declarar quando o produto contém ou pode conter:
Glúten, crustáceos, ovos, peixes, amendoim, soja, leite, nozes, aipo, mostarda, gergelim, sulfitos, tremoço e moluscos.

Frase obrigatória: "Alérgicos: contém [alérgeno]" ou "Pode conter [alérgeno]".
⚠️ Letra mínima de 1mm, em negrito e cor contrastante.`
  },

  // ── REGISTRO ANVISA ──
  {
    keywords: ['registro', 'registrar', 'registrado', 'regularização', 'regularizar'],
    response: `📋 **Registro de Alimentos na ANVISA**

Nem todo produto precisa de registro. Depende da categoria:

✅ **Dispensados de registro** (apenas notificação): biscoitos, massas, café, chá, água mineral, sal, vinagre, temperos desidratados.

⚠️ **Cadastro obrigatório**: sucos, néctares, refrigerantes, isotônicos, cervejas.

🛑 **Registro obrigatório**: alimentos para fins especiais, novos alimentos, ingredientes bioativos, probióticos.

Acesse: **sistemas.anvisa.gov.br** → ANUVIS para verificar sua categoria.`
  },
  {
    keywords: ['anvisa', 'rdc', 'resolução', 'agência'],
    response: `🏛️ **ANVISA — Principais Normas para Alimentos**

- RDC 216/2004 — Boas Práticas para Serviços de Alimentação
- RDC 429/2020 — Rotulagem de Alimentos
- IN 75/2020 — Informação Nutricional
- RDC 724/2022 — Aditivos Alimentares
- RDC 331/2019 — Padrões Microbiológicos

✅ Consulte sempre o portal oficial: **anvisa.gov.br**
⚠️ Normas são atualizadas periodicamente — verifique a versão vigente.`
  },
  {
    keywords: ['mapa', 'ministério agricultura', 'sif', 'sie', 'sim', 'inspeção'],
    response: `🌾 **MAPA — Ministério da Agricultura**

Obrigatório para produtos de **origem animal**: carnes, leite, mel, ovos, pescados e derivados.

- **SIF** (Federal): venda interestadual e exportação
- **SIE** (Estadual): venda dentro do estado
- **SIM** (Municipal): venda apenas no município

⚠️ Sem o selo de inspeção, produto de origem animal não pode ser comercializado legalmente.
🛑 Fiscalização é rigorosa — multas e apreensão de mercadoria.`
  },

  // ── VIGILÂNCIA SANITÁRIA MUNICIPAL ──
  {
    keywords: ['vigilância sanitária', 'visa', 'alvará', 'licença sanitária', 'prefeitura'],
    response: `🏥 **Vigilância Sanitária Municipal**

✅ Antes de produzir e vender alimentos, você precisa de:
1. **Alvará de funcionamento** — Prefeitura
2. **Licença sanitária** — Vigilância Sanitária local
3. **Responsável técnico** (em alguns casos) — nutricionista ou farmacêutico

⚠️ Cada município tem legislação própria — consulte a VISA da sua cidade.
⚠️ Renovação geralmente anual.
🛑 Produção sem licença é infração sanitária — sujeita a multa e interdição.`
  },
  {
    keywords: ['mei', 'microempreendedor', 'cnpj', 'formalizar', 'formalização'],
    response: `💼 **Formalização como MEI**

✅ MEI (Microempreendedor Individual) é ideal para pequenos produtores de alimentos.
- Faturamento anual até R$ 81.000
- CNPJ gratuito em: **gov.br/mei**
- Acesso a crédito, nota fiscal e INSS

⚠️ Após ter CNPJ, solicite alvará sanitário na prefeitura.
⚠️ Alguns produtos de origem animal podem exigir empresa (Ltda ou EIRELI).
✅ MEI facilita venda para supermercados, restaurantes e delivery.`
  },
  {
    keywords: ['inspeção', 'fiscalização', 'auditoria', 'vistoria'],
    response: `🔍 **Preparação para Fiscalização Sanitária**

✅ Mantenha sempre em ordem:
- Licença sanitária válida e afixada
- Planilhas de temperatura e limpeza atualizadas
- Manipuladores com treinamento documentado
- Estoque organizado (PVPS: primeiro que vence, primeiro que sai)
- Área de produção limpa e sem vetores

⚠️ Guarde todos os documentos por pelo menos 1 ano.
🛑 Irregularidades podem resultar em advertência, multa ou interdição.`
  },

  // ── TRANSPORTE E DISTRIBUIÇÃO ──
  {
    keywords: ['transporte', 'entrega', 'delivery', 'distribui', 'logística'],
    response: `🚚 **Transporte de Alimentos**

✅ Regras básicas para transporte seguro:
- Veículo limpo, sem odores e sem pragas
- Separação entre alimentos crus e processados
- Produtos protegidos de contaminação (embalados ou cobertos)
- Temperatura controlada para perecíveis

⚠️ Perecíveis: manter entre 0°C e 5°C (refrigerados) ou acima de 60°C (quentes).
⚠️ Congelados: manter a -18°C ou menos.
🛑 Transporte inadequado é causa frequente de apreensão na fiscalização.`
  },
  {
    keywords: ['prazo de validade', 'validade', 'shelf life', 'vencimento', 'durabilidade'],
    response: `📅 **Prazo de Validade (Shelf Life)**

⚠️ O fabricante é responsável por definir e garantir o prazo de validade.
✅ Métodos para determinar:
- Análise sensorial (sabor, cor, odor, textura)
- Análise microbiológica em laboratório acreditado
- Referência em literatura técnica para produtos similares

🛑 Prazo de validade não pode ser alterado após fabricação.
⚠️ Para exportação ou redes de supermercado, estudo de shelf life laboratorial é exigido.`
  },
  {
    keywords: ['rastreabilidade', 'lote', 'controle de lote', 'origem'],
    response: `🔎 **Rastreabilidade e Controle de Lotes**

✅ Todo produto deve ter número de lote identificado.
✅ Mantenha registro de: data de fabricação, ingredientes utilizados, fornecedores e quantidade produzida por lote.

⚠️ Em caso de recall ou problema sanitário, rastreabilidade permite retirar apenas o lote afetado.
🛑 Sem rastreabilidade, toda a produção pode ser apreendida em caso de incidente.

Dica: use planilha simples com data, lote, ingredientes e destino de cada produção.`
  },

  // ── BPF ──
  {
    keywords: ['bpf', 'boas práticas', 'manipulação', 'higiene', 'manipulador'],
    response: `✅ **Boas Práticas de Fabricação (BPF — RDC 216/2004)**

Pilares das BPF:
1. **Higiene pessoal**: lavar mãos, usar EPI (touca, avental, luvas quando necessário)
2. **Higiene ambiental**: limpeza e desinfecção de superfícies e equipamentos
3. **Controle de pragas**: telas, ratoeiras, desinsetização periódica
4. **Temperatura**: monitorar e registrar diariamente
5. **Saúde do manipulador**: afastar pessoas doentes da produção

⚠️ Implante um Manual de BPF mesmo sendo pequeno produtor.
🛑 Ausência de BPF é a principal causa de interdição sanitária.`
  },
  {
    keywords: ['refrigeração', 'temperatura', 'freezer', 'geladeira', 'cadeia de frio'],
    response: `🌡️ **Controle de Temperatura**

✅ Temperaturas seguras:
- Resfriados: até 5°C
- Congelados: -18°C ou menos
- Alimentos quentes (espera): acima de 60°C
- Zona de perigo: entre 5°C e 60°C (proliferação bacteriana)

⚠️ Registre temperatura 2x ao dia em planilha.
⚠️ Calibre termômetros a cada 6 meses.
🛑 Falha na cadeia de frio é uma das principais causas de intoxicação alimentar.`
  },
];

export function checkKnowledge(message: string): string | null {
  const lower = message.toLowerCase();
  let bestMatch: KnowledgeEntry | null = null;
  let bestScore = 0;

  for (const entry of knowledgeBase) {
    const score = entry.keywords.filter(k => lower.includes(k)).length;
    if (score > bestScore) {
      bestScore = score;
      bestMatch = entry;
    }
  }

  return bestScore >= 1 ? bestMatch!.response : null;
}