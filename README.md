# Meus Vinis

Catálogo pessoal de discos de vinil, feito para o iPhone em tela cheia.

- Visual minimalista: barra superior com ícones, título que encolhe ao rolar e busca que só aparece quando você toca na lupa
- Grade só com capas (ou com título, artista e ano, pelo botão no topo), com um movimento leve ao rolar (as capas inclinam um pouco, sempre inteiras), e Cover Flow
- Fundo tirado da própria capa na tela do disco e no Cover Flow
- Tela do disco com capa grande, texto pequeno e ações (Spotify, tela cheia, remover) no menu de três pontinhos
- Fonte [Instrument Sans](https://fonts.google.com/specimen/Instrument+Sans) (SIL OFL 1.1), incluída em `fonts/`
- Capa em 3D na tela de detalhe: toque para abrir a capa dupla (os discos saem dos bolsos) ou para girar até o verso; arraste para o lado para girar
- Só capas: frente, verso e capa aberta (encartes, fotos dos discos e rótulos não são baixados nem guardados)
- Álbuns com vários discos: até 3 discos visíveis no Cover Flow; na capa aberta os discos se distribuem sobre os painéis; sem arte interna, tocar na capa tira os discos em leque
- Busca no MusicBrainz aceitando álbum e artista misturados, em qualquer ordem, com os resultados agrupados por álbum e as edições abaixo de cada um; filtro "Só vinil"
- Leitor de código de barras pela câmera (EAN/UPC), com [zxing-wasm](https://github.com/Sec-ant/zxing-wasm) (MIT) incluído em `scanner/` e [ZXing](https://github.com/zxing-js/library) (Apache-2.0) como reserva. O código é procurado no MusicBrainz; se não estiver lá, no Discogs (opcional, com token pessoal em Organizar) e, por último, no catálogo da Apple para descobrir o álbum
- Imagens do Cover Art Archive
- Link para abrir o álbum no Spotify
- Coleção e lista de desejos (o disco que você comprou passa para a coleção com um toque)
- Ordenar (adicionados, artista, título, ano, ouvidos) e agrupar a grade (letra, década, gênero)
- Lista de faixas por lado (A, B, C...), marcar como ouvido e estatísticas da coleção
- Capa que voa da grade até a tela do disco; disco gira quando a capa dupla está aberta; cor do vinil a partir da descrição da edição
- Busca enquanto você digita (debounce), descartando buscas antigas da fila
- A coleção fica salva no próprio navegador (localStorage)
- Sincronização entre aparelhos com login do Google (Firebase Authentication + Cloud Firestore): cada disco é um documento em `users/{uid}/discos`, vale a alteração mais nova e as exclusões também sincronizam. A configuração do projeto fica em `firebase-config.js`
- Configurações (engrenagem no topo): conta Google, Discogs, tema automático/claro/escuro/sistema, informações na grade, buscar só vinil, exportar e importar backup, limpar imagens guardadas
- Cache local com service worker: imagens ficam guardadas no aparelho; respostas das APIs são reaproveitadas (buscas por 3 dias, dados dos discos por 30 dias)

## Usar no iPhone

Abra o endereço do GitHub Pages no Safari, toque em Compartilhar e depois em "Adicionar à Tela de Início". O app passa a abrir em tela cheia, com ícone próprio.

## Regras do Firestore

Cole em Firestore Database › Regras:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
    // Login do app instalado no iPhone: o Safari entrega o login por um código secreto de uso único
    match /pareamento/{code} {
      allow get, delete: if code.size() == 64;
      allow create: if code.size() == 64
        && request.resource.data.keys().hasOnly(['tok', 'em'])
        && request.resource.data.tok is string && request.resource.data.tok.size() < 4096;
    }
  }
}
```
