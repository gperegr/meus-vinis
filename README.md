# Meus Vinis

Catálogo pessoal de discos de vinil, feito para o iPhone em tela cheia.

- Visual minimalista: barra superior com ícones, título que encolhe ao rolar e busca que só aparece quando você toca na lupa
- Grade só com capas (ou com título, artista e ano, pelo botão no topo) e Cover Flow; na grade, o disco sai aos poucos da capa conforme ela passa pelo meio da tela
- Fundo tirado da própria capa na tela do disco e no Cover Flow
- Tela do disco com capa grande, texto pequeno e ações (Spotify, tela cheia, remover) no menu de três pontinhos
- Fonte [Instrument Sans](https://fonts.google.com/specimen/Instrument+Sans) (SIL OFL 1.1), incluída em `fonts/`
- Capa em 3D na tela de detalhe: toque para abrir a capa dupla (os discos saem dos bolsos) ou para girar até o verso; arraste para o lado para girar
- Faixa com encartes e mídia, com visualização em tela cheia
- Busca no MusicBrainz aceitando álbum e artista misturados, em qualquer ordem, com os resultados agrupados por álbum e as edições abaixo de cada um; filtro "Só vinil"
- Leitor de código de barras pela câmera (EAN/UPC): o código leva direto à edição certa e o disco é adicionado sozinho quando há uma só correspondência; também dá para digitar o código na busca. A leitura usa a biblioteca [ZXing](https://github.com/zxing-js/library) (Apache-2.0, incluída como `zxing.min.js`)
- Imagens do Cover Art Archive
- Link para abrir o álbum no Spotify
- Coleção e lista de desejos (o disco que você comprou passa para a coleção com um toque)
- Ordenar (adicionados, artista, título, ano, ouvidos) e agrupar a grade (letra, década, gênero)
- Lista de faixas por lado (A, B, C...), marcar como ouvido e estatísticas da coleção
- Capa que voa da grade até a tela do disco; disco gira quando a capa dupla está aberta; foto do selo quando existir; cor do vinil a partir da descrição da edição
- Busca enquanto você digita (debounce), descartando buscas antigas da fila
- A coleção fica salva no próprio navegador (localStorage)
- Cache local com service worker: imagens ficam guardadas no aparelho; respostas das APIs são reaproveitadas (buscas por 3 dias, dados dos discos por 30 dias)

## Usar no iPhone

Abra o endereço do GitHub Pages no Safari, toque em Compartilhar e depois em "Adicionar à Tela de Início". O app passa a abrir em tela cheia, com ícone próprio.
