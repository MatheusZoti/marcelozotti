// Gera as versões web das fotos e dos logos usados no site.
// Os originais (fotos de 10–19 MB e SVGs com metadados) nunca são alterados nem publicados.
// Uso: npm run assets            (tudo)
//      npm run assets -- curso   (só os arquivos cujo nome de destino contém "curso")
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const raiz = path.resolve(import.meta.dirname, '..');
const pastaFotos = path.join(raiz, 'Fotos do profissional');
const saidaFotos = path.join(raiz, 'src/assets/fotos');
const saidaLogos = path.join(raiz, 'src/assets/logos');

// Recortes em pixels da foto já orientada (EXIF). `largura` é a largura final da fonte;
// o Astro gera AVIF/WebP nos tamanhos de tela a partir dela.
const fotos = [
  {
    origem: 'marcelo-retrato-sentado.jpg',
    destino: 'hero-marcelo-retrato.jpg', // hero: sentado, blazer cinza, fundo de concreto
    recorte: { left: 0, top: 180, width: 1066, height: 1332 }, // 4:5, rosto no terço superior
    largura: 1066, // o original tem 1066 px: não ampliar
    qualidade: 86,
  },
  {
    origem: 'marcelo-retrato-blazer.png',
    destino: 'marcelo-retrato.jpg', // seção 5: retrato de blazer cinza, fundo de concreto
    largura: 640, // o original tem 640 px: não ampliar
    qualidade: 88,
  },
  {
    origem: 'foto principal da operacao.jpg',
    // bento da seção 5: só o estoque, sem pessoas (parceiro sem autorização) e sem marca de
    // fornecedor legível (brand book: preservar fornecedores)
    destino: 'estoque-brazotti.jpg',
    recorte: { left: 806, top: 806, width: 3360, height: 1680 }, // 2:1
    largura: 1200,
    qualidade: 78,
  },
  {
    origem: 'Foto principal pois mostra a ambientacao.jpg',
    destino: 'marcelo-rosto.jpg', // avatar do bloco "1:1" do bento (seção 5)
    recorte: { left: 1411, top: 1267, width: 1008, height: 1008 }, // 1:1, rosto inteiro
    largura: 240,
  },
  {
    origem: 'Foto da operacao.jpg',
    destino: 'operacao-pb.jpg', // textura de fundo da seção 4 (já é P&B), aparece a 16% de opacidade
    largura: 1280,
    qualidade: 65,
    desfoque: 1.2, // leve: some no escuro e comprime muito melhor
  },
  // página do curso (/curso/): fotos só com o Marcelo (o parceiro ainda não autorizou)
  {
    origem: 'VISITA_BRAZOTTI-31.jpg',
    destino: 'curso-marcelo-galpao.jpg', // topo: Marcelo explicando no galpão
    recorte: { left: 0, top: 0, width: 4032, height: 5040 }, // 4:5
    largura: 1200,
    qualidade: 80,
  },
  {
    origem: 'VISITA_BRAZOTTI-122.jpg',
    destino: 'curso-marcelo-escritorio.jpg', // "Quem ensina": mesa do escritório da Brazotti
    recorte: { left: 1000, top: 0, width: 5040, height: 4032 }, // 5:4
    largura: 1200,
    qualidade: 80,
  },
];

const filtro = process.argv[2] ?? '';

const logos = [
  'simbolo/simbolo-transparente-p-fundo-escuro.svg',
  'logo/logo-transparente-p-fundo-escuro.svg',
];

await mkdir(saidaFotos, { recursive: true });
await mkdir(saidaLogos, { recursive: true });

for (const foto of fotos) {
  if (!foto.destino.includes(filtro)) continue;
  const destino = path.join(saidaFotos, foto.destino);
  let imagem = sharp(path.join(pastaFotos, foto.origem)).rotate();
  if (foto.recorte) imagem = imagem.extract(foto.recorte);
  imagem = imagem.resize({ width: foto.largura });
  if (foto.desfoque) imagem = imagem.blur(foto.desfoque);
  await imagem
    .jpeg({ quality: foto.qualidade ?? 84, mozjpeg: true })
    .toFile(destino);
  console.log('foto ', foto.destino);
}

// Remove só o bloco <metadata> (manifesto C2PA); o desenho do logo fica idêntico.
for (const logo of logos) {
  if (!path.basename(logo).includes(filtro)) continue;
  const svg = await readFile(path.join(raiz, 'logos/svg', logo), 'utf8');
  const limpo = svg
    .replace(/<metadata>[\s\S]*?<\/metadata>/, '')
    .replace(/\s+xmlns:c2pa="[^"]*"/, '');
  await writeFile(path.join(saidaLogos, path.basename(logo)), limpo);
  console.log('logo ', path.basename(logo));
}
