# Landing Page — Bianca S.B Nail Designer

Landing page institucional criada para a empresa de nail design da minha esposa, **Bianca S.B**. O site apresenta os serviços, o portfólio de unhas, depoimentos, dúvidas frequentes e um botão de agendamento direto pelo WhatsApp.

## Sobre o projeto

- Página única (single page), responsiva para desktop e celular
- Seções: Hero, faixa de serviços animada, A Artista, Portfólio, Serviços, FAQ, Depoimentos e Contato com mapa do Google
- Links de WhatsApp com mensagem pré-formatada (inclusive com os serviços selecionados)
- Deploy na Vercel

## Tecnologias

- [Vite](https://vite.dev/)
- React + TypeScript
- Tailwind CSS v3
- Framer Motion (`motion/react`)
- Fontes Playfair Display e Inter (`@fontsource`)

## Como rodar

Pré-requisito: Node.js instalado.

```bash
npm install      # instala as dependências
npm run dev      # inicia o servidor de desenvolvimento
npm run build    # gera a versão de produção em dist/
npm run preview  # pré-visualiza a build de produção
npm run lint     # roda o linter (oxlint)
```

## Onde editar o conteúdo

Todo o texto, preços, serviços, portfólio e dados de contato ficam centralizados em `src/content/site.ts`. As imagens estão em `public/images/`.

## Estrutura

```
src/
  components/   # faixa dourada, divisores de onda, selo, botão flutuante
  content/      # conteúdo do site
  features/     # seções da página (hero, about, portfolio, services, faq, testimonials, contact)
  lib/          # helpers (links do WhatsApp)
  types/        # tipos TypeScript
public/         # imagens e favicon
```

## Deploy

O projeto está configurado para deploy automático na Vercel a partir da branch `main`. O arquivo `vercel.json` define os headers de segurança.
