# Web's Book: front-end

Web e celular num só projeto (Expo 54, React Native 0.81, TypeScript). O contrato da API, as telas e as regras de
branch ficam na [documentação](https://github.com/andrericao/Web-s-Book-Docs).

## Rodar

Requer Node 22.

```sh
npm ci
cp .env.example .env    # EXPO_PUBLIC_API_URL=http://localhost:8080/v1 (no celular, o IP do computador)
npm run web             # sem EXPO_PUBLIC_API_URL, usa as histórias de exemplo, sem rede
                        # ou: npm start, e abrir no celular com o Expo Go
```

## Testar

```sh
npm run lint
npm run typecheck
npm run test:ci    # Jest, com cobertura mínima de 80%
npm run doctor
```

O GitHub Actions repete tudo na checagem `verify`.

## Organização

- `app/`: rotas; só montam telas.
- `src/shared/`: componentes, tema, traduções e HTTP.
- `src/modules/<contexto>/`: `domain` (regras puras), `application` (casos de uso e hooks), `infrastructure` (API e
  armazenamento) e `ui`. O ESLint barra dependências na direção errada.
- Textos da interface em `src/shared/i18n/`, um arquivo por idioma: `pt-BR`, `en` e `es`.

## Licença

[AGPL-3.0](LICENSE) com termo de atribuição ([NOTICE](NOTICE)).
