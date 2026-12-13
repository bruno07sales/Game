(function (R) {
  'use strict';

  const estado = R.partida.estado;
  function regraDaFase(fase = estado.fase) {
    return {...R.dados.config.contaminacao, ...fase?.contaminacao};
  }

  R.eventos.ouvir('erro', () => {
    const regra = regraDaFase();
    estado.contaminacao = Math.min(regra.limite, estado.contaminacao + regra.porErro);
    // partida.js confere esta marca logo depois do erro e encerra a fase.
    if (estado.contaminacao >= regra.limite) estado.lotePerdido = true;
  });

  R.contaminacao = {
    regra: regraDaFase,
    // Texto do medidor para um valor: 40 -> "Contaminação moderada".
    nivel(valor) {
      let texto = '';
      R.dados.config.contaminacao.niveis.forEach((nivel) => {
        if (valor >= nivel.aPartirDe) texto = nivel.texto;
      });
      return texto;
    },

    // Em quantas partes o medidor é dividido (uma por erro possível).
    partes() {
      const regra = regraDaFase();
      return Math.max(1, Math.ceil(regra.limite / regra.porErro));
    },

    // Quantos erros ainda cabem antes de perder o lote.
    errosRestantes() {
      const regra = regraDaFase();
      return Math.max(0, Math.ceil((regra.limite - estado.contaminacao) / regra.porErro));
    }
  };
})(window.Reciclando);
