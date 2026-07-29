/* ======================================================================
   lib/data.js — conteúdo do sistema Redação Coringa:
   estrutura das 4 Cartas, banco de repertório, conectivos, elementos da
   proposta de intervenção, competências, temas de treino (com textos de
   apoio) e o algoritmo de repetição espaçada (SM-2).
   ====================================================================== */

export const CARTAS = [
  {
    id: "abertura",
    numero: 1,
    nome: "Abertura",
    subtitulo: "Introdução",
    competencias: [2],
    objetivo: "Mostrar que você entendeu o tema e anunciar, com clareza, os dois ângulos que vai abrir nos próximos parágrafos.",
    slots: [
      {
        rotulo: "GANCHO CORINGA",
        dica: "Comece com uma referência fixa e já decorada — um período histórico, um pensador, um documento — tirada do seu Banco de Repertório.",
        exemplo: "\u201CDesde a Revolução Industrial, o avanço tecnológico caminha ao lado de efeitos colaterais sociais que o acompanham até hoje.\u201D",
      },
      {
        rotulo: "PONTE",
        dica: "Uma frase-dobradiça quase pronta: só o nome do tema muda a cada prova.",
        exemplo: "\u201CNesse cenário, [TEMA] configura-se como um desafio ainda não superado pela sociedade brasileira contemporânea.\u201D",
      },
      {
        rotulo: "TESE",
        dica: "Anuncie, em uma frase, as duas causas ou ângulos que você vai desenvolver nos parágrafos 2 e 3.",
        exemplo: "\u201CIsso se deve, sobretudo, a [CAUSA 1] e a [CAUSA 2], fatores discutidos a seguir.\u201D",
      },
    ],
  },
  {
    id: "causa",
    numero: 2,
    nome: "Causa",
    subtitulo: "Desenvolvimento 1",
    competencias: [3, 4],
    objetivo: "Provar, com repertório, por que a situação apresentada é de fato um problema.",
    slots: [
      {
        rotulo: "TÓPICO FRASAL",
        dica: "Retome a primeira causa anunciada na tese, com um conectivo fixo de abertura de parágrafo.",
        exemplo: "\u201CEm primeiro lugar, é fundamental compreender que [CAUSA 1].\u201D",
      },
      {
        rotulo: "REPERTÓRIO CORINGA",
        dica: "Encaixe uma carta do seu Banco de Repertório que sustente essa causa.",
        exemplo: "\u201CNesse sentido, o sociólogo Zygmunt Bauman descreve a contemporaneidade como uma \u2018modernidade líquida\u2019\u2026\u201D",
      },
      {
        rotulo: "ANÁLISE",
        dica: "Uma frase fixa que conecta o repertório de volta ao tema específico do dia.",
        exemplo: "\u201CDiante disso, evidencia-se que [conexão entre o repertório e o problema do tema].\u201D",
      },
      {
        rotulo: "FECHO",
        dica: "Feche o parágrafo reforçando a ideia central, sem repetir a mesma palavra do tópico frasal.",
        exemplo: "\u201CLogo, fica claro que [reforço da causa 1].\u201D",
      },
    ],
  },
  {
    id: "trava",
    numero: 3,
    nome: "Trava",
    subtitulo: "Desenvolvimento 2",
    competencias: [3, 4],
    objetivo: "Mostrar o que trava a solução do problema — o obstáculo por trás da causa.",
    slots: [
      {
        rotulo: "TÓPICO FRASAL",
        dica: "Apresente a segunda causa/obstáculo anunciado na tese.",
        exemplo: "\u201CAdemais, soma-se a esse cenário o fato de que [CAUSA 2].\u201D",
      },
      {
        rotulo: "REPERTÓRIO CORINGA",
        dica: "Use uma carta diferente da que você jogou no parágrafo anterior.",
        exemplo: "\u201CA esse respeito, vale retomar o pensamento de Paulo Freire sobre a educação como prática da liberdade\u2026\u201D",
      },
      {
        rotulo: "ANÁLISE",
        dica: "Conecte o repertório ao obstáculo específico do tema.",
        exemplo: "\u201CPercebe-se, assim, que [conexão entre o repertório e o obstáculo do tema].\u201D",
      },
      {
        rotulo: "FECHO",
        dica: "Encerre reforçando que esse obstáculo é o que impede o problema de ser resolvido — prepare o terreno para a proposta.",
        exemplo: "\u201CPortanto, torna-se evidente que [reforço da causa 2], o que exige uma resposta efetiva.\u201D",
      },
    ],
  },
  {
    id: "jogada",
    numero: 4,
    nome: "Jogada",
    subtitulo: "Conclusão · Proposta de intervenção",
    competencias: [5],
    objetivo: "Fechar o texto com uma proposta completa, garantindo os 5 elementos numa fórmula fixa e memorizável.",
    formula: "Portanto, [AGENTE] deve/deverá [AÇÃO], por meio de/mediante [MODO/MEIO], a fim de/de modo a [EFEITO]. [DETALHAMENTO].",
    slots: [
      { rotulo: "AGENTE", dica: "Quem executa a ação? (Governo Federal, escolas, mídia, ONGs, famílias...)", exemplo: "\u201C...o Ministério da Educação...\u201D" },
      { rotulo: "AÇÃO", dica: "O que deve ser feito, de forma concreta e específica?", exemplo: "\u201C...deve criar programas de apoio psicológico nas escolas...\u201D" },
      { rotulo: "MODO/MEIO", dica: "Como? Por meio de qual ferramenta, lei ou parceria?", exemplo: "\u201C...por meio de parcerias com universidades e postos de saúde...\u201D" },
      { rotulo: "EFEITO", dica: "Para quê? Qual mudança social isso gera?", exemplo: "\u201C...a fim de reduzir os índices de adoecimento mental entre jovens...\u201D" },
      { rotulo: "DETALHAMENTO", dica: "Detalhe um dos elementos acima: prazo, público prioritário ou parceria específica.", exemplo: "\u201CTal medida deve priorizar, num primeiro momento, escolas da rede pública.\u201D" },
    ],
  },
];

