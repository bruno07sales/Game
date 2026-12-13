(function (R) {
  const elemento = R.telas.criar('jogo', `
    <header class="jogo-topo"><button type="button" class="botao-redondo" data-acao="pausar" aria-label="Pausar o jogo" title="Pausar (Esc)">${R.icone('pausa')}</button><div class="placar" data-area="placar"></div></header>
    <div class="cena" data-area="cena"><div class="esteira" data-area="esteira"></div>
      <div class="preparacao" data-preparacao hidden>
        <h2 tabindex="-1" data-titulo-preparacao>Observe as posições das lixeiras</h2>
        <p>Comuns na primeira linha, especiais na segunda. As posições ficam fixas durante a fase.</p>
        <p>Os produtos entram um a um pelo início. A velocidade e a quantidade aumentam aos poucos, até quatro itens na esteira. Comece quando estiver pronto.</p>
        <button type="button" class="botao botao-principal" data-acao="pronto">Estou pronto — começar</button>
      </div>
    </div>
    <div class="retorno" data-area="retorno" role="status"></div>
    <div class="lixeiras" data-area="lixeiras"></div>
    <div class="painel-fundo" data-pausa hidden><div class="painel" role="dialog" aria-modal="true" aria-label="Jogo pausado">
      <h2 tabindex="-1" data-titulo-pausa>Jogo pausado</h2><p>A esteira está parada. Nada é perdido enquanto o jogo está em pausa.</p><div class="painel-botoes">
      <button type="button" class="botao" data-acao="retomar">Retomar</button>
      <button type="button" class="botao" data-acao="reiniciar">Reiniciar</button>
      <button type="button" class="botao" data-acao="sair">Escolher fase</button></div></div></div>`);
  R.telaJogo = {elemento, area: nome => elemento.querySelector('[data-area="' + nome + '"]')};
})(window.Reciclando);
