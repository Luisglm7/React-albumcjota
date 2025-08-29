# Meu Catálogo Musical

Este projeto é um catálogo de músicas feito em React Native (compatível com React Native Web), exibindo informações de um álbum e permitindo abrir links externos para cada música.

## Funcionalidades

- Exibe capa, nome do artista e nome do álbum.
- Lista de músicas com título, subtítulo e ano.
- Botão "Reproduzir" para cada música, que abre o link externo (YouTube, Spotify, etc).

## Pré-requisitos

- Node.js instalado
- Yarn ou npm
- React Native ou ambiente React Native Web

## Instalação

1. Clone o repositório:
   ```
   git clone https://github.com/seu-usuario/meu-catalogo.git
   ```
2. Instale as dependências:
   ```
   npm install
   ```
   ou
   ```
   yarn
   ```

## Estrutura dos dados

O arquivo `catalogo.json` deve conter os dados das músicas, por exemplo:

```json
[
  {
    "id": 1,
    "titulo": "Música 1",
    "subtitulo": "Subtítulo 1",
    "ano": 2023,
    "link": "https://www.youtube.com/watch?v=abc123"
  },
  {
    "id": 2,
    "titulo": "Música 2",
    "subtitulo": "Subtítulo 2",
    "ano": 2024,
    "link": "https://www.youtube.com/watch?v=def456"
  }
]
```

Coloque a imagem do álbum em `assets/album.jpg`.

## Como rodar

- Para React Native Web:
  ```
  npm start
  ```
- Para React Native (mobile):
  ```
  npx react-native run-android
  ```
  ou
  ```
  npx react-native run-ios
  ```

## Personalização

- Edite o arquivo `catalogo.json` para adicionar ou remover músicas.
- Troque a imagem do álbum em `assets/album.jpg`.
- Edite os nomes do artista e álbum diretamente no componente.

## Licença

MIT