/* ======================================================================
   DADOS — Banco de Repertório Coringa (10 cartas)
   ====================================================================== */
export const REPERTORIO = [
  {
    id: "contrato-social",
    numero: 1,
    titulo: "Contrato Social",
    autores: "Hobbes, Locke, Rousseau",
    categorias: ["Segurança", "Sociedade", "Educação"],
    nucleo: "O Estado existe porque abrimos mão de parte da nossa liberdade em troca de proteção coletiva.",
    explicacao: "Pensadores como Hobbes, Locke e Rousseau descreveram a vida em sociedade como um pacto: cada indivíduo cede parcela da própria liberdade ao Estado em troca de segurança e da garantia de direitos. Quando esse pacto falha — quando o Estado não protege nem inclui —, abre-se espaço para o problema discutido no tema.",
    modelo: "Segundo a teoria contratualista, consolidada por pensadores como Hobbes e Locke, cabe ao Estado garantir a proteção e os direitos dos indivíduos em troca da parcela de liberdade que cedem a ele — pacto que, no cenário de [TEMA], mostra-se comprometido.",
  },
  {
    id: "constituicao-88",
    numero: 2,
    titulo: "Constituição de 1988",
    autores: "Art. 5º e Art. 6º",
    categorias: ["Universal"],
    nucleo: "A Constituição Cidadã promete direitos que, na prática, nem sempre chegam a todos.",
    explicacao: "O artigo 5º garante direitos individuais e o artigo 6º lista os direitos sociais — saúde, educação, trabalho, moradia, lazer, segurança. É o repertório mais versátil que existe: praticamente qualquer tema pode ser lido como um direito previsto na Constituição que ainda não se efetivou de fato.",
    modelo: "Ainda que a Constituição Federal de 1988 assegure, em seu art. 6º, o acesso [à saúde / à educação / à moradia] como direito social, tal previsão legal esbarra na realidade de [TEMA].",
  },
  {
    id: "dudh",
    numero: 3,
    titulo: "Declaração Universal dos Direitos Humanos",
    autores: "ONU, 1948",
    categorias: ["Universal", "Comportamento"],
    nucleo: "Depois da Segunda Guerra, o mundo prometeu nunca mais tratar a dignidade humana como negociável.",
    explicacao: "Redigida em 1948, logo após os horrores da Segunda Guerra Mundial, a Declaração afirma a dignidade como atributo inegociável de qualquer pessoa. Funciona bem em temas que envolvem alguma forma de exclusão, discriminação ou negação de direitos básicos.",
    modelo: "A Declaração Universal dos Direitos Humanos, redigida em 1948 sob os escombros da Segunda Guerra Mundial, prevê a dignidade como atributo inegociável de todo ser humano — princípio que, no Brasil, esbarra na realidade de [TEMA].",
  },
  {
    id: "revolucao-industrial",
    numero: 4,
    titulo: "Revolução Industrial",
    autores: "Séc. XVIII\u2013XIX",
    categorias: ["Meio Ambiente", "Tecnologia", "Sociedade"],
    nucleo: "Todo salto tecnológico, desde o século XVIII, veio acompanhado de um custo social que alguém precisou pagar.",
    explicacao: "A Revolução Industrial inaugurou o modelo produtivo moderno: mais eficiência e riqueza de um lado, trabalho precário e degradação ambiental do outro. É um paralelo direto para qualquer tema que envolva tecnologia, trabalho ou meio ambiente.",
    modelo: "Desde a Revolução Industrial, o avanço tecnológico caminha ao lado de efeitos colaterais sociais e ambientais — dinâmica que se repete hoje na questão de [TEMA].",
  },
  {
    id: "bauman",
    numero: 5,
    titulo: "Modernidade Líquida",
    autores: "Zygmunt Bauman",
    categorias: ["Tecnologia", "Comportamento", "Sociedade"],
    nucleo: "Vivemos um tempo de vínculos frágeis, descartáveis e sempre prontos para mudar de forma.",
    explicacao: "O sociólogo polonês Zygmunt Bauman usa a imagem da \u201Cliquidez\u201D para descrever relações, identidades e certezas que já não têm a solidez de antes — tudo é provisório, tudo pode ser substituído. Encaixa bem em temas sobre tecnologia, relações humanas, consumo e saúde mental.",
    modelo: "O sociólogo Zygmunt Bauman denomina \u2018líquida\u2019 a sociedade contemporânea, marcada pela fragilidade dos vínculos e pela urgência do descartável — chave de leitura útil para compreender [TEMA].",
  },
  {
    id: "paulo-freire",
    numero: 6,
    titulo: "Educação Libertadora",
    autores: "Paulo Freire",
    categorias: ["Educação", "Sociedade"],
    nucleo: "Educação de verdade não é depositar informação — é formar gente capaz de ler o próprio mundo.",
    explicacao: "Para o educador brasileiro Paulo Freire, referência mundial em pedagogia, educar é emancipar: dar à pessoa ferramentas para compreender e transformar sua realidade. Quando esse acesso é negado, um ciclo de exclusão se perpetua.",
    modelo: "Para o educador Paulo Freire, referência mundial em pedagogia, a educação é o principal instrumento de emancipação e leitura crítica do mundo — papel que se vê comprometido diante de [TEMA].",
  },
  {
    id: "grecia-antiga",
    numero: 7,
    titulo: "Ágora e Cidadania",
    autores: "Grécia Antiga",
    categorias: ["Educação", "Sociedade", "Comportamento"],
    nucleo: "A democracia nasceu na praça pública — mas nem todos podiam entrar nela.",
    explicacao: "A Grécia Antiga é o berço da democracia e do debate público na ágora. Só que a cidadania plena já nascia restrita: mulheres, estrangeiros e escravizados ficavam de fora. É um paralelo elegante para discutir quem, ainda hoje, fica de fora do pleno exercício da cidadania.",
    modelo: "Desde a Grécia Antiga, berço da democracia, o pleno exercício da cidadania sempre esteve condicionado ao acesso — outrora restrito por lei, hoje frequentemente restrito por barreiras ligadas a [TEMA].",
  },
  {
    id: "era-vargas",
    numero: 8,
    titulo: "CLT — Era Vargas",
    autores: "1943",
    categorias: ["Sociedade"],
    nucleo: "Os direitos trabalhistas do Brasil moderno nasceram há mais de 80 anos — e ainda não chegam a todos.",
    explicacao: "A Consolidação das Leis do Trabalho, de 1943, foi um marco na proteção ao trabalhador brasileiro. Décadas depois, categorias inteiras — trabalho informal, doméstico, digital — ainda ficam à margem dessa proteção.",
    modelo: "Embora a Consolidação das Leis do Trabalho, de 1943, tenha representado um marco na proteção ao trabalhador brasileiro, oito décadas depois persistem lacunas evidentes relacionadas a [TEMA].",
  },
  {
    id: "byung-chul-han",
    numero: 9,
    titulo: "Sociedade do Cansaço",
    autores: "Byung-Chul Han",
    categorias: ["Saúde", "Tecnologia", "Comportamento"],
    nucleo: "Hoje ninguém precisa nos vigiar — nós mesmos nos cobramos um desempenho sem limites.",
    explicacao: "O filósofo Byung-Chul Han argumenta que a sociedade contemporânea trocou a repressão externa pela autoexploração: cada um se torna seu próprio patrão exigente, sempre em busca de mais produtividade. Chave poderosa para temas de saúde mental, trabalho e tecnologia.",
    modelo: "O filósofo Byung-Chul Han descreve a sociedade atual como uma \u2018sociedade do cansaço\u2019, em que o indivíduo se torna explorador de si mesmo em busca de produtividade ilimitada — fenômeno que dialoga diretamente com [TEMA].",
  },
  {
    id: "ods-onu",
    numero: 10,
    titulo: "Agenda 2030 · ODS",
    autores: "ONU, 2015",
    categorias: ["Universal", "Meio Ambiente"],
    nucleo: "A ONU já mapeou, em 17 metas, praticamente todos os problemas que uma redação de ENEM pode cobrar.",
    explicacao: "Em 2015, a ONU estabeleceu 17 Objetivos de Desenvolvimento Sustentável — de erradicar a pobreza a garantir educação de qualidade e cidades sustentáveis. É o repertório perfeito para fortalecer a Jogada (proposta de intervenção), citando um organismo internacional como argumento de autoridade.",
    modelo: "Tal descompasso contraria diretamente as metas da Agenda 2030 da ONU, sobretudo o Objetivo de Desenvolvimento Sustentável relacionado a [TEMA], o que reforça a urgência de uma resposta efetiva.",
  },
];

