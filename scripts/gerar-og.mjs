// Gera as imagens de compartilhamento (Open Graph, 1200 × 630) em public/og/.
// É o que aparece na prévia quando alguém manda o link no WhatsApp, Instagram, Facebook etc.
// Cada imagem é montada em HTML (mesmas fontes, cores e foto do site) e fotografada pelo
// Chrome sem janela; o sharp converte para JPG leve.
// Uso: npm run og   (precisa do Google Chrome ou do Microsoft Edge instalado)
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';

const raiz = path.resolve(import.meta.dirname, '..');
const saida = path.join(raiz, 'public/og');
const arquivo = (relativo) => pathToFileURL(path.join(raiz, relativo)).href;

const navegadores = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
];
const navegador = navegadores.find((caminho) => existsSync(caminho));
if (!navegador) throw new Error('Chrome ou Edge não encontrado: instale um deles para gerar as imagens.');

// uma imagem por página principal (o curso também serve de padrão para /links/ e a 404)
const imagens = [
  {
    nome: 'curso',
    rotulo: 'Curso · Lista de espera',
    titulo: 'Do zero às primeiras vendas no <span class="ml">Mercado Livre</span>.',
    detalhe: '4 módulos · 16 aulas + bônus · Turma de fundadores',
    tamanhoTitulo: 64,
  },
  {
    nome: 'mentoria',
    rotulo: 'Mentoria individual',
    titulo:
      'Aprenda a vender no <span class="ml">Mercado Livre</span> e <span class="shopee">Shopee</span> com quem vende lá todos os dias.',
    detalhe: '4 encontros · 8h ao vivo · Online ou presencial em Curitiba',
    tamanhoTitulo: 50,
  },
];

const html = ({ rotulo, titulo, detalhe, tamanhoTitulo }) => `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8" />
<style>
  @font-face {
    font-family: 'Manrope';
    src: url('${arquivo('node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2')}') format('woff2');
    font-weight: 200 800;
  }
  @font-face {
    font-family: 'JetBrains Mono';
    src: url('${arquivo('node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2')}') format('woff2');
    font-weight: 100 800;
  }
  * { box-sizing: border-box; margin: 0; }
  html, body { width: 1200px; height: 630px; overflow: hidden; }
  body {
    position: relative;
    background: radial-gradient(90% 80% at 15% 100%, #0b1f3b 0%, transparent 70%), #06111f;
    color: #f4f7fb;
    font-family: 'Manrope', sans-serif;
  }
  /* a foto do hero (Marcelo com os feixes de luz) à direita, dissolvendo no navy à esquerda */
  .foto {
    position: absolute;
    top: -12px;
    right: -60px;
    height: 660px;
    -webkit-mask-image: linear-gradient(90deg, transparent 22%, #000 52%),
      linear-gradient(180deg, #000 70%, transparent 100%);
    -webkit-mask-composite: source-in;
  }
  .texto {
    position: absolute;
    left: 72px;
    top: 64px;
    bottom: 60px;
    width: 600px;
    display: flex;
    flex-direction: column;
  }
  .simbolo { width: 104px; margin-left: -8px; }
  .rotulo {
    margin-top: 40px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 20px;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #b9c9f5;
  }
  h1 {
    margin-top: 16px;
    font-size: ${tamanhoTitulo}px;
    font-weight: 800;
    line-height: 1.08;
    letter-spacing: -0.03em;
  }
  .ml, .shopee { -webkit-background-clip: text; background-clip: text; color: transparent; white-space: nowrap; }
  .ml { background-image: linear-gradient(100deg, #fff159 0%, #ffe600 55%, #ffd000 100%); }
  .shopee { background-image: linear-gradient(100deg, #ff7337 0%, #ee4d2d 100%); }
  .detalhe {
    margin-top: 22px;
    font-size: 22px;
    font-weight: 500;
    color: #c4ccd8;
  }
  .site {
    margin-top: auto;
    font-family: 'JetBrains Mono', monospace;
    font-size: 20px;
    letter-spacing: 0.04em;
    color: #8f9bb0;
  }
  /* o laranja é a única faísca quente: um fio curto antes do endereço */
  .site::before {
    content: '';
    display: inline-block;
    width: 28px;
    height: 3px;
    margin-right: 14px;
    vertical-align: middle;
    border-radius: 2px;
    background: #f59e0b;
  }
</style>
</head>
<body>
  <img class="foto" src="${arquivo('src/assets/fotos/curso-hero-desktop.webp')}" alt="" />
  <div class="texto">
    <img class="simbolo" src="${arquivo('src/assets/logos/simbolo-transparente-p-fundo-escuro.svg')}" alt="" />
    <p class="rotulo">${rotulo}</p>
    <h1>${titulo}</h1>
    <p class="detalhe">${detalhe}</p>
    <p class="site">marcelozotti.com.br</p>
  </div>
</body>
</html>`;

await mkdir(saida, { recursive: true });
const temporaria = await mkdtemp(path.join(os.tmpdir(), 'og-'));

try {
  for (const imagem of imagens) {
    const pagina = path.join(temporaria, `${imagem.nome}.html`);
    const png = path.join(temporaria, `${imagem.nome}.png`);
    await writeFile(pagina, html(imagem));

    execFileSync(navegador, [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      '--force-device-scale-factor=1',
      '--allow-file-access-from-files',
      '--virtual-time-budget=4000',
      '--window-size=1200,630',
      `--screenshot=${png}`,
      pathToFileURL(pagina).href,
    ], { stdio: 'ignore' });

    const destino = path.join(saida, `${imagem.nome}.jpg`);
    await sharp(png)
      .resize(1200, 630, { fit: 'cover', position: 'left top' })
      .jpeg({ quality: 84, mozjpeg: true })
      .toFile(destino);
    console.log('ok', path.relative(raiz, destino));
  }
} finally {
  await rm(temporaria, { recursive: true, force: true });
}
