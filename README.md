# Reciclando — Versão Final

Jogo educativo de coleta seletiva desenvolvido em HTML, CSS e JavaScript, sem engine e sem bibliotecas externas.

**Equipe:** Bruno Araújo Sales, Gabriel Martins da Silva e Pablo Miranda dos Santos.

**Versão final:** quatro fases jogáveis, preparada para a apresentação de 14/12/2026.

## Tecnologias e ferramentas utilizadas

| Tecnologia ou ferramenta | Utilização no projeto |
|---|---|
| HTML5 | Estrutura das telas e dos elementos do jogo. |
| CSS3 | Estilização, organização visual, animações e adaptação da interface. |
| JavaScript | Implementação das regras, movimentação da esteira, pontuação, contaminação e progressão entre fases. |
| SVG | Ilustrações dos resíduos, lixeiras, cenários e ícones. |
| WOFF2 | Armazenamento local das fontes Londrina Solid e Lexend, permitindo seu uso offline. |
| Visual Studio Code | Edição e organização do código-fonte. |
| Navegador web | Execução do jogo e realização de testes manuais. |
| Node.js | Execução dos testes automatizados de regras e interface. |
| Python | Execução opcional de um servidor HTTP local para testar o jogo. |
| Git | Controle de versão e integração das contribuições da equipe. |
| GitHub | Hospedagem do repositório e colaboração entre os integrantes. |
| GitHub Actions | Automação da publicação do jogo. |
| GitHub Pages | Hospedagem da versão final jogável pela internet. |
| Vercel | Hospedagem da versão pública utilizada como base para a adaptação de recursos visuais e da quarta fase. |
| Trello | Gerenciamento das tarefas e acompanhamento do desenvolvimento pelo método Kanban. |
| Markdown | Elaboração do README e dos créditos dos recursos utilizados. |
| Claude | Apoio na criação de ilustrações e ícones em SVG. |

O jogo foi desenvolvido sem engine e sem bibliotecas externas, permitindo sua execução offline diretamente pelo navegador.

## Executar

Abra o arquivo `index.html` no navegador de computador. Não é necessário instalar dependências nem ter conexão com a internet.

Opcionalmente, execute `python -m http.server 8000 --bind 127.0.0.1` na pasta do projeto e abra `http://127.0.0.1:8000`.

## Funcionamento

O jogador deve classificar corretamente os resíduos que aparecem em uma esteira, identificando o material e seu estado para escolher a lixeira adequada.

- O jogador clica diretamente na lixeira desejada. Não é necessário selecionar ou arrastar os resíduos.
- O item descartado é o que está mais próximo do fim da esteira, identificado por uma seta.
- Acertos concedem 100 pontos. Erros retiram 50 pontos, sem permitir pontuação negativa.
- Cada erro aumenta a contaminação em 20% nas três primeiras fases (derrota no 5º erro) e em 10% na última (derrota no 10º erro). Ao atingir 100%, a fase termina em derrota.
- Itens que chegam ao final da esteira sem serem descartados também contam como erros.
- A esteira fica progressivamente mais rápida nas fases seguintes.
- Ao vencer uma fase, são apresentados três cards educativos, priorizando os resíduos classificados incorretamente.
- As fases são desbloqueadas sequencialmente após cada vitória.
- É possível pausar, reiniciar ou sair da fase durante a partida.
- O progresso fica apenas na memória. Ao atualizar ou fechar a página, as fases voltam a ficar bloqueadas, exceto Casa.

Efeitos sonoros e controle de som ainda estão pendentes de integração.

Os controles utilizam mouse, com suporte à navegação por teclado (Tab e Enter/Espaço nos botões). A tecla Esc permite pausar e retomar a partida.

## Fases disponíveis na versão final

| Fase | Itens por partida | Tipos de resíduos | Lixeiras | Travessia | Intervalo máximo |
|---|---:|---:|---:|---:|---:|
| 1. Casa | 15 | 8 | 4 | 12 s | 6 s |
| 2. Escola | 20 | 11 | 5 | 10 s | 5 s |
| 3. Cooperativa de Reciclagem | 25 | 14 | 6 | 8 s | 4 s |
| 4. Centro de Resíduos Especiais | 60 | 21 | 12 | 9 → 5,5 → 2,8 s | 3 → 1,1 → 0,55 s |

Na última fase, as lixeiras ficam destacadas e a esteira aguarda a confirmação “Estou pronto — começar”, sem limite de tempo para observar suas posições. Os produtos entram um a um pelo início. A velocidade aumenta conforme os itens são classificados, e o limite simultâneo sobe de um para dois, três e quatro itens a cada seis descartes. Novos produtos aguardam espaço quando a esteira está cheia; as posições das lixeiras permanecem fixas.

**Casa:** apresenta a separação entre papel, plástico, orgânicos e rejeitos, destacando a diferença entre materiais limpos e contaminados.

**Escola:** introduz metal, vidro e resíduos quebrados, aumentando a variedade de materiais e a dificuldade.

**Cooperativa de Reciclagem:** introduz papel molhado, embalagens com líquido e pilhas, que exigem destinação específica.

**Centro de Resíduos Especiais:** reúne os resíduos das fases anteriores e introduz eletrônicos, lâmpadas, medicamentos, produtos perigosos e materiais de saúde, que exigem pontos de coleta específicos.