export const CATEGORIAS = ["Saúde", "Educação", "Segurança", "Comportamento", "Meio Ambiente", "Tecnologia", "Sociedade"];

/* ======================================================================
   DADOS — Conectivos por função
   ====================================================================== */
export const CONECTIVOS = [
  { funcao: "Causa", pergunta: "Por quê?", palavras: ["porque", "já que", "uma vez que", "devido a", "em razão de", "na medida em que"] },
  { funcao: "Consequência", pergunta: "E daí?", palavras: ["portanto", "por isso", "de modo que", "assim", "consequentemente", "dessa forma"] },
  { funcao: "Oposição / Contraste", pergunta: "Mas e se não?", palavras: ["mas", "porém", "contudo", "entretanto", "no entanto", "embora", "apesar de"] },
  { funcao: "Adição", pergunta: "O que mais?", palavras: ["além disso", "ademais", "não só... mas também", "outrossim", "somado a isso"] },
  { funcao: "Conclusão", pergunta: "Em resumo?", palavras: ["portanto", "por conseguinte", "em suma", "dessa maneira", "sendo assim"] },
  { funcao: "Finalidade", pergunta: "Para quê?", palavras: ["para que", "a fim de que", "com o objetivo de", "com o intuito de", "de modo a"] },
  { funcao: "Comparação", pergunta: "Parecido com o quê?", palavras: ["assim como", "tal qual", "do mesmo modo que", "tanto quanto"] },
];

/* ======================================================================
   DADOS — Os 5 elementos da Proposta de Intervenção (Competência V)
   ====================================================================== */
export const ELEMENTOS = [
  { id: "agente", nome: "Agente", pergunta: "Quem faz?", explicacao: "O ator social responsável por executar a ação — governo federal, escolas, ONGs, mídia, família, empresas. Evite agentes vagos como \u2018alguém\u2019 ou \u2018as pessoas\u2019 sem especificar quem." },
  { id: "acao", nome: "Ação", pergunta: "O que deve ser feito?", explicacao: "A atitude concreta proposta para atacar o problema. Precisa ser específica: \u2018criar programas de triagem auditiva nas escolas\u2019 vale ponto; \u2018tomar medidas\u2019 é vago demais e não conta." },
  { id: "modo", nome: "Modo/Meio", pergunta: "Como? Por meio de quê?", explicacao: "O caminho prático para a ação acontecer — uma lei, uma campanha, uma parceria, um investimento. É o que torna a proposta exequível, não apenas desejável." },
  { id: "efeito", nome: "Efeito", pergunta: "Para quê? Com que finalidade?", explicacao: "O resultado esperado da ação — o que muda na sociedade se a proposta for aplicada. Conecta a proposta de volta ao problema apresentado na introdução." },
  { id: "detalhamento", nome: "Detalhamento", pergunta: "Dá pra detalhar um desses?", explicacao: "Um acréscimo de informação a qualquer um dos elementos anteriores — um prazo, um público prioritário, uma parceria específica. É o elemento que fecha com chave de ouro e garante a nota máxima." },
];

