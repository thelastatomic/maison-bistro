import { images } from "@/config/images";

/** Textos institucionais (história fictícia). */

export const aboutPillars = [
  {
    number: "01",
    title: "Filosofia gastronômica",
    text: "Uma cozinha de autor que dialoga com as tradições francesa, mediterrânea e asiática — sem excessos, com respeito ao ingrediente e ao tempo de cada preparo.",
  },
  {
    number: "02",
    title: "Ingredientes selecionados",
    text: "Trabalhamos com pequenos produtores, pescados do dia e hortaliças orgânicas. O cardápio muda com as estações, porque o melhor sabor é o do momento certo.",
  },
  {
    number: "03",
    title: "Experiência completa",
    text: "Luz baixa, serviço atento e uma carta de vinhos pensada para cada prato. Cada visita é desenhada para ser lembrada muito depois da sobremesa.",
  },
] as const;

export const aboutStats = [
  { value: "14", label: "anos de história" },
  { value: "48", label: "lugares no salão" },
  { value: "320", label: "rótulos na adega" },
] as const;

export const marqueeWords = [
  "Gastronomia internacional",
  "Ingredientes sazonais",
  "Carta de vinhos autoral",
  "Cozinha aberta",
  "Coquetelaria clássica",
  "Ambiente intimista",
];

export type GalleryItem = {
  src: string;
  alt: string;
  caption: string;
  label: string;
  className: string;
};

/**
 * Composição do mosaico da seção Experiência.
 * As classes definem o encaixe no grid de 12 colunas em telas grandes.
 */
export const galleryItems: GalleryItem[] = [
  {
    ...images.experience.salon,
    label: "O salão",
    caption: "Madeira, couro e luz âmbar",
    className: "md:col-span-7 md:row-span-2 aspect-[4/5] md:aspect-auto",
  },
  {
    ...images.experience.fire,
    label: "A cozinha",
    caption: "Fogo, técnica e precisão",
    className: "md:col-span-5 aspect-[4/3] md:aspect-auto",
  },
  {
    ...images.experience.wine,
    label: "A adega",
    caption: "Mais de 300 rótulos",
    className: "md:col-span-5 aspect-[4/3] md:aspect-auto",
  },
  {
    ...images.experience.lamps,
    label: "Os detalhes",
    caption: "Iluminação desenhada para a noite",
    className: "md:col-span-4 aspect-[4/5] md:aspect-auto",
  },
  {
    ...images.experience.bar,
    label: "O bar",
    caption: "Coquetelaria clássica e autoral",
    className: "md:col-span-4 aspect-[4/5] md:aspect-auto",
  },
  {
    ...images.experience.dining,
    label: "A mesa",
    caption: "Tempo para saborear",
    className: "md:col-span-4 aspect-[4/5] md:aspect-auto",
  },
];
