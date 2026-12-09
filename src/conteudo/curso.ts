// Textos da página do curso "Do Zero às Primeiras Vendas no Mercado Livre" (/curso/).
// Fontes: os decks dos 4 módulos (Figma) e o desenho aprovado
// (docs/superpowers/specs/2026-12-09-curso-lista-de-espera-design.md).
// Regras: sem promessa de resultado, sem "segredo" nem "dinheiro fácil", sem número inventado.
// Linhas marcadas com PENDENTE dependem de confirmação do cliente antes de publicar.

export const pagina = {
  titulo: 'Do Zero às Primeiras Vendas no Mercado Livre · Lista de espera | Marcelo Zotti',
  descricao:
    'Curso passo a passo para começar a vender no Mercado Livre com Marcelo Zotti, empresário que vende lá todos os dias. Entre na lista de espera e garanta a condição de fundador.',
};

export const hero = {
  selo: 'Lista de espera · Turma de fundadores',
  tituloAntes: 'Do zero às primeiras vendas no',
  tituloMarca: 'Mercado Livre',
  apoio:
    'O passo a passo de quem vende lá todos os dias, do produto certo ao primeiro pedido despachado. Entre na lista e garanta a condição de fundador.',
  dados: [
    { numero: '4', rotulo: 'módulos', acesa: true },
    { numero: '16', rotulo: 'aulas + bônus' },
    { numero: '1', rotulo: 'tarefa por aula' },
    // PENDENTE: confirmar com o cliente (slide 2 do módulo 1). Sem confirmação, trocar por
    // { numero: '6+', rotulo: 'anos vendendo em marketplaces', acesa: true }.
    { numero: '600 mil+', rotulo: 'pedidos na operação do Marcelo', acesa: true },
  ],
};

export const dores = {
  rotulo: 'Para quem é',
  titulo: 'Você quer vender no Mercado Livre, mas ainda não sabe por onde começar?',
  itens: [
    'Não sabe se dá para começar no CPF ou se precisa abrir MEI ou empresa.',
    'Não sabe onde comprar produto sem pagar caro demais.',
    'Tem medo de vender no prejuízo por não saber calcular tarifa, frete e imposto.',
    'Já anunciou, mas o anúncio não aparece na busca ou não vende.',
  ],
  franquezaDestaque: 'Não é para quem procura dinheiro fácil.',
  franqueza: 'É para quem quer aprender a vender do jeito certo, com método e pé no chão.',
};

// Exemplo da aula 8 (módulo 2). Não são taxas oficiais nem resultado de aluno.
export const conta = {
  rotulo: 'Antes do primeiro estoque',
  titulo: 'Comprar por R$ 50 e vender por R$ 70 não é R$ 20 de lucro.',
  apoio:
    'Antes do lucro, saem tarifa, frete, impostos, embalagem, operação e publicidade. Um exemplo do curso:',
  preco: 100,
  saidas: [
    { nome: 'Custo do produto', valor: 40 },
    { nome: 'Envio (produto de 1 kg)', valor: 16.85 },
    { nome: 'Tarifa do Mercado Livre (12%)', valor: 12 },
    { nome: 'Impostos (8%)', valor: 8 },
    { nome: 'Operação (5%)', valor: 5 },
    { nome: 'Publicidade (5%)', valor: 5 },
    { nome: 'Embalagem', valor: 2 },
  ],
  nota: 'Exemplo da aula 8. Cada produto tem a sua conta, e o curso ensina você a fazer a sua antes de comprar.',
};

export interface Modulo {
  numero: string;
  nome: string;
  tema: string;
  aulas: string[];
  bonus?: string;
  resultado: string;
}