/* ======================================================================
   DADOS — As 5 Competências (visão rápida)
   ====================================================================== */
export const COMPETENCIAS = [
  { numero: 1, nome: "Norma culta", foco: "Domínio da escrita formal: gramática, ortografia, pontuação e escolha de registro.", dica: "Releia frase por frase. Evite gírias, marcas de oralidade e repetição de palavras." },
  { numero: 2, nome: "Compreensão do tema", foco: "Entender exatamente o que a proposta pede e discutir dentro do texto dissertativo-argumentativo, com repertório de outras áreas.", dica: "Cite o tema (com outras palavras) em cada parágrafo. Use ao menos 2 repertórios além dos textos motivadores." },
  { numero: 3, nome: "Argumentação", foco: "Selecionar, organizar e relacionar informações, fatos e opiniões de forma consistente, em defesa de um ponto de vista.", dica: "Cada parágrafo precisa de uma ideia central clara — nunca afirmações soltas sem porquê." },
  { numero: 4, nome: "Coesão", foco: "Articular as partes do texto com conectivos variados, sem repetição.", dica: "Troque de conectivo a cada parágrafo. Nunca comece dois parágrafos com a mesma palavra." },
  { numero: 5, nome: "Proposta de intervenção", foco: "Apresentar uma proposta detalhada, com os 5 elementos, respeitando os direitos humanos.", dica: "Confira se a sua Jogada tem os 5 elementos: Agente + Ação + Modo/Meio + Efeito + Detalhamento." },
];

/* ======================================================================
   DADOS — Temas de treino (28, em 7 categorias) com textos de apoio
   no formato do ENEM: TEXTO I / TEXTO II + comando.
   Textos originais, escritos para fins de estudo — não são transcrições
   de provas reais, mas seguem a mesma lógica de contextualização.
   ====================================================================== */
export const COMANDO_PADRAO =
  "Com base nos textos de apoio e nos conhecimentos construídos ao longo da sua formação, redija um texto dissertativo-argumentativo, em modalidade escrita formal da língua portuguesa, sobre o tema indicado, apresentando proposta de intervenção que respeite os direitos humanos. Selecione, organize e relacione argumentos e fatos para defender seu ponto de vista, de forma coerente e coesa.";

