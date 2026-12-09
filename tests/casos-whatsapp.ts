// Casos de WhatsApp usados nos dois lados do cadastro: o site (src/scripts/lista-regras.ts)
// e o Apps Script da planilha (scripts/apps-script/lista-de-espera.gs). Os dois precisam
// chegar ao mesmo resultado: "55" + DDD + número, ou null quando o número não serve.
export const casosWhatsApp: [entrada: string, esperado: string | null][] = [
  ['(41) 99999-9999', '5541999999999'],
  ['+55 41 99999-9999', '5541999999999'],
  ['5541999999999', '5541999999999'],
  ['041 99999-9999', '5541999999999'], // 0 antes do DDD (hábito de ligação interurbana)
  ['(41) 3333-4444', '554133334444'], // fixo: 8 dígitos começando com 2 a 5
  ['0 41 3333-4444', '554133334444'],
  ['55 99999-8888', '5555999998888'], // DDD 55 (RS), não é o código do país
  ['+55 55 99999-8888', '5555999998888'],
  ['(41) 9999-9999', null], // celular sem o nono dígito
  ['(01) 99999-9999', null], // DDD inexistente
  ['(41) 89999-9999', null], // 11 dígitos sem o 9 depois do DDD
  ['9999-9999', null], // sem DDD
  ['(41) 99999-99999', null], // dígito a mais
  ['', null],
];
