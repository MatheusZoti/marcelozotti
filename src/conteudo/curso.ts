// Textos da página do curso "Do Zero às Primeiras Vendas no Mercado Livre" (/curso/).
// Fontes: os decks dos 4 módulos (Figma) e o desenho aprovado
// (docs/superpowers/specs/2026-12-09-curso-lista-de-espera-design.md).
// Regras: sem promessa de resultado, sem "segredo" nem "dinheiro fácil", sem número inventado.
// Linhas marcadas com PENDENTE dependem de confirmação do cliente antes de publicar.

export const pagina = {
  titulo: 'Do Zero às Primeiras Vendas no Mercado Livre · Lista de espera | Marcelo Zotti',
  descricao:
    'Curso passo a passo para começar a vender no Mercado Livre com Marcelo Zotti, empresário que vende lá todos os dias. Entre na lista de espera e garanta a condição da primeira edição.',
};

export const hero = {
  selo: 'Lista de espera · Alunos da primeira edição',
  tituloAntes: 'Comece do zero e construa seu negócio no',
  tituloMarca: 'Mercado Livre',
  apoio:
    'Mesmo sem experiência, aprenda tudo o que precisa para dar seus primeiros passos e começar a vender.',
  // avisos flutuando ao redor do Marcelo, no formato de notificação: ícone, linha forte e detalhe
  dados: [
    { icone: 'modulos', titulo: '4 módulos', detalhe: 'Do zero ao primeiro pedido' },
    { icone: 'aulas', titulo: '16 aulas + bônus', detalhe: 'Em sequência, sem pular etapa' },
    // número atualizado pelo cliente em 12/12/2026
    { icone: 'pedidos', titulo: '+1 milhão de pedidos', detalhe: 'Na operação do Marcelo' },
  ],
};

export const dores = {
  rotulo: 'Para quem é',
  titulo: 'Você quer vender no Mercado Livre, mas ainda não sabe por onde começar?',
  // cada situação aponta o módulo da grade que responde a ela (nomes iguais aos de `modulos`)
  itens: [
    {
      texto: 'Não sabe se dá para começar no CPF ou se precisa abrir MEI ou empresa.',
      resposta: 'Módulo 01 · Entender',
    },
    {
      texto: 'Não sabe onde comprar produto sem pagar caro demais.',
      resposta: 'Módulo 02 · Analisar',
    },
    {
      texto: 'Tem medo de vender no prejuízo por não saber calcular tarifa, frete e imposto.',
      resposta: 'Módulo 02 · Analisar',
    },
    {
      texto: 'Já anunciou, mas o anúncio não aparece na busca ou não vende.',
      resposta: 'Módulo 03 · Anunciar',
    },
  ],
  franquezaDestaque: 'Você não precisa ter experiência para começar.',
  franqueza: 'Neste curso, você terá um passo a passo prático para superar suas dúvidas e começar a vender com estratégia e segurança.',
};

// Depoimentos em vídeo (src/assets/depoimentos/, gerados por scripts/depoimentos/gerar.sh).
// Os três falam da MENTORIA do Marcelo, não do curso (que ainda não abriu): a seção precisa dizer isso.
// Frases literais dos vídeos; a descrição é só o que cada um conta de si. Sem frase sobre renda
// (o brand book não permite promessa de resultado).
export const depoimentos = {
  rotulo: 'Depoimentos',
  titulo: 'Quem já aprendeu com o Marcelo conta como foi.',
  apoio: 'Relatos de quem passou pela mentoria dele. Toque para assistir.',
  nota: 'Relatos pessoais sobre a mentoria. Não são promessa de resultado.',
  lista: [
    {
      id: 'isa',
      nome: 'Isa',
      quem: 'Já trabalhava com marketplaces',
      frase: 'Tenho muito mais conhecimento e segurança.',
      duracao: '0:44',
    },
    {
      id: 'alexandre',
      nome: 'Alexandre',
      quem: 'Primeira vez no e-commerce',
      frase: 'Eu entrei de cabeça, sem saber de nada mesmo. O Marcelo foi fundamental.',
      duracao: '1:42',
    },
    {
      id: 'guilherme',
      nome: 'Guilherme',
      quem: 'Executivo e treinador de vendas',
      frase: 'Ele realmente pega na mão.',
      duracao: '1:35',
    },
  ],
} as const;

export interface Modulo {
  nome: string;
  /** o que a pessoa leva, embaixo de "Você sai com": curto, uma linha ou duas */
  saiCom: string;
  aulas: string[];
  bonus?: string;
}

// Na tela aparecem só o nome e o "Você sai com"; as aulas abrem no toque (Modulos.astro).
export const modulos = {
  titulo: 'Do primeiro passo ao primeiro pedido, em 4 módulos.',
  saiCom: 'Você sai com',
  lista: [
    {
      nome: 'Entender',
      saiCom: 'Sua conta criada.',
      aulas: [
        'Por que vender no Mercado Livre',
        'Como acontece uma venda (e quando o dinheiro cai)',
        'Preparando a empresa e a conta (CPF, MEI ou LTDA)',
      ],
      bonus: 'Programa Decola, o atalho oficial para começar',
    },
    {
      nome: 'Analisar',
      saiCom: 'Produto escolhido e preço calculado.',
      aulas: [
        'Onde encontrar o produto',
        'Como escolher o produto certo',
        'Analisando a concorrência',
        'Quanto custa vender no Mercado Livre',
        'Calculando o preço e aprovando o produto',
      ],
    },
    {
      nome: 'Anunciar',
      saiCom: 'Seu anúncio no ar.',
      aulas: [
        'Anúncio profissional, seu melhor vendedor',
        'Títulos e fotos que atraem cliques',
        'Os detalhes que fazem o anúncio vender mais',
        'Criando um anúncio do zero, na prática',
      ],
    },
    {
      nome: 'Operar',
      saiCom: 'Uma rotina para vender e despachar.',
      aulas: [
        'As primeiras vendas e as perguntas que viram venda',
        'Vendeu! Do pedido ao despacho sem erros',
        'Sua reputação vale dinheiro',
        'A rotina de um vendedor de sucesso',
      ],
    },
  ] as Modulo[],
};

