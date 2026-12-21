// ============================================================
//  CONFIGURAÇÃO DO SITE  —  edite aqui, sem mexer no resto
// ============================================================

window.SITE = {
  whatsapp: "5593991731985",

  // Tempo (em segundos) que cada marca fica visível no topo
  carouselSeconds: 5,

  // Cupom fixo de primeira compra (sem contador)
  firstCoupon: { code: "BOASVINDAS", label: "Cupom de boas-vindas" },

  // Cupons/promoções extras. Para mostrar um contador, preencha "endsAt"
  // com a data/hora final (horário de Brasília). Sem "endsAt" = sem contador.
  // Para esconder um cupom, apague-o da lista ou use  active: false
  coupons: [
    // {
    //   active: true,
    //   code: "PROMO10",
    //   title: "10% OFF no Harô Sushi",
    //   description: "Válido só neste fim de semana!",
    //   endsAt: "2026-12-27T23:59:00-03:00"
    // }
  ],

  // As 7 marcas. "description" = texto do cartão (deixe "" para não mostrar).
  // "image" = foto de um prato (se vazio, usa a logomarca) para o topo do site.
  brands: [
    { name: "Harô Sushi", color: "#E11D2E", url: "https://harosushi.com.br/pa-haro-sushi-altamira",
      logo: "https://userfiles.sdwc.me/878ee9870ac48bbac786a.webp", image: "", description: "" },
    { name: "Red Wok", color: "#C2410C", url: "https://redwok.com.br/pa-haro-sushi-altamira",
      logo: "https://userfiles.sdwc.me/c786ab0dc48d7fd583d29.webp", image: "", description: "" },
    { name: "The Roll Sushi Delivery", color: "#7C3AED", url: "https://theroll.com.br/pa-haro-sushi-altamira",
      logo: "https://userfiles.sdwc.me/19332e0d61ca3fcd4a541.webp", image: "", description: "" },
    { name: "Tio Parma", color: "#16A34A", url: "https://tioparma.com.br/pa-haro-sushi-altamira",
      logo: "https://userfiles.sdwc.me/332e0d61ca3fcd4a541a7.webp", image: "", description: "" },
    { name: "Hapoke Hawaiian Food", color: "#0891B2", url: "https://hapoke.com.br/pa-haro-sushi-altamira",
      logo: "https://userfiles.sdwc.me/78ee9870ac48bbac786ab.webp", image: "", description: "" },
    { name: "Eat Po", color: "#D97706", url: "https://eatpo.com.br/pa-haro-sushi-altamira",
      logo: "https://userfiles.sdwc.me/fcd4a541a71006e6acb2d.webp", image: "", description: "" },
    { name: "Mango Salad", color: "#EA580C", url: "https://mangosalad.com.br/pa-haro-sushi-altamira",
      logo: "https://userfiles.sdwc.me/d61ca3fcd4a541a71006e.webp", image: "", description: "" }
  ]
};