export const modulos = {
  rotulo: 'O caminho',
  titulo: '4 módulos, do primeiro passo ao primeiro pedido despachado.',
  apoio: 'Cada aula termina com uma tarefa prática. Você sai de cada módulo com algo pronto.',
  lista: [
    {
      numero: '01',
      nome: 'Entender',
      tema: 'Plataforma e primeiros passos',
      aulas: [
        'Por que vender no Mercado Livre',
        'Como acontece uma venda (e quando o dinheiro cai)',
        'Preparando a empresa e a conta (CPF, MEI ou LTDA)',
      ],
      bonus: 'Programa Decola, o atalho oficial para começar',
      resultado: 'Sua conta criada e o formato da empresa decidido.',
    },
    {
      numero: '02',
      nome: 'Analisar',
      tema: 'Produto e precificação',
      aulas: [
        'Onde encontrar o produto',
        'Como escolher o produto certo',
        'Analisando a concorrência',
        'Quanto custa vender no Mercado Livre',
        'Calculando o preço e aprovando o produto',
      ],
      resultado: 'Um produto validado e o preço calculado.',
    },
    {
      numero: '03',
      nome: 'Anunciar',
      tema: 'Anúncios que vendem',
      aulas: [
        'Anúncio profissional, seu melhor vendedor',
        'Títulos e fotos que atraem cliques',
        'Os detalhes que fazem o anúncio vender mais',
        'Criando um anúncio do zero, na prática',
      ],
      resultado: 'Seu anúncio no ar, no nível Profissional.',
    },
    {
      numero: '04',
      nome: 'Operar',
      tema: 'Gestão e crescimento',
      aulas: [
        'As primeiras vendas e as perguntas que viram venda',
        'Vendeu! Do pedido ao despacho sem erros',
        'Sua reputação vale dinheiro',
        'A rotina de um vendedor de sucesso',
      ],
      resultado: 'Uma rotina para vender, despachar e cuidar da reputação.',
    },
  ] satisfies Modulo[],
};

export const marcelo = {
  rotulo: 'Quem ensina',
  titulo: 'Empresário que ensina o que faz.',
  tituloLuz: 'Não guru.',
  // PENDENTE: confirmar com o cliente os dados do slide 2 do módulo 1 (18 anos na indústria
  // farmacêutica; "maior distribuidora especializada em conexões hidráulicas"; lojas oficiais).
  paragrafos: [
    'Depois de 18 anos na indústria farmacêutica, o Marcelo abriu a Brazotti Distribuidora nos fundos de casa, durante a pandemia.',
    'Hoje a Brazotti é a maior distribuidora especializada em conexões hidráulicas do Mercado Livre e da Shopee, com loja oficial nas duas plataformas.',
    'No curso, ele ensina o que aplica todos os dias na própria operação.',
  ],
  numeros: [
    // PENDENTE: confirmar "600 mil+" com o cliente
    { numero: '600 mil+', rotulo: 'pedidos realizados', acesa: true },
    { numero: '6+', rotulo: 'anos vendendo em marketplaces' },
    // PENDENTE: confirmar as lojas oficiais com o cliente
    { numero: '2', rotulo: 'lojas oficiais, no Mercado Livre e na Shopee' },
  ],
};

// PENDENTE: o cliente define a condição de fundador (o que é e até quando vale).
export const fundador = {
  rotulo: 'Turma de fundadores',
  titulo: 'Quem entra agora, entra primeiro.',
  apoio:
    'A primeira turma tem uma condição especial, só para quem estiver na lista quando as inscrições abrirem.',
  beneficios: [
    {
      titulo: 'Condição de fundador',
      texto: 'Uma condição especial de entrada, só para a primeira turma.',
    },
    {
      titulo: 'Acesso antes de todo mundo',
      texto: 'As inscrições abrem primeiro no grupo, antes de qualquer anúncio.',
    },
    {
      titulo: 'Bônus de fundador',
      texto: 'Um bônus exclusivo da primeira turma, revelado no grupo.',
    },
  ],
  passosTitulo: 'Como funciona',
  passos: [
    'Deixe seu nome, WhatsApp e e-mail.',
    'Entre no grupo de espera no WhatsApp. É só de avisos.',
    'Na abertura, você recebe a condição de fundador antes de todo mundo.',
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
        'Em breve. A data sai primeiro no grupo de espera, junto com a condição de fundador.',
    },
    {
      pergunta: 'Quanto vai custar?',
      resposta:
        'O valor será apresentado na abertura. Quem está na lista recebe a condição de fundador antes de todo mundo.',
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
  rotulo: 'Lista de espera',
  titulo: 'Garanta seu lugar na turma de fundadores.',
  resumo: ['4 módulos', '16 aulas + bônus', '1 tarefa por aula'],
  apoio: 'Leva 20 segundos. Na próxima tela, você entra no grupo.',
};

export const rodape = {
  aviso: 'Conteúdo educativo. Não há promessa de resultado ou faturamento.',
  privacidade: 'Seus dados são usados só para avisos sobre o curso e não são compartilhados.',
};
