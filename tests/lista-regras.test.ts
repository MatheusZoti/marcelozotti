// Regras do formulário da lista de espera do curso. Rodar com: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizarWhatsApp,
  mascararWhatsApp,
  nomeValido,
  emailValido,
  primeiroNome,
  lerUtms,
} from '../src/scripts/lista-regras.ts';
import { casosWhatsApp } from './casos-whatsapp.ts';

test('normalizarWhatsApp devolve 55 + DDD + número, ou null quando o número não serve', () => {
  for (const [entrada, esperado] of casosWhatsApp) {
    assert.equal(normalizarWhatsApp(entrada), esperado, `entrada: "${entrada}"`);
  }
});

test('mascararWhatsApp formata fixo e celular enquanto a pessoa digita', () => {
  assert.equal(mascararWhatsApp('41999999999'), '(41) 99999-9999');
  assert.equal(mascararWhatsApp('4133334444'), '(41) 3333-4444');
  assert.equal(mascararWhatsApp('41'), '(41');
  assert.equal(mascararWhatsApp('419'), '(41) 9');
  assert.equal(mascararWhatsApp('419999999999999'), '(41) 99999-9999'); // corta o excesso
  assert.equal(mascararWhatsApp(''), '');
});

test('mascararWhatsApp mantém o +55 e ignora o 0 antes do DDD', () => {
  assert.equal(mascararWhatsApp('5541999999999'), '+55 (41) 99999-9999');
  assert.equal(mascararWhatsApp('+'), '+');
  assert.equal(mascararWhatsApp('+55 41 9'), '+55 (41) 9');
  assert.equal(mascararWhatsApp('041 99999-9999'), '(41) 99999-9999');
});

test('nomeValido pede 2 caracteres ou mais, com pelo menos uma letra', () => {
  assert.equal(nomeValido('Ana'), true);
  assert.equal(nomeValido('Jo'), true);
  assert.equal(nomeValido('Élio'), true);
  assert.equal(nomeValido(' A '), false);
  assert.equal(nomeValido('12'), false);
  assert.equal(nomeValido(''), false);
});

test('emailValido recusa e-mail sem domínio completo ou com espaço', () => {
  assert.equal(emailValido('ana@email.com'), true);
  assert.equal(emailValido(' ana@email.com.br '), true);
  assert.equal(emailValido('ana@email'), false);
  assert.equal(emailValido('ana email.com'), false);
  assert.equal(emailValido('ana@email.c'), false);
  assert.equal(emailValido(''), false);
});

test('primeiroNome pega a primeira palavra com só a inicial maiúscula', () => {
  assert.equal(primeiroNome('  ana   maria '), 'Ana');
  assert.equal(primeiroNome('JOÃO silva'), 'João');
  assert.equal(primeiroNome(''), '');
});

test('lerUtms guarda só as UTMs, sem espaços nas pontas e com até 150 caracteres', () => {
  assert.deepEqual(lerUtms('?utm_source=ig&utm_medium=paid&x=1'), {
    utm_source: 'ig',
    utm_medium: 'paid',
  });
  assert.deepEqual(lerUtms('?utm_campaign=%20lancamento%20&utm_term='), {
    utm_campaign: 'lancamento',
  });
  assert.equal(lerUtms(`?utm_content=${'a'.repeat(200)}`).utm_content?.length, 150);
  assert.deepEqual(lerUtms(''), {});
});
