/* ==========================================================================
   RECICLANDO — dados/fases/fase4-centro.js        (GDD, seção 17)
   Fase 4: Centro de Resíduos Especiais. Todos os itens e as 12 lixeiras.
   A explicação de cada campo está em fase1-casa.js.

   --------------------------------------------------------------------------
   COMO DIMINUIR AS LIXEIRAS DESTA FASE (de 12 para 7 a 11)
   A tela se reorganiza sozinha. Há dois jeitos, e dá para misturar os dois:

   1) TIRAR a lixeira e os itens dela.
      Apague o id da lixeira em "lixeiras" e apague de "itens" (e de
      "emDobro" e "cardsPadrao") os itens que iam para ela.
      Exemplo: sem 'hospitalares' e sem 'seringa'.

   2) JUNTAR a lixeira com outra.
      Apague o id da lixeira em "lixeiras" e diga em "juntar" para onde vão
      os itens dela. Exemplo: mandar as lâmpadas para Perigosos:
          juntar: { lampadas: 'perigosos' }

   Se sobrar algum item sem lixeira, o jogo avisa na tela ao abrir e diz
   qual é.
   ========================================================================== */
Reciclando.dados.fases.push({
  id: 'centro',
  nome: 'Centro de Resíduos Especiais',
  ambiente: 'Centro de coleta de resíduos especiais',
  cenario: 'imagens/cenarios/centro.svg',
  cor: '#E4E2F3',

  lixeiras: [
    // lixeiras comuns
    'papel', 'plastico', 'metal', 'vidro', 'organicos', 'rejeitos',
    // pontos de coleta especial
    'eletronicos', 'pilhas', 'lampadas', 'medicamentos', 'perigosos', 'hospitalares'
  ],

  // Deixe vazio enquanto a fase tiver as 12 lixeiras.
  juntar: {},

  itens: [
    'folha-papel',
    'caixa-pizza-limpa',
    'garrafa-pet-vazia',
    'pote-plastico',
    'casca-banana',
    'resto-comida',
    'lata-aluminio',
    'lata-conserva',
    'pote-vidro',
    'garrafa-vidro',
    'caixa-pizza-engordurada',
    'guardanapo-usado',
    'copo-vidro-quebrado',
    'folha-papel-molhada',
    'garrafa-pet-liquido',
    'pilha',
    'celular-antigo',
    'lampada',
    'medicamento-vencido',
    'embalagem-quimica',
    'seringa'
  ],

  emDobro: ['pilha', 'celular-antigo', 'lampada', 'medicamento-vencido', 'embalagem-quimica', 'seringa'],

  quantidadeDeItens: 60,
  bonusConclusao: 1000,
  contaminacao: { porErro: 10 },
  prepararLixeiras: true,

  esteira: {
    travessia: 9,
    intervalo: 3,
    progressao: {
      travessiaFinal: 5.5, intervaloFinal: 1.1, itensPorNivel: 6,
      retaFinal: { quantidade: 10, travessiaFinal: 2.8, intervaloFinal: 0.55 }
    },
    adiantarComEsteiraVazia: false,
    maximoNaEsteira: 4
  },

  abertura: {
    resumo: 'Aqui chegam os resíduos que não podem ir para a coleta comum, misturados com os que você já conhece.',
    novidade: 'São 60 produtos e até 7.000 pontos: 100 por acerto e 1.000 de bônus ao concluir. A velocidade aumenta até o último produto, com aceleração ainda mais forte nos dez últimos e até quatro itens simultâneos. Observe as lixeiras e confirme quando estiver pronto.'
  },

  cardsPadrao: ['celular-antigo', 'lampada', 'medicamento-vencido']
});