As quatro fases totalizam 120 ocorrências de resíduos em uma jornada completa, considerando uma tentativa por fase. Na quarta fase, os dez últimos itens têm aceleração mais intensa: a travessia cai de 5,5 para 2,8 segundos e o intervalo entre entradas chega a 0,55 segundo, respeitando o limite de quatro produtos simultâneos. Concluir essa fase concede 1.000 pontos de bônus, além dos 100 por acerto, totalizando até 7.000 pontos na fase e 13.000 na jornada sem erros. Derrotas não concedem bônus.

O primeiro item entra aproximadamente um segundo após o início. Os intervalos da tabela representam o tempo máximo previsto entre entradas, podendo ser reduzidos quando a esteira fica vazia.

Após vencer a quarta fase, o jogador pode acessar a tela final da jornada, que apresenta a pontuação total, os acertos, os erros e a contaminação média, além do resultado de cada fase.

## Estrutura do projeto

```
Reciclando/
├── index.html                 # Entrada principal do jogo
├── README.md                  # Documentação do projeto
├── CREDITOS-DOS-ASSETS.md     # Créditos dos recursos
│
├── dados/                     # Configurações e conteúdo
│   ├── config.js
│   ├── itens.js
│   ├── lixeiras.js
│   ├── creditos.js
│   └── fases/
│       ├── fase1-casa.js
│       ├── fase2-escola.js
│       ├── fase3-cooperativa.js
│       └── fase4-centro.js
│
├── js/                        # Lógica e funcionamento
│   ├── base.js
│   ├── principal.js
│   ├── regras/
│   │   ├── sorteio.js
│   │   ├── partida.js
│   │   ├── pontuacao.js
│   │   ├── contaminacao.js
│   │   ├── progresso.js
│   │   └── validar-dados.js
│   ├── jogo/
│   │   ├── tela-jogo.js
│   │   ├── esteira.js
│   │   ├── lixeiras.js
│   │   ├── controles.js
│   │   ├── placar.js
│   │   └── retorno.js
│   ├── telas/
│   │   ├── inicial.js
│   │   ├── como-jogar.js
│   │   ├── creditos.js
│   │   ├── fases.js
│   │   ├── abertura.js
│   │   ├── cards.js
│   │   ├── resultado.js
│   │   └── final.js
│   └── extras/
│
├── css/                       # Aparência do jogo
│   ├── base.css
│   ├── jogo.css
│   ├── telas.css
│   └── cards.css
│
├── imagens/                   # Recursos visuais
│   ├── cenarios/
│   ├── itens/
│   ├── lixeiras/
│   └── icone.svg
│
├── fontes/                    # Fontes e licenças
└── testes/                    # Testes automatizados em Node.js
```

O arquivo `index.html` é o ponto de entrada do jogo e carrega os módulos na ordem necessária.

**Dados e configurações:**

- `dados/config.js`: pontuação, contaminação, tempos gerais e configurações.
- `dados/itens.js`: catálogo de resíduos e suas características.
- `dados/lixeiras.js`: catálogo das lixeiras e pontos de coleta.
- `dados/fases/fase1-casa.js`: configuração da fase Casa.
- `dados/fases/fase2-escola.js`: configuração da fase Escola.
- `dados/fases/fase3-cooperativa.js`: configuração da fase Cooperativa.
- `dados/fases/fase4-centro.js`: configuração da fase Centro de Resíduos Especiais.
- `dados/creditos.js`: conteúdo dos créditos.

**Lógica e funcionamento:**

- `js/base.js`: estrutura compartilhada e sistema de eventos.
- `js/regras/`: sorteio, controle da partida, pontuação, contaminação, progressão e validação dos dados.
- `js/jogo/`: esteira, lixeiras, controles, placar, feedback e interface da partida.
- `js/telas/`: telas inicial, seleção de fases, abertura, instruções, cards educativos, créditos e resultados, incluindo o resumo final.
- `js/principal.js`: controla o fluxo entre as telas e deve ser carregado por último.

**Interface e recursos:**

- `css/`: estilos gerais, jogo, demais telas e cards.
- `imagens/`: desenhos dos resíduos, lixeiras, cenários e ícone.
- `fontes/`: Londrina Solid e Lexend, incluídas com suas licenças para uso offline.
- `CREDITOS-DOS-ASSETS.md`: Créditos dos recursos utilizados.

## Testes automatizados

Com Node.js instalado, execute na raiz do projeto:

```sh
node testes/regras.cjs
node testes/interface.cjs
```

Os testes verificam o motor da esteira e a integração dos scripts com um DOM mínimo, incluindo recursos locais, as quatro fases, pontuação, derrota, pausa, cards, desbloqueio e tela final. A aparência deve ser conferida no navegador.

## Testes e demonstração final

Para demonstrar o funcionamento da versão final, devem ser verificados:

- Execução do jogo e navegação pelas telas.
- Descarte correto e incorreto, incluindo a queda de resíduos da esteira.
- Pontuação, contaminação e condições de vitória e derrota.
- Cards educativos e desbloqueio sequencial das quatro fases.
- Reinício, pausa e progressão entre fases.
- Efeitos sonoros e controle de som, quando integrados.
- Tela final e consolidação dos resultados da jornada.

Na tela de seleção de fases, cinco cliques seguidos no título ativam o modo de teste e liberam as fases disponíveis, facilitando a demonstração.

O Trello acompanha as tarefas, validações e eventuais problemas encontrados durante o desenvolvimento.

## Apresentação final

A apresentação final está prevista para **14/12/2026**, com as quatro fases integradas.
