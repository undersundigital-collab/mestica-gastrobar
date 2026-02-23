
export const BUSINESS_INFO = {
  name: "Mestiça Gastrobar",
  address: "Caminho das Alfarrobeiras, Vilamoura, 8125-406 Quarteira, Portugal",
  phone: "+351 914 626 514",
  phoneDisplay: "+351 914 626 514",
  email: "geral@mesticagastrobar.pt",
  reservationLink: "https://www.thefork.pt/restaurante/mestica-r821611",
  instagram: "https://www.instagram.com/mestica_gastrobar",
  googleMaps: "https://maps.app.goo.gl/Nm1y84bzBpp3kahq9",
  hours: [
    { days: "Terça a Quinta", lunch: "12:30–14:30", dinner: "19:00–22:30" },
    { days: "Sexta a Domingo", lunch: "12:30–15:00", dinner: "19:00–22:30" },
    { days: "Segunda", status: "Fechado" }
  ]
};

export const NAVIGATION = [
  { name: "Pratos", href: "#pratos" },
  { name: "Conceito", href: "#conceito" },
  { name: "Menu", href: "#menu" },
  { name: "Localização", href: "#localizacao" }
];

export const SIGNATURE_DISHES = [
  {
    id: 1,
    title: "Caril de Camarão",
    description: "Camarões suculentos em caril aromático, leite de coco e especiarias orientais.",
    image: "caril_camarao_small.webp"
  },
  {
    id: 2,
    title: "Beef Imperial",
    description: "Corte nobre de novilho grelhado, acompanhado de vegetais sazonais e molho artesanal.",
    image: "beef_imperial_small.webp"
  },
  {
    id: 3,
    title: "Yakitori de Novilho",
    description: "Espetadas de novilho caramelizadas em molho yakitori, sésamo e cebolinho.",
    image: "yakitori_novilho_small.webp"
  },
  {
    id: 4,
    title: "Donburi de Legumes",
    description: "Arroz gohan com legumes frescos salteados, tofu sedoso e molho soja.",
    image: "donburi_legumes_small.webp"
  }
];
