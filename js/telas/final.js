/* ==========================================================================
   RECICLANDO — js/telas/final.js                  (GDD, seções 17.9 e 22.6)
   A tela final, depois da última fase: o resumo geral da partida.

   Os números somam o melhor resultado de cada fase concluída (ver
   js/regras/progresso.js). O "melhor combo" do GDD não aparece porque o
   combo ficou como opcional e não está no jogo.
   ========================================================================== */
(function (R) {
  'use strict';

  // Esta tela mostra o que progresso.js guardou; sem ele, não há o que mostrar.
  if (!R.progresso) return;

  const tela = R.telas.criar('final', '<div class="final-painel" data-painel></div>', aoMostrar);

  function aoMostrar() {
    const esc = R.util.esc;
    const total = R.progresso.total();

    const linhas = R.dados.fases.map((fase, indice) => {
      const resultado = R.progresso.resultadoDa(fase);
      if (!resultado) {
        return `<tr><th scope="row">${indice + 1}. ${esc(fase.nome)}</th><td colspan="4">não jogada</td></tr>`;
      }
      return `
        <tr>
          <th scope="row">${indice + 1}. ${esc(fase.nome)}</th>
          <td>${R.util.numero(resultado.pontos)}</td>
          <td>${resultado.acertos}</td>
          <td>${resultado.erros}</td>
          <td>${resultado.contaminacao}%</td>
        </tr>`;
    }).join('');

    tela.querySelector('[data-painel]').innerHTML = `
      <h1 data-foco tabindex="-1">Parabéns!</h1>
      <p class="final-subtitulo">Você concluiu sua jornada de reciclagem.</p>

      <dl class="numeros">
        <div><dt>Pontuação total</dt><dd>${R.util.numero(total.pontos)}</dd></div>
        <div><dt>Acertos</dt><dd>${total.acertos}</dd></div>
        <div><dt>Erros</dt><dd>${total.erros}</dd></div>
        <div><dt>Contaminação média</dt><dd>${total.contaminacao}%</dd></div>
      </dl>

      <p class="resultado-texto">Dos ${total.erros} erros: ${total.descartesIncorretos} descartes incorretos e ${total.quedas} itens que caíram da esteira.</p>

      <div class="tabela-rolagem">
        <table class="tabela tabela-final">
          <thead>
            <tr>
              <th scope="col">Fase</th><th scope="col">Pontos</th><th scope="col">Acertos</th>
              <th scope="col">Erros</th><th scope="col">Contaminação</th>
            </tr>
          </thead>
          <tbody>${linhas}</tbody>
        </table>
      </div>

      <p class="final-mensagem">
        Nem todo resíduo deve ir para uma lixeira comum. Alguns materiais precisam de pontos de
        coleta específicos para evitar acidentes e contaminação.
      </p>

      <div class="resultado-botoes">
        <button type="button" class="botao botao-principal botao-grande" data-acao="fases">Jogar de novo</button>
        <button type="button" class="botao" data-acao="inicio">Voltar ao início</button>
      </div>`;
  }

  R.dom.acoes(tela, {
    fases() { R.fluxo.escolherFase(); },
    inicio() { R.fluxo.inicio(); }
  });
})(window.Reciclando);
