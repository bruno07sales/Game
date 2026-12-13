// Integração dos scripts reais
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
class Elemento {
  constructor() {
    this.children = []; this.dataset = {}; this.listeners = {}; this.nodes = new Map();
    this.style = {setProperty() {}};
    this.classList = {toggle() {}, add() {}, remove() {}};
    this.clientWidth = 800; this.textContent = '';
  }
  set innerHTML(html) { this.html = html; this.nodes.clear(); this.children = []; }
  get innerHTML() { return this.html || ''; }
  append(...filhos) { this.children.push(...filhos); }
  appendChild(filho) { this.append(filho); }
  querySelector(s) { if (!this.nodes.has(s)) this.nodes.set(s, new Elemento()); return this.nodes.get(s); }
  querySelectorAll() { return []; }
  contains() { return true; }
  remove() {}
  focus() {}
  setAttribute() {}
  addEventListener(nome, fn) { (this.listeners[nome] ||= []).push(fn); }
}
const palco = new Elemento(), eventos = {};
let agora = 0, quadro;
const document = {body: new Elemento(), hidden: false, querySelector: () => palco, createElement: () => new Elemento(),
  addEventListener(nome, fn) { (eventos[nome] ||= []).push(fn); }};
const context = {document, performance: {now: () => agora}, requestAnimationFrame: fn => { quadro = fn; },
  matchMedia: () => ({matches: true}), addEventListener() {}, setTimeout: fn => fn(), clearTimeout() {}};
