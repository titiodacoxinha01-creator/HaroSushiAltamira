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
  // "images" = fotos dos pratos usadas no topo do site (uma por volta do carrossel,
  // em sequência). Se vazio, usa a logomarca.
  brands: [
    { name: "Harô Sushi", color: "#E11D2E", url: "https://harosushi.com.br/pa-haro-sushi-altamira",
      logo: "https://userfiles.sdwc.me/878ee9870ac48bbac786a.webp", images: ["img/haro-1.jpeg", "img/haro-2.jpeg", "img/haro-3.jpeg", "img/haro-4.png"], description: "Combinados generosos de 15 a 80 peças, temakis, hots e yakisoba. O clássico do grupo, com mais de 70 opções no cardápio." },
    { name: "Red Wok", color: "#C2410C", url: "https://redwok.com.br/pa-haro-sushi-altamira",
      logo: "https://userfiles.sdwc.me/c786ab0dc48d7fd583d29.webp", images: ["img/redwok-1.jpg", "img/redwok-2.jpg", "img/redwok-3.jpg", "img/redwok-4.jpg"], description: "Pratos orientais quentinhos no estilo wok: macarrão, arroz, carnes, frango e camarão, tudo bem temperado." },
    { name: "The Roll Sushi Delivery", color: "#7C3AED", url: "https://theroll.com.br/pa-haro-sushi-altamira",
      logo: "https://userfiles.sdwc.me/19332e0d61ca3fcd4a541.webp", images: ["img/roll-1.jpeg", "img/roll-2.jpeg", "img/roll-3.jpeg", "img/roll-4.jpeg"], description: "O reino dos rolls: monte seu combo de 48 a 96 peças com 18 sabores, além de hots, uramakis, pokes e bolinhas de salmão." },
    { name: "Tio Parma", color: "#16A34A", url: "https://tioparma.com.br/pa-haro-sushi-altamira",
      logo: "https://userfiles.sdwc.me/332e0d61ca3fcd4a541a7.webp", images: ["img/parma-1.jpg", "img/parma-2.jpg", "img/parma-3.jpg", "img/parma-4.jpg", "img/parma-5.jpg"], description: "Massas e parmegianas bem servidas, com molhos caprichados e aquele gostinho de comida de família." },
    { name: "Hapoke Hawaiian Food", color: "#0891B2", url: "https://hapoke.com.br/pa-haro-sushi-altamira",
      logo: "https://userfiles.sdwc.me/78ee9870ac48bbac786ab.webp", images: ["img/hapoke-1.jpeg", "img/hapoke-2.jpeg", "img/hapoke-3.jpeg", "img/hapoke-4.jpeg"], description: "Pokes frescos no estilo havaiano, com salmão, atum, camarão ou frango crocante. Dá até para montar o seu do jeito que quiser." },
    { name: "Eat Po", color: "#D97706", url: "https://eatpo.com.br/pa-haro-sushi-altamira",
      logo: "https://userfiles.sdwc.me/fcd4a541a71006e6acb2d.webp", images: ["img/eatpo-1.jpeg", "img/eatpo-2.jpeg", "img/eatpo-3.jpeg", "img/eatpo-4.jpeg"], description: "Pokes de assinatura com nomes havaianos, como Ainaloa e Pipeline, ou monte o seu com a base, as proteínas e os toppings que você ama." },
    { name: "Mango Salad", color: "#EA580C", url: "https://mangosalad.com.br/pa-haro-sushi-altamira",
      logo: "https://userfiles.sdwc.me/d61ca3fcd4a541a71006e.webp", images: ["img/mango-1.jpeg", "img/mango-2.jpeg", "img/mango-3.jpeg", "img/mango-4.jpeg"], description: "Saladas leves e completas com salmão, camarão ou frango, molhos como mostarda e mel e até opção vegana. Ou monte a sua." }
  ]
};
