# Meus Vinis

Catálogo pessoal de discos de vinil, feito para o iPhone em tela cheia.

- Grade e Cover Flow, com o disco saindo um pouco da capa
- Capa em 3D na tela de detalhe: toque para abrir a capa dupla (os discos saem dos bolsos) ou para girar até o verso; arraste para o lado para girar
- Faixa com encartes e mídia, com visualização em tela cheia
- Busca no MusicBrainz aceitando álbum e artista misturados, em qualquer ordem, com os resultados agrupados por álbum e as edições abaixo de cada um; filtro "Só vinil"
- Leitor de código de barras pela câmera (EAN/UPC): o código leva direto à edição certa e o disco é adicionado sozinho quando há uma só correspondência; também dá para digitar o código na busca. A leitura usa a biblioteca [ZXing](https://github.com/zxing-js/library) (Apache-2.0, incluída como `zxing.min.js`)
- Imagens do Cover Art Archive
- Link para abrir o álbum no Spotify
- A coleção fica salva no próprio navegador (localStorage)
- Cache local com service worker: imagens ficam guardadas no aparelho; respostas das APIs são reaproveitadas (buscas por 3 dias, dados dos discos por 30 dias)

## Usar no iPhone

Abra o endereço do GitHub Pages no Safari, toque em Compartilhar e depois em "Adicionar à Tela de Início". O app passa a abrir em tela cheia, com ícone próprio.