context.window = context;
const html = fs.readFileSync('index.html', 'utf8');
for (const [, src] of html.matchAll(/<script(?: defer)? src="([^"]+)"/g)) {
  const caminho = src.split('?')[0];
  assert.ok(fs.existsSync(caminho), caminho);
  vm.runInNewContext(fs.readFileSync(caminho, 'utf8'), context, {filename: caminho});
}
for (const [, caminho] of html.matchAll(/<link[^>]+href="([^"]+)"/g)) assert.ok(fs.existsSync(caminho), caminho);
for (const arquivo of fs.readdirSync('css')) {
  const css = fs.readFileSync(path.join('css', arquivo), 'utf8');
  for (const [, recurso] of css.matchAll(/url\(['"]?([^)'"\s]+)['"]?\)/g)) assert.ok(fs.existsSync(path.join('css', recurso)), recurso);
}
const R = context.Reciclando;
for (const arquivo of fs.readdirSync('fontes').filter(nome => nome.endsWith('.woff2'))) {
  assert.equal(fs.readFileSync(path.join('fontes', arquivo)).toString('ascii', 0, 4), 'wOF2', arquivo);
}
assert.equal(R.telas.existe('creditos'), true);
assert.match(R.icone('pausa'), /<svg/);
// Ações delegadas usam o contrato local (evento, botão).
const selecao = palco.children.find(el => el.className === 'tela tela-fases');
R.fluxo.escolherFase();
assert.match(selecao.querySelector('[data-lista]').innerHTML, /12 lixeiras, 60 itens/);
assert.doesNotMatch(selecao.querySelector('[data-lista]').innerHTML, /12 lixeiras, 50 itens/);
const botaoFase = {dataset: {acao: 'escolher', indice: '0'}};
selecao.listeners.click.forEach(fn => fn({target: {closest: () => botaoFase}}));
assert.equal(R.telas.atual, 'abertura');
const abertura = palco.children.find(el => el.className === 'tela tela-abertura');
assert.match(abertura.querySelector('[data-painel]').innerHTML, /Lixeiras desta fase/);
R.fluxo.inicio();
for (const fase of R.dados.fases) {
  assert.ok(fs.existsSync(fase.cenario));
  for (const id of fase.itens) assert.ok(fs.existsSync(R.item(id).imagem));
  for (const id of fase.lixeiras) assert.ok(fs.existsSync(R.lixeira(id).imagem));
}
function avancar(segundos) { for (let i = 0; i < Math.ceil(segundos * 20); i++) { agora += 50; quadro(agora); } }
function comecar(i) { R.fluxo.jogar(i); assert.equal(R.telas.atual, 'abertura'); R.telas.mostrar('jogo'); R.partida.iniciar(i); }
assert.equal(R.telas.atual, 'inicial');
assert.equal(R.progresso.podeJogar(1), false);
R.fluxo.jogar(1); assert.equal(R.telas.atual, 'inicial');
comecar(0); avancar(1.1);
assert.equal(R.partida.estado.naEsteira.length, 1);
const primeiro = R.partida.estado.naEsteira[0];
R.partida.descartar(primeiro.item.lixeira);
assert.equal(R.partida.estado.pontos, 100);
R.partida.estado.pausada = true; const passaram = R.partida.estado.passaram;
avancar(20); assert.equal(R.partida.estado.passaram, passaram);
R.partida.estado.pausada = false;
avancar(1);
R.partida.descartar('invalida'); assert.equal(R.partida.estado.passaram, passaram);
// Proteçãoo do clique duplo sobre dois itens presentes.
comecar(0); avancar(7.1);
R.partida.descartar('papel'); R.partida.descartar('papel');
assert.equal(R.partida.estado.passaram, 1);
avancar(0.4); R.partida.descartar('papel'); assert.equal(R.partida.estado.passaram, 2);
// Derrota e pontuação sem valores negativos.
comecar(0); avancar(80);
assert.equal(R.partida.estado.erros, 5);
assert.equal(R.partida.estado.contaminacao, 100);
assert.equal(R.partida.estado.pontos, 0);
assert.equal(R.telas.atual, 'resultado');
assert.equal(R.progresso.podeJogar(1), false);
// Jornada completa, cards e desbloqueio sequencial.
assert.equal(R.dados.fases.length, 4);
for (let i = 0; i < R.dados.fases.length; i++) {
  comecar(i);
  if (i === 3) {
    assert.equal(R.partida.estado.preparando, true);
    avancar(20);
    assert.equal(R.partida.estado.naEsteira.length, 0);
    assert.equal(R.partida.estado.passaram, 0);
    R.partida.descartar('papel');
    assert.equal(R.partida.estado.passaram, 0);
    const jogo = R.telaJogo.elemento;
    const botaoPronto = {dataset: {acao: 'pronto'}};
    jogo.listeners.click.forEach(fn => fn({target: {closest: () => botaoPronto}}));
    assert.equal(R.partida.estado.preparando, false);
    avancar(1.1);
    assert.equal(R.partida.estado.naEsteira.length, 1);
    assert.ok(R.partida.estado.naEsteira[0].progresso < 0.02);
    avancar(1.2);
    assert.equal(R.partida.estado.naEsteira.length, 1);
  }
  for (let passo = 0; !R.partida.estado.terminou && passo < 10000; passo++) {
    avancar(0.4);
    if (i === 3) assert.ok(R.partida.estado.naEsteira.length <= 4);
    const entrada = R.partida.estado.naEsteira[0];
    if (entrada) R.partida.descartar(entrada.item.lixeira);
  }
  assert.equal(R.partida.estado.acertos, R.dados.fases[i].quantidadeDeItens);
  assert.equal(R.partida.estado.pontos, R.dados.fases[i].quantidadeDeItens * 100 + (R.dados.fases[i].bonusConclusao || 0));
  avancar(2); assert.equal(R.telas.atual, 'cards');
  if (i < R.dados.fases.length - 1) assert.equal(R.progresso.podeJogar(i + 1), true);
}
assert.equal(R.progresso.total().pontos, 13000);
assert.equal(R.progresso.total().acertos, 120);
assert.equal(R.progresso.resultadoDa(R.dados.fases[3]).pontos, 7000);
assert.equal(R.progresso.resultadoDa(R.dados.fases[3]).bonusConclusao, 1000);
assert.equal(R.progresso.total().erros, 0);
assert.equal(R.progresso.total().quedas, 0);
assert.equal(R.progresso.total().descartesIncorretos, 0);
assert.equal(R.progresso.total().contaminacao, 0);
const centro = R.dados.fases[3];
assert.equal(centro.lixeiras.length, 12);
assert.equal(centro.itens.length, 21);
assert.equal(centro.quantidadeDeItens, 60);
// Ritmo progressivo: entradas pela origem, velocidade crescente e até quatro produtos.
const motorProgressivo = R.criarPartida({
  itens: centro.itens.map(R.item), lixeiras: centro.lixeiras.map(R.lixeira),
  esteira: {...R.dados.config.esteira, ...centro.esteira, quantidade: centro.quantidadeDeItens}
});
const limitesVistos = new Set();
let maiorQuantidade = 0, travessiaAnterior = 9;
const ritmos = new Map();
for (let passo = 0; !motorProgressivo.estado.terminou && passo < 20000; passo++) {
  const vistos = new Set(motorProgressivo.estado.itens.map(item => item.numero));
  const quedas = motorProgressivo.atualizar(0.05);
  assert.equal(quedas.length, 0);
  const estado = motorProgressivo.estado;
  ritmos.set(estado.passaram, {travessia: estado.travessiaAtual, intervalo: estado.intervaloAtual});
  limitesVistos.add(estado.limiteAtual);
  maiorQuantidade = Math.max(maiorQuantidade, estado.itens.length);
  assert.ok(estado.itens.length <= estado.limiteAtual);
  assert.ok(estado.travessiaAtual <= travessiaAnterior);
  travessiaAnterior = estado.travessiaAtual;
  for (const item of estado.itens) {
    if (!vistos.has(item.numero)) assert.ok(item.progresso <= 0.05 / estado.travessiaAtual + 1e-9);
  }
  if (estado.itens[0]?.progresso > 0.9) motorProgressivo.descartar(estado.itens[0].item.lixeira);
}
assert.equal(motorProgressivo.estado.terminou, true);
assert.equal(motorProgressivo.estado.passaram, 60);
assert.equal(ritmos.get(50).travessia, 5.5);
assert.equal(ritmos.get(59).travessia, 2.8);
assert.ok(Math.abs(ritmos.get(59).intervalo - 0.55) < 1e-9);
const aceleracaoNormal = 1 / ritmos.get(49).travessia - 1 / ritmos.get(48).travessia;
const aceleracaoFinal = 1 / ritmos.get(51).travessia - 1 / ritmos.get(50).travessia;
assert.ok(aceleracaoFinal > aceleracaoNormal);
assert.equal(maiorQuantidade, 4);
assert.deepEqual([...limitesVistos], [1, 2, 3, 4]);
assert.ok(motorProgressivo.estado.travessiaAtual < 9);
motorProgressivo.reiniciar();
assert.equal(motorProgressivo.estado.travessiaAtual, 9);
assert.equal(motorProgressivo.estado.limiteAtual, 1);
assert.equal(motorProgressivo.estado.itens.length, 0);
const lixeiras = R.telaJogo.area('lixeiras');
assert.equal(lixeiras.dataset.linhas, 2);
assert.equal((lixeiras.innerHTML.match(/data-lixeira=/g) || []).length, 12);
R.fluxo.seguir({indiceDaFase: 3});
assert.equal(R.telas.atual, 'final');
const final = palco.children.find(el => el.className === 'tela tela-final');
assert.match(final.querySelector('[data-painel]').innerHTML, /Centro de Resíduos Especiais/);
assert.doesNotMatch(final.querySelector('[data-painel]').innerHTML, /undefined|NaN/);
comecar(3);
assert.match(abertura.querySelector('[data-painel]').innerHTML, /10º erro/);
assert.equal(R.contaminacao.partes(), 10);
const pronto = {dataset: {acao: 'pronto'}};
R.telaJogo.elemento.listeners.click.forEach(fn => fn({target: {closest: () => pronto}}));
for (let erro = 1; erro <= 10; erro++) {
  for (let passo = 0; !R.partida.estado.naEsteira.length && passo < 100; passo++) avancar(0.1);
  const entrada = R.partida.estado.naEsteira[0];
  const errada = centro.lixeiras.find(id => id !== entrada.item.lixeira);
  R.partida.descartar(errada);
  assert.equal(R.partida.estado.erros, erro);
  assert.equal(R.partida.estado.contaminacao, erro * 10);
  assert.equal(R.contaminacao.errosRestantes(), 10 - erro);
  assert.equal(R.partida.estado.terminou, erro === 10);
  avancar(0.4);
}
avancar(2);
assert.equal(R.telas.atual, 'resultado');
assert.equal(R.partida.estado.pontos, 0);
comecar(0);
assert.equal(R.contaminacao.partes(), 5);
assert.equal(R.contaminacao.regra().porErro, 20);
console.log('OK: quatro fases, recursos locais, pontuação, derrota, pausa, cards, desbloqueio e conclusão da jornada.');