export const TEMAS = [
  {
    categoria: "Saúde",
    tema: "Desafios para a saúde mental de jovens no ambiente escolar",
    textos: [
      { rotulo: "TEXTO I", corpo: "Segundo especialistas em psicologia escolar, cresce a cada ano o número de adolescentes que relatam sintomas de ansiedade e esgotamento emocional. Professores dizem ter dificuldade em identificar esses casos a tempo, e muitas escolas públicas não contam com psicólogos ou orientadores educacionais em seu quadro permanente." },
      { rotulo: "TEXTO II", corpo: "A adolescência é reconhecida como um período de particular vulnerabilidade psicológica, no qual boa parte dos transtornos mentais que acompanham o indivíduo pela vida adulta já se manifesta. Ainda assim, o tema segue cercado de estigma dentro e fora da sala de aula, o que afasta muitos jovens do cuidado necessário." },
    ],
  },
  {
    categoria: "Saúde",
    tema: "Desafios do acesso a medicamentos de alto custo pelo Sistema Único de Saúde",
    textos: [
      { rotulo: "TEXTO I", corpo: "Pacientes com doenças raras ou crônicas graves frequentemente dependem de medicamentos de alto custo, cujo preço pode superar o orçamento de uma família inteira. Para muitos, o único caminho é recorrer à Justiça, em processos que se arrastam por anos enquanto o tratamento é adiado." },
      { rotulo: "TEXTO II", corpo: "O Sistema Único de Saúde prevê a distribuição gratuita de medicamentos considerados essenciais, mas a incorporação de novos tratamentos ao sistema público é lenta e depende de avaliações técnicas e orçamentárias — e, cada vez mais, de decisões judiciais que nem sempre consideram o impacto no orçamento coletivo da saúde." },
    ],
  },
  {
    categoria: "Saúde",
    tema: "Subnotificação e o desafio de cuidar das doenças raras no Brasil",
    textos: [
      { rotulo: "TEXTO I", corpo: "Uma doença é considerada rara quando afeta poucas pessoas a cada grupo de habitantes — ainda assim, somadas, elas atingem milhões de brasileiros. Por serem pouco conhecidas até entre profissionais de saúde, o diagnóstico correto pode demorar anos, período em que o paciente circula por diferentes especialistas sem resposta." },
      { rotulo: "TEXTO II", corpo: "Associações de pacientes apontam que a falta de dados oficiais consolidados sobre doenças raras dificulta o planejamento de políticas públicas voltadas a esse grupo. Sem registro adequado, esses pacientes tendem a ficar fora das prioridades de pesquisa, de produção de medicamentos e de campanhas de conscientização." },
    ],
  },
  {
    categoria: "Saúde",
    tema: "Sedentarismo e os riscos à saúde da população nas grandes cidades",
    textos: [
      { rotulo: "TEXTO I", corpo: "O ritmo das grandes cidades, somado à falta de espaços públicos seguros para a prática de exercícios, tem reduzido o tempo que as pessoas dedicam à atividade física. Longas jornadas de trabalho e deslocamentos extensos deixam pouco espaço na rotina para o cuidado com o corpo." },
      { rotulo: "TEXTO II", corpo: "Organismos internacionais de saúde recomendam a prática regular de atividade física como uma das formas mais eficazes de prevenir doenças cardiovasculares, diabetes e outros males associados ao sedentarismo. Mesmo assim, grande parte da população urbana não atinge o mínimo de exercício recomendado por semana." },
    ],
  },
  {
    categoria: "Educação",
    tema: "Desafios para a redução da evasão escolar no ensino médio brasileiro",
    textos: [
      { rotulo: "TEXTO I", corpo: "Entre os motivos mais citados por jovens que abandonam a escola estão a necessidade de trabalhar para complementar a renda familiar, a distância entre a escola e a residência e a sensação de que o conteúdo estudado está distante da realidade vivida fora da sala de aula." },
      { rotulo: "TEXTO II", corpo: "Programas de permanência escolar, como bolsas e transferência de renda condicionada à frequência, têm se mostrado eficazes na redução do abandono, mas ainda alcançam apenas parte dos estudantes em situação de vulnerabilidade. Especialistas defendem currículos mais conectados à realidade dos alunos como forma complementar de enfrentar a evasão." },
    ],
  },
  {
    categoria: "Educação",
    tema: "Desigualdade no acesso ao ensino técnico e profissionalizante no Brasil",
    textos: [
      { rotulo: "TEXTO I", corpo: "Enquanto em muitos países desenvolvidos o ensino técnico é uma via valorizada e concorrida, no Brasil ele ainda ocupa lugar secundário diante do ensino puramente acadêmico, sendo procurado, muitas vezes, apenas por quem não teve acesso a outras oportunidades educacionais." },
      { rotulo: "TEXTO II", corpo: "A oferta de vagas em institutos federais e escolas técnicas está concentrada principalmente nas capitais e regiões metropolitanas, o que deixa estudantes do interior com opções limitadas. Ampliar esse acesso é apontado por especialistas como caminho para reduzir a desigualdade educacional e preparar jovens para o mercado de trabalho." },
    ],
  },
  {
    categoria: "Educação",
    tema: "O papel da leitura na formação crítica dos estudantes brasileiros",
    textos: [
      { rotulo: "TEXTO I", corpo: "Pesquisas sobre hábitos de leitura no Brasil mostram que grande parte da população lê poucos livros por ano, número que cai ainda mais entre estudantes de escolas públicas com menor acesso a bibliotecas e acervos atualizados." },
      { rotulo: "TEXTO II", corpo: "Educadores defendem que a leitura vai além da decodificação de palavras: ela desenvolve a capacidade de interpretar, argumentar e formar opinião própria diante de diferentes discursos. Sem esse repertório, o estudante fica mais vulnerável à desinformação e menos preparado para o exercício pleno da cidadania." },
    ],
  },
  {
    categoria: "Educação",
    tema: "Valorização da carreira docente como caminho para melhorar a educação no Brasil",
    textos: [
      { rotulo: "TEXTO I", corpo: "Levantamentos frequentemente apontam a carreira docente como uma das menos procuradas por jovens ingressantes no ensino superior, resultado de salários pouco competitivos, jornadas exaustivas e da desvalorização social da profissão." },
      { rotulo: "TEXTO II", corpo: "Países com bons resultados em avaliações internacionais de educação costumam ter em comum a seleção rigorosa e a valorização salarial de seus professores. No Brasil, a falta de planos de carreira atrativos afasta talentos da docência e compromete a qualidade do ensino a longo prazo." },
    ],
  },
  {
    categoria: "Segurança",
    tema: "Desafios para o enfrentamento da superlotação do sistema prisional brasileiro",
    textos: [
      { rotulo: "TEXTO I", corpo: "Presídios brasileiros frequentemente abrigam um número de detentos muito superior à sua capacidade projetada, resultado que se soma à falta de investimento em novas unidades e à lentidão de parte dos processos judiciais, que mantêm presos provisórios por longos períodos." },
      { rotulo: "TEXTO II", corpo: "Especialistas em segurança pública apontam que a superlotação carcerária dificulta qualquer política de ressocialização, favorece o domínio de facções sobre a rotina das unidades e contribui para que o sistema atue, na prática, como fator de reincidência em vez de reintegração à sociedade." },
    ],
  },
  {
    categoria: "Segurança",
    tema: "Educação para o trânsito como estratégia de redução da violência viária",
    textos: [
      { rotulo: "TEXTO I", corpo: "Acidentes de trânsito estão entre as principais causas de morte de jovens no Brasil, muitos deles evitáveis com medidas simples de prevenção, fiscalização e respeito às normas de circulação por parte de motoristas, ciclistas e pedestres." },
      { rotulo: "TEXTO II", corpo: "Cidades que investem em educação para o trânsito desde a infância, aliada a campanhas permanentes e à fiscalização eletrônica, registram queda expressiva no número de acidentes graves. No Brasil, esse tipo de investimento costuma ser tratado como secundário diante de outras prioridades orçamentárias." },
    ],
  },
  {
    categoria: "Segurança",
    tema: "Segurança pública e o desafio de garantir direitos em regiões periféricas",
    textos: [
      { rotulo: "TEXTO I", corpo: "Moradores de regiões periféricas relatam, com frequência, sentir-se desassistidos pelo poder público em relação à segurança, convivendo tanto com a violência armada quanto com abordagens policiais que nem sempre respeitam seus direitos básicos." },
      { rotulo: "TEXTO II", corpo: "Estudos sobre segurança pública apontam que políticas eficazes combinam presença policial qualificada com investimento social — em educação, cultura, esporte e geração de renda. Isolar a segurança pública de outras políticas sociais tende a produzir resultados apenas temporários." },
    ],
  },
  {
    categoria: "Segurança",
    tema: "Impunidade e a sensação de insegurança social no Brasil",
    textos: [
      { rotulo: "TEXTO I", corpo: "Pesquisas de opinião frequentemente mostram que parte considerável da população brasileira não confia plenamente nas instituições responsáveis por investigar crimes e punir responsáveis, o que alimenta um sentimento de impunidade generalizada." },
      { rotulo: "TEXTO II", corpo: "Para especialistas em direito e segurança pública, a sensação de impunidade não decorre apenas da leniência das leis, mas principalmente da lentidão processual e da falta de estrutura de investigação — fatores que fazem muitos crimes nunca chegarem a julgamento." },
    ],
  },
  {
    categoria: "Comportamento",
    tema: "Padrões de beleza e seus impactos na saúde emocional dos jovens",
    textos: [
      { rotulo: "TEXTO I", corpo: "Redes sociais tornaram-se, para muitos adolescentes, uma vitrine constante de corpos e rotinas idealizadas, o que amplia a comparação social e pode contribuir para quadros de ansiedade, baixa autoestima e até transtornos alimentares entre os mais jovens." },
      { rotulo: "TEXTO II", corpo: "Psicólogos que atendem adolescentes relatam aumento na procura por atendimento relacionado à insatisfação com a própria imagem corporal, fenômeno agravado pelo uso de filtros e edições de fotos que criam padrões de beleza praticamente inatingíveis na vida real." },
    ],
  },
  {
    categoria: "Comportamento",
    tema: "Etarismo e o lugar do idoso na sociedade brasileira",
    textos: [
      { rotulo: "TEXTO I", corpo: "O preconceito relacionado à idade avançada, conhecido como etarismo, aparece tanto em situações sutis — como a infantilização de idosos em conversas cotidianas — quanto em formas mais graves, como a dificuldade de recolocação no mercado de trabalho após certa idade." },
      { rotulo: "TEXTO II", corpo: "Com o envelhecimento populacional em curso no Brasil, especialistas alertam para a urgência de repensar espaços urbanos, serviços públicos e políticas de trabalho, de forma a garantir que a população idosa continue ativa, respeitada e incluída na vida social." },
    ],
  },
  {
    categoria: "Comportamento",
    tema: "Solidão na era da hiperconexão digital",
    textos: [
      { rotulo: "TEXTO I", corpo: "Ainda que permanentemente conectados por redes sociais e aplicativos de mensagem, pesquisadores observam que muitos jovens relatam sentir-se cada vez mais sozinhos — um paradoxo entre a quantidade de interações digitais e a qualidade dos vínculos afetivos." },
      { rotulo: "TEXTO II", corpo: "Sociólogos apontam que a substituição gradual do convívio presencial por interações mediadas por telas pode enfraquecer habilidades sociais e a capacidade de lidar com conflitos interpessoais, fatores associados ao aumento de quadros de isolamento, sobretudo entre adolescentes e idosos." },
    ],
  },
  {
    categoria: "Comportamento",
    tema: "Intolerância religiosa no espaço público brasileiro",
    textos: [
      { rotulo: "TEXTO I", corpo: "Apesar de a Constituição brasileira garantir a liberdade de crença, casos de intolerância religiosa seguem sendo registrados em diferentes regiões do país, indo de piadas e comentários depreciativos a ataques a templos e agressões físicas contra praticantes de religiões minoritárias." },
      { rotulo: "TEXTO II", corpo: "Praticantes de religiões de matriz africana costumam ser os mais atingidos por episódios de intolerância no Brasil, o que revela uma sobreposição entre discriminação religiosa e racismo estrutural, exigindo políticas de enfrentamento que considerem essa dupla dimensão do problema." },
    ],
  },
  {
    categoria: "Meio Ambiente",
    tema: "Gestão de resíduos sólidos como desafio das grandes cidades brasileiras",
    textos: [
      { rotulo: "TEXTO I", corpo: "Grande parte dos municípios brasileiros ainda destina seus resíduos a lixões a céu aberto em vez de aterros sanitários adequados, prática que contamina o solo e os lençóis freáticos e compromete a saúde das comunidades do entorno." },
      { rotulo: "TEXTO II", corpo: "A coleta seletiva e a reciclagem avançam lentamente no país, esbarrando na falta de infraestrutura municipal e na baixa adesão da população. Especialistas em gestão ambiental defendem que a educação sobre descarte correto, aliada a incentivos econômicos, pode acelerar essa transição." },
    ],
  },
  {
    categoria: "Meio Ambiente",
    tema: "Acesso à água potável em comunidades isoladas do Brasil",
    textos: [
      { rotulo: "TEXTO I", corpo: "Enquanto grandes centros urbanos enfrentam episódios pontuais de escassez hídrica, comunidades rurais e isoladas convivem, muitas vezes, com a falta estrutural de acesso à água tratada, dependendo de poços, cisternas ou caminhões-pipa para suprir necessidades básicas." },
      { rotulo: "TEXTO II", corpo: "Programas de captação de água da chuva por meio de cisternas mostraram resultados positivos em regiões historicamente afetadas pela seca, mas sua expansão ainda é insuficiente diante da extensão do território brasileiro e da diversidade de realidades locais que exigem soluções específicas." },
    ],
  },
  {
    categoria: "Meio Ambiente",
    tema: "Desmatamento e seus impactos socioeconômicos no Brasil",
    textos: [
      { rotulo: "TEXTO I", corpo: "Além da perda de biodiversidade, o desmatamento de biomas como a Amazônia e o Cerrado altera o regime de chuvas em regiões inteiras, afetando diretamente a agricultura e a segurança hídrica de populações que dependem desses ecossistemas para sobreviver." },
      { rotulo: "TEXTO II", corpo: "Comunidades tradicionais e povos indígenas costumam ser os primeiros a sentir os efeitos do desmatamento em seus territórios, com a redução de áreas de caça, pesca e cultivo. Conciliar desenvolvimento econômico e preservação ambiental segue como um dos maiores desafios do país." },
    ],
  },
  {
    categoria: "Meio Ambiente",
    tema: "Descarte de lixo eletrônico e seus riscos ambientais no Brasil",
    textos: [
      { rotulo: "TEXTO I", corpo: "O consumo acelerado de smartphones, computadores e outros aparelhos eletrônicos gera um volume crescente de lixo eletrônico, que, quando descartado de forma incorreta, libera metais pesados e substâncias tóxicas no solo e na água." },
      { rotulo: "TEXTO II", corpo: "Pontos de coleta específicos para eletrônicos ainda são escassos na maior parte das cidades brasileiras, e boa parte da população desconhece sua localização. Ampliar a logística reversa desses produtos é apontado por especialistas como medida urgente de política ambiental." },
    ],
  },
  {
    categoria: "Tecnologia",
    tema: "Desinformação e o desafio da checagem de fatos nas redes sociais",
    textos: [
      { rotulo: "TEXTO I", corpo: "A velocidade com que uma informação falsa se espalha nas redes sociais costuma ser muito maior do que a de sua correção, o que faz com que boatos e notícias fabricadas continuem influenciando decisões e opiniões mesmo depois de desmentidos." },
      { rotulo: "TEXTO II", corpo: "Agências de checagem de fatos surgiram como resposta a esse cenário, mas especialistas apontam que a solução mais eficaz no longo prazo é o investimento em educação midiática, capacitando os próprios usuários a identificar sinais de conteúdo falso antes de compartilhá-lo." },
    ],
  },
  {
    categoria: "Tecnologia",
    tema: "Exclusão digital da população idosa no Brasil",
    textos: [
      { rotulo: "TEXTO I", corpo: "Serviços que antes eram presenciais — agendamentos médicos, operações bancárias e até programas sociais — migraram progressivamente para aplicativos e sites, deixando parte da população idosa, menos familiarizada com a tecnologia, em desvantagem no acesso a direitos básicos." },
      { rotulo: "TEXTO II", corpo: "Iniciativas de letramento digital voltadas a idosos, promovidas por bibliotecas, centros comunitários e universidades, têm ajudado a reduzir essa distância, mas ainda alcançam uma pequena parcela da população idosa diante da velocidade com que novos serviços se tornam exclusivamente digitais." },
    ],
  },
  {
    categoria: "Tecnologia",
    tema: "Uso excessivo de telas e seus efeitos no desenvolvimento infantil",
    textos: [
      { rotulo: "TEXTO I", corpo: "Pediatras têm alertado para o aumento do tempo que crianças pequenas passam diante de telas, muitas vezes utilizadas como forma de entretenimento ou mesmo de \u2018babá eletrônica\u2019 por famílias com pouco tempo disponível." },
      { rotulo: "TEXTO II", corpo: "Estudos em desenvolvimento infantil associam o uso excessivo e precoce de telas a atrasos na fala, dificuldades de concentração e menor interação social entre crianças pequenas, reforçando a recomendação de limitar esse tempo especialmente nos primeiros anos de vida." },
    ],
  },
  {
    categoria: "Tecnologia",
    tema: "Regulação da inteligência artificial no cotidiano das pessoas",
    textos: [
      { rotulo: "TEXTO I", corpo: "Sistemas de inteligência artificial já influenciam decisões que vão da concessão de crédito bancário à triagem de currículos em processos seletivos, muitas vezes sem que as pessoas afetadas saibam exatamente como o sistema chegou a determinado resultado." },
      { rotulo: "TEXTO II", corpo: "Diferentes países discutem hoje marcos regulatórios para o uso de inteligência artificial, buscando equilibrar o incentivo à inovação tecnológica com a proteção de direitos como privacidade, não discriminação e transparência nas decisões automatizadas que afetam a vida das pessoas." },
    ],
  },
  {
    categoria: "Sociedade",
    tema: "Invisibilidade da população em situação de rua nas grandes cidades",
    textos: [
      { rotulo: "TEXTO I", corpo: "Pessoas em situação de rua costumam enfrentar, além da ausência de moradia, a dificuldade de acessar direitos básicos como documentação, atendimento de saúde e programas sociais, que muitas vezes exigem um endereço fixo para o cadastro." },
      { rotulo: "TEXTO II", corpo: "Especialistas em política urbana defendem que soluções eficazes para essa população vão além do acolhimento emergencial em abrigos, exigindo programas de moradia, requalificação profissional e acompanhamento psicossocial capazes de romper o ciclo que as mantém nas ruas." },
    ],
  },
  {
    categoria: "Sociedade",
    tema: "Desafios para a inclusão de pessoas com deficiência no Brasil",
    textos: [
      { rotulo: "TEXTO I", corpo: "Apesar de leis que garantem acessibilidade em espaços públicos, transporte e ambientes de trabalho, pessoas com deficiência ainda enfrentam barreiras físicas e atitudinais no dia a dia, desde calçadas sem adaptação até preconceitos velados em processos seletivos de emprego." },
      { rotulo: "TEXTO II", corpo: "A inclusão plena de pessoas com deficiência depende não apenas do cumprimento de leis de acessibilidade, mas de uma mudança cultural que reconheça suas capacidades e as inclua efetivamente em espaços de educação, trabalho e lazer — não apenas em cotas formais." },
    ],
  },
  {
    categoria: "Sociedade",
    tema: "Trabalho informal e proteção social no Brasil",
    textos: [
      { rotulo: "TEXTO I", corpo: "Parcela significativa dos trabalhadores brasileiros exerce atividades informais, sem carteira assinada ou qualquer vínculo formal, o que os deixa sem acesso a direitos como férias remuneradas, aposentadoria automática ou seguro-desemprego em caso de perda de renda." },
      { rotulo: "TEXTO II", corpo: "O crescimento de plataformas digitais de trabalho sob demanda ampliou ainda mais essa informalidade, criando uma categoria de trabalhadores que, mesmo prestando serviços de forma contínua, não são reconhecidos como empregados nem têm acesso pleno à proteção social prevista em lei." },
    ],
  },
  {
    categoria: "Sociedade",
    tema: "Representatividade dos povos originários nos meios de comunicação",
    textos: [
      { rotulo: "TEXTO I", corpo: "Povos indígenas raramente ocupam espaço de protagonismo nos principais meios de comunicação brasileiros, aparecendo, quando muito, associados a estereótipos ou a coberturas pontuais de conflitos de terra, o que reforça uma visão distorcida sobre suas culturas." },
      { rotulo: "TEXTO II", corpo: "Iniciativas de comunicação conduzidas por indígenas, como rádios, canais digitais e coletivos de jornalismo próprios, vêm ganhando espaço como forma de contar suas próprias histórias, mas ainda enfrentam dificuldades de financiamento diante da estrutura consolidada da grande mídia." },
    ],
  },
];