export const marcelo = {
  rotulo: 'Conheça seu mentor',
  titulo: 'De um negócio nos fundos de casa',
  tituloLuz: 'a mais de 1 milhão de pedidos.',
  // texto enviado pelo cliente em 12/12/2026, resumido para caber no bloco. Ficou de fora
  // "negócios lucrativos" (o brand book não permite promessa de resultado).
  paragrafos: [
    'Após 18 anos na indústria farmacêutica, Marcelo Zotti decidiu empreender. Durante a pandemia, fundou a Brazotti Distribuidora nos fundos de casa e a transformou em referência nacional em vendas online nos marketplaces.',
    'Hoje, está à frente da maior loja oficial especializada exclusivamente em conexões hidráulicas no Mercado Livre e na Shopee.',
    'Sua missão é compartilhar os métodos e as estratégias que aplica todos os dias no próprio negócio, ajudando novos empreendedores a começar do zero nos marketplaces.',
  ],
  selo: { nome: 'Marcelo Zotti', papel: 'Empresário e mentor de marketplaces' },
  // painel de números: o primeiro é o destaque (placa larga e acesa); o último leva as lojas em etiquetas
  numeros: [
    // "+1 milhão" (12/12/2026) e as lojas oficiais: confirmados pelo cliente
    { numero: '+1 milhão', rotulo: 'de pedidos realizados', detalhe: 'na operação da Brazotti' },
    { numero: '6+', rotulo: 'anos vendendo em marketplaces' },
    { numero: '2', rotulo: 'lojas oficiais', lojas: ['Mercado Livre', 'Shopee'] },
  ],
};

// O cliente trocou "turma de fundadores" por "alunos da primeira edição" (12/12/2026); no código o
// bloco continua se chamando `fundador`.
// PENDENTE: o cliente define a condição da primeira edição (o que é e até quando vale).
export const fundador = {
  rotulo: 'Alunos da primeira edição',
  titulo: 'Quem entra agora, entra primeiro.',
  apoio:
    'A primeira edição tem uma condição especial, só para quem estiver na lista quando as inscrições abrirem.',
  beneficios: [
    {
      titulo: 'Condição da primeira edição',
      texto: 'Uma condição especial de entrada, só para os primeiros alunos.',
    },
    {
      titulo: 'Acesso antes de todo mundo',
      texto: 'As inscrições abrem primeiro no grupo, antes de qualquer anúncio.',
    },
    {
      titulo: 'Bônus da primeira edição',
      texto: 'Um bônus exclusivo dos primeiros alunos, revelado no grupo.',
    },
  ],
  passosTitulo: 'Como funciona',
  passos: [
    'Deixe seu nome, WhatsApp e e-mail.',
    'Entre no grupo de espera no WhatsApp. É só de avisos.',
    'Na abertura, você recebe a condição da primeira edição antes de todo mundo.',
  ],
  botao: 'Quero entrar na lista',
};

export const faq = {
  rotulo: 'Dúvidas',
  titulo: 'Perguntas rápidas',
  itens: [
    {
      pergunta: 'Quando o curso abre?',
      resposta:
        'Em breve. A data sai primeiro no grupo de espera, junto com a condição da primeira edição.',
    },
    {
      pergunta: 'Quanto vai custar?',
      resposta:
        'O valor será apresentado na abertura. Quem está na lista recebe a condição da primeira edição antes de todo mundo.',
    },
    {
      pergunta: 'Preciso ter CNPJ para começar?',
      resposta:
        'Não necessariamente. O módulo 1 compara CPF, MEI e LTDA e mostra quando cada um faz sentido. Para decidir o seu caso, converse também com um contador.',
    },
    {
      pergunta: 'Preciso já ter um produto para vender?',
      resposta:
        'Não. O módulo 2 mostra onde encontrar fornecedores, como escolher o produto e como calcular o preço antes de comprar estoque.',
    },
    {
      pergunta: 'Já vendo no Mercado Livre. O curso serve para mim?',
      resposta:
        'Se você ainda tem poucas vendas e quer arrumar a base (produto, preço, anúncio e operação), serve. Se já tem uma operação rodando e quer acompanhamento individual, a mentoria do Marcelo é o caminho mais indicado.',
    },
    {
      pergunta: 'Entrar na lista tem custo? Vou receber spam?',
      // PENDENTE: confirmar que o grupo será só de administradores
      resposta:
        'Não. A lista e o grupo são gratuitos. O grupo é só de avisos: só a equipe envia mensagens, e você pode sair quando quiser.',
    },
  ],
};

export const final = {
  titulo: 'Garanta seu lugar entre os alunos da primeira edição.',
  botao: 'Quero entrar na lista',
  apoio: 'Grátis. Leva 20 segundos.',
};

export const rodape = {
  aviso: 'Conteúdo educativo. Não há promessa de resultado ou faturamento.',
  privacidade: 'Seu nome, WhatsApp e e-mail servem só para avisos sobre o curso.',
};
