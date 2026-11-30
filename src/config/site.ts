/**
 * Configurações centrais do site.
 *
 * ATENÇÃO: Maison Bistrô é um restaurante FICTÍCIO criado para demonstração
 * no portfólio da Beppler Web Studio. Endereço, telefone, WhatsApp e redes
 * sociais abaixo são dados demonstrativos e não pertencem a nenhum
 * estabelecimento real.
 */

const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;

export const siteConfig = {
  name: "Maison Bistrô",
  shortName: "Maison",
  tagline: "Uma experiência que vai além do sabor.",
  description:
    "Maison Bistrô — restaurante contemporâneo de gastronomia internacional. Projeto demonstrativo e fictício desenvolvido pela Beppler Web Studio.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000"),
  locale: "pt_BR",
  foundedYear: 2012,

  studio: {
    name: "Beppler Web Studio",
  },

  /** Dados de contato — TODOS FICTÍCIOS. */
  contact: {
    address: {
      street: "Rua das Oliveiras, 000",
      district: "Bairro Jardim Exemplo",
      city: "Cidade Fictícia — BR",
    },
    phoneDisplay: "+55 (00) 0000-0000",
    phoneHref: "tel:+550000000000",
    /** Número de WhatsApp demonstrativo (DDD 00 não existe). */
    whatsappNumber: "5500900000000",
    whatsappDisplay: "+55 (00) 90000-0000",
    instagramHandle: "@maisonbistro.demo",
    instagramUrl: "https://www.instagram.com/",
    email: "contato@maisonbistro.demo",
    /** Busca genérica — não aponta para um endereço real. */
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=restaurante+bistro",
  },

  hours: [
    { days: "Terça a quinta", time: "19h — 23h" },
    { days: "Sexta e sábado", time: "19h — 00h30" },
    { days: "Domingo", time: "12h — 16h" },
    { days: "Segunda", time: "Fechado" },
  ],

  /** Horários disponíveis para reserva. */
  reservationSlots: [
    "12:00",
    "12:30",
    "13:00",
    "13:30",
    "14:00",
    "19:00",
    "19:30",
    "20:00",
    "20:30",
    "21:00",
    "21:30",
    "22:00",
  ],
  maxGuests: 10,
} as const;

export const navItems = [
  { label: "Sobre", href: "#sobre", id: "sobre" },
  { label: "Cardápio", href: "#cardapio", id: "cardapio" },
  { label: "Experiência", href: "#experiencia", id: "experiencia" },
  { label: "Reservas", href: "#reservas", id: "reservas" },
  { label: "Contato", href: "#contato", id: "contato" },
] as const;

export type NavItem = (typeof navItems)[number];