export function construirBaralho() {
  const cartas = [];

  CARTAS.forEach((c) => {
    cartas.push({
      id: `carta-${c.id}`,
      baralho: "Estrutura",
      frente: `Carta ${c.numero} — o que entra em \u201C${c.nome}\u201D (${c.subtitulo})?`,
      verso: `${c.slots.map((s) => s.rotulo).join(" \u2192 ")}`,
      extra: c.objetivo,
    });
    c.slots.forEach((s) => {
      cartas.push({
        id: `slot-${c.id}-${s.rotulo}`,
        baralho: "Estrutura",
        frente: `Na carta \u201C${c.nome}\u201D, o que é o slot ${s.rotulo}?`,
        verso: s.dica,
        extra: s.exemplo,
      });
    });
  });

  REPERTORIO.forEach((r) => {
    cartas.push({
      id: `rep-${r.id}`,
      baralho: "Repertório",
      frente: `Carta \u201C${r.titulo}\u201D — para quais temas ela serve?`,
      verso: r.categorias.join(", "),
      extra: r.nucleo,
    });
  });

  ELEMENTOS.forEach((e) => {
    cartas.push({
      id: `elem-${e.id}`,
      baralho: "Proposta",
      frente: `Elemento \u201C${e.nome}\u201D da proposta de intervenção: qual pergunta ele responde?`,
      verso: e.pergunta,
      extra: e.explicacao,
    });
  });

  CONECTIVOS.forEach((c) => {
    cartas.push({
      id: `con-${c.funcao}`,
      baralho: "Conectivos",
      frente: `Cite 3 conectivos de ${c.funcao.toLowerCase()}.`,
      verso: c.palavras.slice(0, 4).join(", "),
      extra: `Pergunta-chave: ${c.pergunta}`,
    });
  });

  COMPETENCIAS.forEach((c) => {
    cartas.push({
      id: `comp-${c.numero}`,
      baralho: "Competências",
      frente: `O que a Competência ${c.numero} avalia?`,
      verso: c.nome,
      extra: c.foco,
    });
  });

  return cartas;
}
export const FLASHCARDS = construirBaralho();
export const BARALHOS = ["Estrutura", "Repertório", "Proposta", "Conectivos", "Competências"];

