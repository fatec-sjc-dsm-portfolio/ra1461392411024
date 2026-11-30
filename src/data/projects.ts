export interface Project {
  number: string
  semester: string
  name: string
  kind: string
  summary: string
  challenge: string
  solution: string
  contribution: string
  softSkills?: string
  stack: string[]
  url: string
  monogram: string
  className: string
}

export const projects: Project[] = [
  {
    number: '01',
    semester: '1º semestre · 2024/1',
    name: 'Smart Farming',
    kind: 'Plataforma web · Agricultura',
    summary: 'Uma estufa inteligente precisava de uma forma mais simples de registrar e acompanhar os dados coletados pelos sensores.',
    challenge: 'O acompanhamento era feito com arquivos CSV, cartões microSD e planilhas, o que dificultava a consulta remota e a análise histórica dos dados.',
    solution: 'A equipe desenvolveu uma aplicação para organizar registros de sensores e checklists e apresentar a evolução da estufa em tabelas e gráficos interativos.',
    contribution: 'Participei do desenvolvimento da solução, criando parte dos layouts das telas no Figma e implementando as interfaces no frontend. Também trabalhei na comunicação do frontend com a API para conectar as telas aos dados da estufa.',
    softSkills: 'Desenvolvi o trabalho em equipe, aprendi a me adaptar à metodologia Scrum e colaborei com o grupo na organização e no acompanhamento das tarefas do projeto.',
    stack: ['Python', 'Flask', 'MySQL', 'JavaScript', 'Tailwind CSS', 'ApexCharts', 'Docker'],
    url: 'https://github.com/CtrI-Alt-Del/smart-farming',
    monogram: 'SF',
    className: 'farming',
  },
  {
    number: '02',
    semester: '2º semestre · 2024/2',
    name: 'Stocker',
    kind: 'Sistema web · Gestão de estoque',
    summary: 'Uma aplicação para simplificar o controle de produtos, quantidades e informações de estoque.',
    challenge: 'Manter o inventário organizado exige acompanhar produtos e atualizações sem perder consistência entre as operações do sistema.',
    solution: 'O projeto reuniu recursos de gestão de estoque em uma aplicação web, com operações de backend para manter os dados e apoiar o fluxo de uso.',
    contribution: 'Fui responsável pelo desenvolvimento da API do projeto, incluindo rotas, casos de uso, controllers e testes unitários. Também colaborei no design das telas da aplicação.',
    softSkills: 'Aprimorei a colaboração no desenvolvimento de código em grupo, a revisão de pull requests e o alinhamento com a equipe durante o projeto.',
    stack: ['React', 'TypeScript', 'Next.js', 'Prisma', 'Supabase'],
    url: 'https://github.com/CtrI-Alt-Del/stocker',
    monogram: 'ST',
    className: 'stocker',
  },
  {
    number: '03',
    semester: '3º semestre · 2025/1',
    name: 'Chronos',
    kind: 'Sistema web · Gestão do tempo',
    summary: 'Uma ferramenta para equipes registrarem horas, organizarem tarefas e consultarem relatórios de trabalho.',
    challenge: 'Acompanhar o tempo dedicado às atividades e consolidar informações em relatórios pede um fluxo claro para toda a equipe.',
    solution: 'A equipe criou uma plataforma de controle de tempo para registrar horas e tarefas e reunir os dados em relatórios.',
    contribution: 'Atuei como Scrum Master, acompanhando os integrantes durante o desenvolvimento e conduzindo reuniões com o grupo. Também desenvolvi telas no Figma e no código do frontend.',
    softSkills: 'Na minha primeira experiência como Scrum Master, aprendi a lidar com o grupo e a gerenciar o desenvolvimento do projeto. Também desenvolvi a comunicação e a colaboração por meio da documentação e da revisão de pull requests.',
    stack: ['React', 'TypeScript', 'Next.js', 'Java', 'Spring Boot', 'MongoDB'],
    url: 'https://github.com/CtrI-Alt-Del/chronos',
    monogram: 'CH',
    className: 'chronos',
  },
  {
    number: '04',
    semester: '4º semestre · 2025/2',
    name: 'Gaia',
    kind: 'Plataforma web · Monitoramento ambiental',
    summary: 'Uma plataforma para receber dados de estações meteorológicas e torná-los úteis em painéis e relatórios.',
    challenge: 'A Tecsus buscava ampliar o monitoramento ambiental com estações de baixo custo e visualizações que ajudassem a interpretar os dados.',
    solution: 'A equipe desenvolveu um fluxo de coleta, processamento e apresentação de dados meteorológicos, além de uma experiência web com conteúdo educativo.',
    contribution: 'Contribuí nas duas frentes da aplicação: criei telas e implementei recursos no frontend, além de desenvolver a API no backend para integrar os dados do projeto.',
    stack: ['Node.js', 'NestJS', 'MQTT', 'MongoDB', 'PostgreSQL', 'Remix', 'Astro', 'Docker'],
    url: 'https://github.com/CtrI-Alt-Del/gaia',
    monogram: 'GA',
    className: 'gaia',
  },
  {
    number: '05',
    semester: '5º semestre · 2026/1',
    name: 'Animus',
    kind: 'Aplicativo mobile · IA aplicada ao Direito',
    summary: 'Um aplicativo que usa IA para resumir petições e localizar precedentes jurídicos relacionados.',
    challenge: 'Encontrar precedentes relevantes em diferentes tribunais pode consumir tempo diante do volume de decisões e documentos jurídicos.',
    solution: 'A proposta combina análise de texto, busca semântica e dados estruturados para apoiar a pesquisa de precedentes em dispositivos móveis.',
    contribution: 'Atuei como Scrum Master e desenvolvedor cloud. Além de apoiar a organização da equipe, implementei a infraestrutura como código com Pulumi e publiquei os serviços na Google Cloud Platform (GCP).',
    stack: ['Flutter', 'FastAPI', 'PostgreSQL', 'Qdrant', 'Gemini', 'Pulumi', 'Google Cloud'],
    url: 'https://github.com/CtrI-Alt-Del/animus',
    monogram: 'AN',
    className: 'animus',
  },
  {
    number: '06',
    semester: '6º semestre · 2026/2',
    name: 'Shifu',
    kind: 'Assistente virtual · Desenvolvimento de habilidades',
    summary: 'Um assistente de aprendizagem que identifica o ponto de partida do estudante, propõe uma jornada de prática e acompanha sua evolução.',
    challenge: 'A GSW queria explorar o uso de inteligência artificial na educação. O desafio era criar um mentor que entendesse o nível real de cada estudante e sustentasse o aprendizado sem entregar respostas prontas, com utilidade mesmo quando a IA estivesse indisponível.',
    solution: 'A equipe desenvolveu o Shifu, um assistente para organizar objetivos e habilidades, propor diagnósticos e atividades práticas e acompanhar o progresso. O MVP usa Lógica de Programação como caso de validação.',
    contribution: 'Atuei como Scrum Master e contribuí para fluxos de cadastro, confirmação de conta e recuperação de senha, infraestrutura de staging na AWS, CI e telemetria da aplicação.',
    stack: ['React', 'TypeScript', 'TanStack Start', 'FastAPI', 'PostgreSQL', 'pgvector', 'AWS'],
    url: 'https://github.com/CtrI-Alt-Del/shifu',
    monogram: 'SH',
    className: 'shifu',
  },
]
