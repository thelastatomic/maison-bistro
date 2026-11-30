/**
 * Recursos visuais do site.
 * Fotografias ilustrativas do Unsplash (licença Unsplash — uso livre).
 * Para trocar uma imagem, basta substituir o ID da foto.
 */

const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop`;

export const images = {
  hero: {
    src: unsplash("1414235077428-338989a2e8c0"),
    alt: "Prato contemporâneo servido em mesa posta à luz de velas",
  },
  about: {
    main: {
      src: unsplash("1577219491135-ce391730fb2c"),
      alt: "Cozinheiro finalizando um prato sob luminárias de cobre",
    },
    secondary: {
      src: unsplash("1550966871-3ed3cdb5ed0c"),
      alt: "Salão claro com mesas postas e toalhas brancas",
    },
    detail: {
      src: unsplash("1581349485608-9469926a8e5e"),
      alt: "Pratos sendo empratados com precisão na cozinha",
    },
  },
  experience: {
    salon: {
      src: unsplash("1517248135467-4c7edcad34c4"),
      alt: "Salão principal com iluminação baixa e mobiliário em madeira",
    },
    bar: {
      src: unsplash("1590846406792-0adc7f938f1d"),
      alt: "Bar com iluminação âmbar e banquetas",
    },
    fire: {
      src: unsplash("1600565193348-f74bd3c7ccdf"),
      alt: "Chef trabalhando com chamas na cozinha aberta",
    },
    wine: {
      src: unsplash("1510812431401-41d2bd2722f3"),
      alt: "Brinde com taças de vinho tinto",
    },
    lamps: {
      src: unsplash("1535850452425-140ee4a8dbae"),
      alt: "Luminárias pendentes sobre o balcão do salão",
    },
    dining: {
      src: unsplash("1533777857889-4be7c70b33f7"),
      alt: "Cliente apreciando um prato em ambiente aconchegante",
    },
    plating: {
      src: unsplash("1428515613728-6b4607e44363"),
      alt: "Cozinha profissional em plena atividade",
    },
    band: {
      src: unsplash("1600891964599-f61ba0e24092"),
      alt: "Mesa farta com pratos variados para compartilhar",
    },
  },
  reservation: {
    src: unsplash("1599458252573-56ae36120de1"),
    alt: "Mesa reservada com placa sobre a toalha",
  },
} as const;

export { unsplash };