/* ======================================================================
   ALGORITMO SM-2 (repetição espaçada) + utilidades
   ====================================================================== */
export function hojeISO() {
  return new Date().toISOString().slice(0, 10);
}
export function addDias(base, dias) {
  const d = new Date(base);
  d.setDate(d.getDate() + dias);
  return d.toISOString().slice(0, 10);
}
export function estadoInicialCartao() {
  return { repeticoes: 0, intervalo: 0, ef: 2.5, vence: hojeISO(), ultima: null, acertos: 0, vezes: 0 };
}
// rating: 0 = não lembrei, 1 = difícil, 2 = bom, 3 = fácil
export function sm2(estadoAtual, rating) {
  const estado = estadoAtual || estadoInicialCartao();
  let { repeticoes, intervalo, ef } = estado;
  if (rating === 0) {
    repeticoes = 0;
    intervalo = 1;
    ef = Math.max(1.3, ef - 0.2);
  } else {
    if (repeticoes === 0) intervalo = 1;
    else if (repeticoes === 1) intervalo = 6;
    else intervalo = Math.round(intervalo * ef);

    if (rating === 1) {
      ef = Math.max(1.3, ef - 0.15);
      intervalo = Math.max(1, Math.round(intervalo * 0.8));
    } else if (rating === 3) {
      ef = ef + 0.15;
      intervalo = Math.round(intervalo * 1.3);
    }
    repeticoes += 1;
  }
  return {
    repeticoes,
    intervalo,
    ef: Math.round(ef * 100) / 100,
    vence: addDias(new Date(), intervalo),
    ultima: hojeISO(),
    acertos: (estado.acertos || 0) + (rating >= 2 ? 1 : 0),
    vezes: (estado.vezes || 0) + 1,
  };
}
export function calcularStreak(log) {
  let streak = 0;
  let d = new Date();
  const hoje = hojeISO();
  if (!log[hoje]) d.setDate(d.getDate() - 1);
  while (true) {
    const chave = d.toISOString().slice(0, 10);
    if (log[chave] && log[chave] > 0) {
      streak += 1;
      d.setDate(d.getDate() - 1);
    } else break;
  }
  return streak;
}
export function ultimos7Dias(log) {
  const dias = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const chave = d.toISOString().slice(0, 10);
    dias.push({ data: chave, rotulo: d.toLocaleDateString("pt-BR", { weekday: "short" }).replace(".", ""), qtd: log[chave] || 0 });
  }
  return dias;
}
export function embaralhar(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
