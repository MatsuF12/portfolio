import type { Project } from '@/types/project';

export const projects = [
  {
    slug: 'ecommerce-platform',
    title: 'Plataforma unificada de e-commerce',
    companyId: 'stefanini',
    overview:
      'Aplicações de frontend para um motor de e-commerce em monorepo, com os tokens do Design System compartilhados entre as telas do cliente e as internas.',
    challenge:
      'A plataforma precisava de interface consistente, checkout acessível e entregas confiáveis em landing pages, dashboards e fluxos de pagamento.',
    approach:
      'Next.js e React com Material UI, Storybook e TailwindCSS, junto com serviços em Node.js e uma camada de testes estruturada na CI.',
    contributions: [
      'Construí fluxos do usuário, das landing pages ao checkout',
      'Reaproveitei os tokens do Design System em todo o monorepo',
      'Integrei o checkout a um hub de pagamentos',
      'Estabeleci cobertura com Jest e Playwright na CI',
    ],
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Node.js',
      'Material UI',
      'Storybook',
      'TailwindCSS',
      'Jest',
      'Playwright',
    ],
    layers: [
      {
        label: 'Aplicações',
        nodes: ['Landing pages', 'Back-office', 'Checkout'],
      },
      {
        label: 'Pacotes compartilhados',
        nodes: ['Design tokens', 'Componentes de UI'],
      },
      { label: 'Serviços', nodes: ['APIs Node.js', 'Hub de pagamentos'] },
    ],
  },
  {
    slug: 'design-system',
    title: 'Design system',
    companyId: 'serasa-experian',
    overview:
      'Design System interno, conduzido por mim como líder técnico e adotado pelos times de produto para componentes e documentação compartilhados.',
    challenge:
      'Os times precisavam de padrões de interface consistentes e acessíveis, sem duplicar o trabalho de componentes entre as aplicações.',
    approach:
      'Componentes React e Next.js no Storybook, padrões de acessibilidade e decisões registradas em ADRs.',
    contributions: [
      'Conduzi a direção técnica do Design System',
      'Trabalhei com stakeholders na estratégia anual',
      'Entreguei componentes React acessíveis para reúso',
      'Mantive a cultura de documentação com ADRs',
    ],
    stack: [
      'React',
      'Next.js',
      'TypeScript',
      'Storybook',
      'AWS',
      'TailwindCSS',
      'Radix',
      'MUI',
    ],
    layers: [
      { label: 'Consumidores', nodes: ['Times internos de produto'] },
      {
        label: 'Design system',
        nodes: ['Tokens', 'Componentes', 'Docs no Storybook'],
      },
      { label: 'Fundamentos', nodes: ['Acessibilidade WCAG', 'ADRs'] },
    ],
  },
  {
    slug: 'content-editor',
    title: 'Editor de conteúdo no estilo CMS headless',
    // TODO(fabio): confirm company and scope of this project; the CV only documents Builder.io work at Serasa Experian
    overview:
      'Um editor visual de conteúdo em que os editores montam páginas a partir de módulos reutilizáveis, com consistência rígida de interface.',
    challenge:
      'Os times de conteúdo precisavam de layouts flexíveis, enquanto a engenharia mantinha o estado previsível e os componentes alinhados ao Design System.',
    approach:
      'Interfaces em React com estado local complexo, limites claros entre módulos e padrões compartilhados com o restante do frontend.',
    contributions: [
      'Construí módulos visuais reutilizáveis para composição de páginas',
      'Gerenciei estado complexo de interface entre as áreas do editor',
      'Mantive os componentes do editor consistentes com o restante da interface',
    ],
    stack: ['React', 'Next.js', 'TypeScript'],
    layers: [
      {
        label: 'Editor',
        nodes: ['Canvas', 'Biblioteca de módulos', 'Painel de propriedades'],
      },
      { label: 'Estado', nodes: ['Árvore da página', 'Seleção'] },
      { label: 'Saída', nodes: ['Página renderizada'] },
    ],
  },
] as const satisfies readonly Project[];
