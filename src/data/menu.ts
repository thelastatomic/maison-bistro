import { unsplash } from "@/config/images";

/**
 * Cardápio demonstrativo. Pratos e preços são fictícios.
 */

export type MenuCategoryId = "entradas" | "principais" | "sobremesas" | "bebidas";

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  description: string;
}

export interface MenuItem {
  id: string;
  category: MenuCategoryId;
  name: string;
  description: string;
  price: number;
  image: string;
  imageAlt: string;
  tags?: string[];
}

export const menuCategories: MenuCategory[] = [
  {
    id: "entradas",
    label: "Entradas",
    description: "Pequenas composições para abrir o apetite e a conversa.",
  },
  {
    id: "principais",
    label: "Pratos principais",
    description: "Técnica clássica, ingredientes da estação e fogo preciso.",
  },
  {
    id: "sobremesas",
    label: "Sobremesas",
    description: "Finais delicados, do clássico ao autoral.",
  },
  {
    id: "bebidas",
    label: "Bebidas",
    description: "Carta de vinhos, coquetelaria autoral e cafés especiais.",
  },
];

export const menuItems: MenuItem[] = [
  // Entradas
  {
    id: "burrata-heirloom",
    category: "entradas",
    name: "Burrata & tomates heirloom",
    description: "Burrata cremosa, tomates de herança, manjericão, azeite extravirgem e flor de sal.",
    price: 68,
    image: unsplash("1592417817098-8fd3d9eb14a5"),
    imageAlt: "Salada de tomates coloridos com queijo fresco e manjericão",
    tags: ["Vegetariano"],
  },
  {
    id: "folhas-beterraba",
    category: "entradas",
    name: "Folhas da horta & beterraba",
    description: "Mix de folhas jovens, beterraba assada, cebola roxa em conserva e vinagrete de mostarda.",
    price: 52,
    image: unsplash("1540189549336-e6e99c3679fe"),
    imageAlt: "Salada de folhas verdes servida em prato escuro",
    tags: ["Vegano"],
  },
  {
    id: "bolinhos-cordeiro",
    category: "entradas",
    name: "Kefta de cordeiro",
    description: "Bolinhos de cordeiro com especiarias, rúcula selvagem e coalhada de hortelã.",
    price: 64,
    image: unsplash("1529042410759-befb1204b468"),
    imageAlt: "Bolinhos de carne servidos sobre folhas de rúcula",
    tags: ["Assinatura"],
  },
  {
    id: "folhado-cabra",
    category: "entradas",
    name: "Folhado de queijo de cabra",
    description: "Massa filo crocante, queijo de cabra, mel de flor de laranjeira e tomilho.",
    price: 58,
    image: unsplash("1546039907-7fa05f864c02"),
    imageAlt: "Folhados dourados decorados com ervas frescas",
    tags: ["Vegetariano"],
  },
  {
    id: "salada-mediterranea",
    category: "entradas",
    name: "Salada mediterrânea",
    description: "Pepino, azeitonas kalamata, tomate-cereja, feta curada e orégano fresco.",
    price: 49,
    image: unsplash("1625944230945-1b7dd3b949ab"),
    imageAlt: "Salada grega com queijo feta e azeitonas em tigela",
  },
  {
    id: "mesa-compartilhar",
    category: "entradas",
    name: "Mesa para compartilhar",
    description: "Seleção do chef com pães de fermentação natural, pastas, conservas e embutidos.",
    price: 96,
    image: unsplash("1502301103665-0b95cc738daf"),
    imageAlt: "Pequenos pratos variados dispostos sobre a mesa",
    tags: ["Para 2 pessoas"],
  },

  // Pratos principais
  {
    id: "risoto-trufado",
    category: "principais",
    name: "Risoto de cogumelos & trufa",
    description: "Arbóreo cremoso, cogumelos frescos, parmesão 24 meses e lâminas de trufa negra.",
    price: 128,
    image: unsplash("1476124369491-e7addf5db371"),
    imageAlt: "Risoto cremoso servido em prato fundo branco",
    tags: ["Assinatura", "Vegetariano"],
  },
  {
    id: "salmao-ervas",
    category: "principais",
    name: "Salmão em crosta de ervas",
    description: "Salmão selado, crosta de ervas finas, legumes glaceados e beurre blanc cítrico.",
    price: 136,
    image: unsplash("1467003909585-2f8a72700288"),
    imageAlt: "Filé de salmão grelhado com legumes",
  },
  {
    id: "camaroes-coco",
    category: "principais",
    name: "Camarões ao curry de coco",
    description: "Camarões-rosa, curry suave de coco, capim-limão e arroz de jasmim.",
    price: 142,
    image: unsplash("1559847844-5315695dadae"),
    imageAlt: "Camarões em molho de curry com arroz",
  },
  {
    id: "tomahawk",
    category: "principais",
    name: "Tomahawk na brasa",
    description: "Corte maturado 30 dias, alecrim, alho confitado e batatas rústicas. Serve duas pessoas.",
    price: 289,
    image: unsplash("1615937657715-bc7b4b7962c1"),
    imageAlt: "Tomahawk grelhado em frigideira de ferro com alecrim",
    tags: ["Para 2 pessoas"],
  },
  {
    id: "bife-ancho",
    category: "principais",
    name: "Bife ancho & fritas rústicas",
    description: "Ancho grelhado, fritas com ervas e parmesão, molho chimichurri da casa.",
    price: 154,
    image: unsplash("1600891964092-4316c288032e"),
    imageAlt: "Bife fatiado acompanhado de batatas fritas rústicas",
  },
  {
    id: "lombo-maca",
    category: "principais",
    name: "Lombo suíno & maçã caramelizada",
    description: "Lombo de porco ibérico, maçã caramelizada no calvados e brócolis tostado.",
    price: 132,
    image: unsplash("1432139555190-58524dae6a55"),
    imageAlt: "Lombo suíno coberto com maçã caramelizada e brócolis",
  },

  // Sobremesas
  {
    id: "tiramisu",
    category: "sobremesas",
    name: "Tiramisù da Maison",
    description: "Mascarpone, café espresso, biscoito artesanal e cacau 70%.",
    price: 42,
    image: unsplash("1571877227200-a0d98ea607e9"),
    imageAlt: "Fatia de tiramisù polvilhada com cacau",
    tags: ["Assinatura"],
  },
  {
    id: "panna-cotta",
    category: "sobremesas",
    name: "Panna cotta de baunilha",
    description: "Baunilha de Madagascar, morangos macerados e redução de vinho do Porto.",
    price: 38,
    image: unsplash("1488477181946-6428a0291777"),
    imageAlt: "Potinhos de panna cotta com morangos frescos",
  },
  {
    id: "chocolate-70",
    category: "sobremesas",
    name: "Bolo de chocolate 70%",
    description: "Camadas de chocolate amargo, ganache aveludada e flor de sal.",
    price: 44,
    image: unsplash("1578985545062-69928b1d9587"),
    imageAlt: "Bolo de chocolate com cobertura escorrendo",
  },
  {
    id: "caramelo-salgado",
    category: "sobremesas",
    name: "Gelato & caramelo salgado",
    description: "Gelato de creme, caramelo salgado quente e crocante de amêndoas.",
    price: 36,
    image: unsplash("1551024506-0bccd828d307"),
    imageAlt: "Calda de caramelo sendo despejada sobre sobremesa gelada",
  },
  {
    id: "petit-fours",
    category: "sobremesas",
    name: "Petit fours",
    description: "Seleção de pequenas confeitarias do dia para acompanhar o café.",
    price: 48,
    image: unsplash("1579372786545-d24232daf58c"),
    imageAlt: "Pequenos doces finos dispostos em suporte",
    tags: ["Para compartilhar"],
  },

  // Bebidas
  {
    id: "vinho-tinto",
    category: "bebidas",
    name: "Taça de vinho tinto",
    description: "Seleção do sommelier entre rótulos do Velho e do Novo Mundo.",
    price: 46,
    image: unsplash("1510812431401-41d2bd2722f3"),
    imageAlt: "Taças de vinho tinto em um brinde",
  },
  {
    id: "negroni",
    category: "bebidas",
    name: "Negroni defumado",
    description: "Gin, vermute rosso, bitter e casca de laranja defumada na mesa.",
    price: 44,
    image: unsplash("1514362545857-3bc16c4c7d1b"),
    imageAlt: "Coquetel âmbar em copo baixo sobre balcão de madeira",
    tags: ["Assinatura"],
  },
  {
    id: "old-fashioned",
    category: "bebidas",
    name: "Old fashioned",
    description: "Bourbon, xarope de açúcar demerara, angostura e gelo cristalino.",
    price: 48,
    image: unsplash("1470337458703-46ad1756a187"),
    imageAlt: "Whisky sendo servido sobre gelo em copo baixo",
  },
  {
    id: "frutas-negras",
    category: "bebidas",
    name: "Jardim de frutas negras",
    description: "Vodka, amora, cassis, limão-siciliano e laranja desidratada.",
    price: 42,
    image: unsplash("1536935338788-846bb9981813"),
    imageAlt: "Coquetel escuro decorado com amoras e laranja desidratada",
  },
  {
    id: "mojito",
    category: "bebidas",
    name: "Mojito da casa",
    description: "Rum branco, hortelã fresca, limão e água com gás. Versão sem álcool disponível.",
    price: 36,
    image: unsplash("1551538827-9c037cb4f32a"),
    imageAlt: "Mojito com hortelã e rodela de limão",
  },
  {
    id: "cafe-especial",
    category: "bebidas",
    name: "Café especial",
    description: "Grãos de microlotes selecionados, extraídos em espresso ou coado.",
    price: 14,
    image: unsplash("1495474472287-4d71bcdd2085"),
    imageAlt: "Xícaras de café com arte no leite",
  },
];

export const formatPrice = (value: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);
