# Maison Bistrô — Site demonstrativo

Site institucional de um restaurante **fictício**, criado como peça de portfólio da **Beppler Web Studio**.

> Todas as informações (endereço, telefone, WhatsApp, Instagram, preços e história) são fictícias e estão identificadas como tal no site. O WhatsApp usa o número demonstrativo `+55 (00) 90000-0000` (DDD 00 não existe).

## Tecnologias

- Next.js 16 (App Router, Turbopack) + React 19
- TypeScript
- Tailwind CSS 4
- Framer Motion (animações)
- Lucide React (ícones)
- `next/font` (Cormorant Garamond + Manrope) e `next/image` (AVIF/WebP)

## Como executar no VS Code

1. Instale o **Node.js 20.9 ou superior** (recomendado: versão LTS em https://nodejs.org).
2. Abra a pasta `maison-bistro` no VS Code (**Arquivo → Abrir Pasta**).
3. Abra o terminal integrado (**Ctrl + '**) e rode:

```powershell
npm install
```

```powershell
npm run dev
```

4. Acesse **http://localhost:3000**.

### Outros comandos

| Comando             | O que faz                               |
| ------------------- | --------------------------------------- |
| `npm run build`     | Gera a versão de produção               |
| `npm run start`     | Roda a versão de produção localmente    |
| `npm run lint`      | Verifica o código com ESLint            |
| `npm run typecheck` | Verifica os tipos do TypeScript         |

Extensões recomendadas: **Tailwind CSS IntelliSense** e **ESLint**.

## Publicação na Vercel

**Opção 1 — pelo GitHub (recomendado)**

1. Crie um repositório no GitHub e envie a pasta `maison-bistro`.
2. Em https://vercel.com, clique em **Add New → Project** e importe o repositório.
3. A Vercel detecta o Next.js automaticamente. Clique em **Deploy**.

**Opção 2 — pela CLI**

```powershell
npx vercel
```

**Variável opcional:** `NEXT_PUBLIC_SITE_URL` com o domínio final (ex.: `https://maisonbistro.com.br`), usada em metadata, Open Graph e sitemap. Sem ela, a URL do deploy da Vercel é usada automaticamente. Veja `.env.example`.

## Estrutura

```
src/
├── app/                    # Páginas (App Router)
│   ├── layout.tsx          # Layout raiz, fontes, metadata/SEO/Open Graph
│   ├── page.tsx            # Home (monta as seções)
│   ├── not-found.tsx       # Página 404
│   ├── robots.ts / sitemap.ts
│   └── icon.svg            # Favicon
├── components/
│   ├── layout/             # Header, MobileMenu, Footer, DemoBanner
│   ├── sections/           # Hero, Marquee, About, MenuSection, Experience, Reservation, Contact
│   ├── menu/               # MenuCard, MenuFilter
│   ├── reservation/        # ReservationForm, FormField
│   ├── experience/         # ParallaxBand
│   ├── contact/            # StylizedMap
│   ├── providers/          # MotionProvider (respeita "reduzir movimento")
│   └── ui/                 # Button, Logo, Reveal, SectionHeading, DemoTag, InstagramIcon
├── config/
│   ├── site.ts             # Nome, contatos (fictícios), horários, WhatsApp, navegação
│   └── images.ts           # Recursos visuais (fotos do Unsplash)
├── data/
│   ├── menu.ts             # Cardápio: categorias, pratos, preços
│   └── content.ts          # Textos institucionais e galeria
├── hooks/useActiveSection.ts
├── lib/                    # whatsapp.ts (mensagem e máscara), utils.ts
└── styles/globals.css      # Tokens de design (cores, fontes) e utilitários
```

## Personalização rápida

- **Contatos / WhatsApp / horários:** `src/config/site.ts`
- **Pratos e preços:** `src/data/menu.ts`
- **Fotos:** `src/config/images.ts` (troque o ID da foto do Unsplash)
- **Cores e fontes:** `src/styles/globals.css` (bloco `@theme`) e `src/app/layout.tsx`

## Recursos implementados

- Header transparente que ganha fundo com blur ao rolar, com destaque da seção ativa
- Menu mobile em tela cheia (trava a rolagem, fecha com Esc)
- Hero com zoom de entrada, parallax e revelação do título linha a linha
- Animações de entrada na rolagem e revelação de imagens
- Cardápio com filtro por categoria e transições suaves
- Galeria em mosaico com legendas e faixa com parallax
- Reservas com validação em tempo real, máscara de telefone, horários por dia da semana (almoço aos domingos, fechado às segundas) e envio da mensagem formatada pelo WhatsApp
- SEO: metadata, Open Graph, Twitter Card, robots, sitemap, HTML semântico
- Acessibilidade: link "pular para o conteúdo", foco visível, `aria-*` nos formulários e abas, suporte a `prefers-reduced-motion`

## Créditos

Fotografias ilustrativas: [Unsplash](https://unsplash.com) (licença Unsplash).
Desenvolvimento: Beppler Web Studio.
