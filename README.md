# Tela Acesa · portfólio de Matheus Galvain

Next.js 15 + React 19 + TypeScript. Sem Tailwind: o visual inteiro está em `src/app/globals.css`.

## Rodar

```bash
npm install
npm run dev      # http://localhost:3000
```

Build de produção: `npm run build && npm start`. Para publicar, é só importar a pasta na Vercel.

## Onde está cada coisa

| Arquivo | O que faz |
|---|---|
| `src/app/page.tsx` | Ordem das seções |
| `src/components/Hero.tsx` | Banner + o mergulho no scroll (seção de 270svh, banner fixo) |
| `src/lib/marble.ts` | O mármore em meio-tom (canvas 2D): zoom, calor laranja, afinamento |
| `src/components/HowIWork.tsx` + `src/lib/flow.ts` | "Como eu trabalho": pontos que viram ideia → esboço → código → site pronto (`public/img/site.jpg`) |
| `src/components/Career.tsx` | Trajetória; a linha de cada cargo se desenha com o scroll |
| `src/components/Projects.tsx` | Qhiethus, sites da empresa (carrossel), Behance |
| `src/lib/ticker.ts` | Um único loop de animação com Lenis (scroll suave) |
| `src/i18n/en.ts` | Textos em inglês, com a frase em português como chave |
| `public/img/` | Imagens |

## Ajustar o scroll

- Duração do mergulho: `.dive{height:270svh}` em `globals.css`. Mais alto = mais lento.
- Etapas do mergulho: os números em `range(dp, a, b)` dentro de `Hero.tsx` (0 = início, 1 = fim).
- Duração de "Como eu trabalho": `.flow{height:520svh}`; as paradas de cada etapa ficam em `KEY` em `HowIWork.tsx`.
- Suavidade do scroll: `lerp` em `src/lib/ticker.ts` (menor = mais suave).

## Formulário de contato

O formulário (`src/components/Contact.tsx`) envia pelo [Web3Forms](https://web3forms.com): grátis (250 mensagens/mês), sem servidor.

1. Em https://web3forms.com, digite seu e-mail e clique em **Create Access Key**. A chave chega no seu e-mail.
2. Crie um arquivo `.env.local` na raiz com `NEXT_PUBLIC_WEB3FORMS_KEY=sua-chave` (para testar local).
3. Na Vercel: **Settings → Environment Variables**, adicione `NEXT_PUBLIC_WEB3FORMS_KEY` com a mesma chave e faça um novo deploy.

As mensagens chegam no e-mail usado para criar a chave.

## Textos

Escreva em português direto no componente, dentro de `t("...")`, e coloque a tradução em `src/i18n/en.ts` com a mesma frase como chave.
