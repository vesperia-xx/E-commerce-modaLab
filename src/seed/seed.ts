import bcryptjs from 'bcryptjs';

interface SeedProduct {
  description: string;
  images: string[];
  inStock: number;
  price: number;
  sizes: ValidSizes[];
  slug: string;
  tags: string[];
  title: string;
  type: ValidTypes;
  gender: 'men' | 'women' | 'kid' | 'unisex';
}

interface SeedUser {
  email: string;
  password: string;
  name: string;
  role: 'admin' | 'user';
}

type ValidSizes = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'XXXL';
type ValidTypes = 'Tops' | 'Bottoms' | 'Outerwear' | 'Knitwear' | 'Accessories';

interface SeedData {
  users: SeedUser[];
  categories: string[];
  products: SeedProduct[];
}

const image = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&h=1600&q=80`;

export const initialData: SeedData = {
  users: [
    {
      email: 'admin@modalab.com',
      name: 'ModaLab Admin',
      password: bcryptjs.hashSync('Admin123!'),
      role: 'admin',
    },
    {
      email: 'demo@modalab.com',
      name: 'Demo Customer',
      password: bcryptjs.hashSync('Demo123!'),
      role: 'user',
    },
  ],

  categories: ['Tops', 'Bottoms', 'Outerwear', 'Knitwear', 'Accessories'],

  products: [
    // ── Tops ─────────────────────────────────────────────────────────────
    {
      title: 'Heavyweight Cotton Tee',
      slug: 'heavyweight-cotton-tee',
      description:
        'A structured everyday tee cut from 240 gsm organic cotton. Garment-dyed for a lived-in finish, with a clean ribbed collar that holds its shape.',
      images: [image('photo-1581655353564-df123a1eb820'), image('photo-1521572163474-6864f9cf17ab')],
      inStock: 24,
      price: 38,
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
      tags: ['tee', 'cotton', 'essential'],
      type: 'Tops',
      gender: 'men',
    },
    {
      title: 'Relaxed Linen Shirt',
      slug: 'relaxed-linen-shirt',
      description:
        'Washed European linen with a soft, breathable hand. A relaxed camp collar and dropped shoulder make it the easiest layer of the season.',
      images: [image('photo-1740711152088-88a009e877bb'), image('photo-1713881587420-113c1c43e28a')],
      inStock: 16,
      price: 89,
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      tags: ['shirt', 'linen', 'summer'],
      type: 'Tops',
      gender: 'men',
    },
    {
      title: 'Classic Oxford Shirt',
      slug: 'classic-oxford-shirt',
      description:
        'A refined take on the Oxford shirt in long-staple cotton. Button-down collar, mother-of-pearl buttons and a gently tapered body.',
      images: [image('photo-1598032895397-b9472444bf93'), image('photo-1711355249709-1733df63e028')],
      inStock: 18,
      price: 95,
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      tags: ['shirt', 'oxford', 'classic'],
      type: 'Tops',
      gender: 'men',
    },
    {
      title: 'Boxy Cropped Tee',
      slug: 'boxy-cropped-tee',
      description:
        'A modern cropped silhouette in dense combed cotton. Boxy through the body with a slightly extended shoulder for an effortless line.',
      images: [image('photo-1525925838462-09df2837b6f5'), image('photo-1589340848402-c5ec1ca47d7f')],
      inStock: 20,
      price: 42,
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      tags: ['tee', 'cropped', 'women'],
      type: 'Tops',
      gender: 'women',
    },
    {
      title: 'Silk-Blend Cami',
      slug: 'silk-blend-cami',
      description:
        'A fluid silk blend with a subtle sheen and adjustable straps. Cut on the bias so it moves with you, day into night.',
      images: [image('photo-1588186941286-724357304676'), image('photo-1770294758971-44fa1eae61a3')],
      inStock: 12,
      price: 78,
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      tags: ['cami', 'silk', 'evening'],
      type: 'Tops',
      gender: 'women',
    },
    {
      title: 'Oversized Graphic Tee',
      slug: 'oversized-graphic-tee',
      description:
        'An oversized unisex tee in heavyweight jersey, finished with a tonal ModaLab print at the chest. Built to be worn loose.',
      images: [image('photo-1627225924765-552d49cf47ad'), image('photo-1616006897093-5e4635c0de35')],
      inStock: 30,
      price: 45,
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
      tags: ['tee', 'oversized', 'unisex'],
      type: 'Tops',
      gender: 'unisex',
    },
    {
      title: 'Long-Sleeve Ribbed Top',
      slug: 'long-sleeve-ribbed-top',
      description:
        'A second-skin ribbed top with a high neckline and long sleeves. Soft stretch cotton that layers cleanly under tailoring.',
      images: [image('photo-1549057758-edd29ca2b6ac'), image('photo-1673925205809-601b5a22eb61')],
      inStock: 14,
      price: 54,
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      tags: ['top', 'ribbed', 'layering'],
      type: 'Tops',
      gender: 'women',
    },
    {
      title: 'Kids Everyday Tee',
      slug: 'kids-everyday-tee',
      description:
        'A soft, durable tee for everyday play, made from organic cotton with a relaxed fit and a tagless neck label.',
      images: [image('photo-1620905385976-9f191e837efd'), image('photo-1529776292731-c2246c65df5a')],
      inStock: 26,
      price: 24,
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      tags: ['kids', 'tee', 'cotton'],
      type: 'Tops',
      gender: 'kid',
    },

    // ── Bottoms ──────────────────────────────────────────────────────────
    {
      title: 'Straight-Leg Denim',
      slug: 'straight-leg-denim',
      description:
        'Rigid Japanese denim with a clean straight leg and a mid rise. A timeless five-pocket cut that breaks in beautifully.',
      images: [image('photo-1714143164072-7646ef5cb24d'), image('photo-1598554747436-c9293d6a588f')],
      inStock: 15,
      price: 110,
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      tags: ['denim', 'jeans', 'classic'],
      type: 'Bottoms',
      gender: 'men',
    },
    {
      title: 'Wide-Leg Trouser',
      slug: 'wide-leg-trouser',
      description:
        'A fluid wide-leg trouser with a high waist and pressed crease. Cut from a breathable wool blend that drapes without weight.',
      images: [image('photo-1789110853687-71692f0e86be'), image('photo-1687825515654-23620796760c')],
      inStock: 13,
      price: 98,
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      tags: ['trouser', 'wide-leg', 'tailoring'],
      type: 'Bottoms',
      gender: 'women',
    },
    {
      title: 'Tailored Wool Pant',
      slug: 'tailored-wool-pant',
      description:
        'Sharp, lightweight wool with a tapered leg and a hidden hook closure. Designed to sit cleanly with knitwear and shirting.',
      images: [image('photo-1517445312882-bc9910d016b7'), image('photo-1601762845238-ddbe21be9b32')],
      inStock: 11,
      price: 135,
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      tags: ['trouser', 'wool', 'tailored'],
      type: 'Bottoms',
      gender: 'men',
    },
    {
      title: 'Pleated Midi Skirt',
      slug: 'pleated-midi-skirt',
      description:
        'Knife pleats in a soft, matte fabric that moves with every step. An elastic back waist keeps the fit comfortable and clean.',
      images: [image('photo-1789110853398-539d78dd63bc'), image('photo-1762343041454-8f1fdd459811')],
      inStock: 17,
      price: 88,
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      tags: ['skirt', 'pleated', 'midi'],
      type: 'Bottoms',
      gender: 'women',
    },
    {
      title: 'Relaxed Chino',
      slug: 'relaxed-chino',
      description:
        'A relaxed chino in garment-dyed cotton twill. Slightly roomier through the thigh with a clean, tapered ankle.',
      images: [image('photo-1473966968600-fa801b869a1a'), image('photo-1601561446301-fecc99036f4b')],
      inStock: 19,
      price: 85,
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      tags: ['chino', 'cotton', 'everyday'],
      type: 'Bottoms',
      gender: 'men',
    },
    {
      title: 'Kids Pull-On Jogger',
      slug: 'kids-pull-on-jogger',
      description:
        'An easy pull-on jogger in brushed cotton fleece. Soft elastic waist, roomy pockets and a relaxed leg for all-day comfort.',
      images: [image('photo-1607454317233-28962e07083a'), image('photo-1616692994673-2feb09ac5770')],
      inStock: 22,
      price: 32,
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      tags: ['kids', 'jogger', 'fleece'],
      type: 'Bottoms',
      gender: 'kid',
    },

    // ── Outerwear ────────────────────────────────────────────────────────
    {
      title: 'Wool Overcoat',
      slug: 'wool-overcoat',
      description:
        'A double-faced wool overcoat with a relaxed shoulder and a long, clean line. Fully lined and finished with horn buttons.',
      images: [image('photo-1539533113208-f6df8cc8b543'), image('photo-1618333453296-9e35280fd6b1')],
      inStock: 8,
      price: 280,
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      tags: ['coat', 'wool', 'winter'],
      type: 'Outerwear',
      gender: 'women',
    },
    {
      title: 'Cropped Trench',
      slug: 'cropped-trench',
      description:
        'A cropped trench in water-resistant cotton gabardine. Storm flap, belted cuffs and a modern, boxy fit.',
      images: [image('photo-1676716105765-e19fe6a01851'), image('photo-1764298493462-071f7e39b02c')],
      inStock: 9,
      price: 240,
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      tags: ['trench', 'coat', 'outerwear'],
      type: 'Outerwear',
      gender: 'women',
    },
    {
      title: 'Quilted Liner Jacket',
      slug: 'quilted-liner-jacket',
      description:
        'A lightweight quilted liner with a matte shell and recycled fill. Warm enough on its own, slim enough to layer under a coat.',
      images: [image('photo-1769689387692-82b45df49791'), image('photo-1776774646358-e7a8a9063375')],
      inStock: 12,
      price: 190,
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      tags: ['jacket', 'quilted', 'layer'],
      type: 'Outerwear',
      gender: 'men',
    },
    {
      title: 'Canvas Chore Jacket',
      slug: 'canvas-chore-jacket',
      description:
        'A workwear-inspired chore jacket in heavy cotton canvas. Three patch pockets, a straight hem and a soft, broken-in feel.',
      images: [image('photo-1649937408746-4d2f603f91c8'), image('photo-1619603364904-c0498317e145')],
      inStock: 14,
      price: 150,
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
      tags: ['jacket', 'canvas', 'unisex'],
      type: 'Outerwear',
      gender: 'unisex',
    },
    {
      title: 'Lightweight Bomber',
      slug: 'lightweight-bomber',
      description:
        'A clean bomber in a matte technical fabric. Ribbed collar and cuffs, a concealed zip and a lightly padded body.',
      images: [image('photo-1591047139829-d91aecb6caea'), image('photo-1774413769417-29fde33e368b')],
      inStock: 10,
      price: 165,
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      tags: ['bomber', 'jacket', 'technical'],
      type: 'Outerwear',
      gender: 'men',
    },
    {
      title: 'Kids Puffer Vest',
      slug: 'kids-puffer-vest',
      description:
        'A warm, packable puffer vest with a water-repellent shell and recycled fill. Easy to layer over sweaters and hoodies.',
      images: [image('photo-1662787271649-8843cc38454a'), image('photo-1513589669142-c71a6de1ed20')],
      inStock: 16,
      price: 70,
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      tags: ['kids', 'vest', 'puffer'],
      type: 'Outerwear',
      gender: 'kid',
    },

    // ── Knitwear ─────────────────────────────────────────────────────────
    {
      title: 'Merino Crewneck',
      slug: 'merino-crewneck',
      description:
        'Fine-gauge merino wool with a smooth hand and a clean crew neck. Light enough for indoors, warm enough for cool mornings.',
      images: [image('photo-1574201635302-388dd92a4c3f'), image('photo-1604573824419-289a9a10672c')],
      inStock: 18,
      price: 120,
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      tags: ['sweater', 'merino', 'knit'],
      type: 'Knitwear',
      gender: 'men',
    },
    {
      title: 'Ribbed Wool Cardigan',
      slug: 'ribbed-wool-cardigan',
      description:
        'A chunky ribbed cardigan in a soft wool blend. Horn buttons, dropped shoulders and deep patch pockets.',
      images: [image('photo-1619057678301-28b613cc592b'), image('photo-1515549706642-19c74d1d4d78')],
      inStock: 11,
      price: 140,
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      tags: ['cardigan', 'wool', 'knit'],
      type: 'Knitwear',
      gender: 'women',
    },
    {
      title: 'Cashmere-Blend Sweater',
      slug: 'cashmere-blend-sweater',
      description:
        'A relaxed cashmere blend with a soft halo and a slightly cropped body. Ribbed cuffs and hem keep the shape clean.',
      images: [image('photo-1773747310674-b42a55d72003'), image('photo-1709786981112-7ab84ee3b55b')],
      inStock: 9,
      price: 165,
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      tags: ['sweater', 'cashmere', 'soft'],
      type: 'Knitwear',
      gender: 'women',
    },
    {
      title: 'Heavyweight Hoodie',
      slug: 'heavyweight-hoodie',
      description:
        'A 480 gsm brushed fleece hoodie with a double-layer hood and a boxy unisex fit. Garment-washed for softness from day one.',
      images: [image('photo-1564557287817-3785e38ec1f5'), image('photo-1578768079052-aa76e52ff62e')],
      inStock: 21,
      price: 95,
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
      tags: ['hoodie', 'fleece', 'unisex'],
      type: 'Knitwear',
      gender: 'unisex',
    },
    {
      title: 'Cotton Knit Polo',
      slug: 'cotton-knit-polo',
      description:
        'A knitted polo in breathable cotton with a soft open collar. A refined alternative to the classic piqué polo.',
      images: [image('photo-1625910513394-ea511bed44ca'), image('photo-1586363104862-3a5e2ab60d99')],
      inStock: 15,
      price: 85,
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      tags: ['polo', 'knit', 'cotton'],
      type: 'Knitwear',
      gender: 'men',
    },
    {
      title: 'Kids Knit Cardigan',
      slug: 'kids-knit-cardigan',
      description:
        'A soft knit cardigan for kids with a relaxed fit and easy buttons. Made to layer over tees and dresses all year.',
      images: [image('photo-1758981400298-78cd18eb6793'), image('photo-1518831959646-742c3a14ebf7')],
      inStock: 13,
      price: 48,
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      tags: ['kids', 'cardigan', 'knit'],
      type: 'Knitwear',
      gender: 'kid',
    },

    // ── Accessories ──────────────────────────────────────────────────────
    {
      title: 'Leather Tote',
      slug: 'leather-tote',
      description:
        'A structured tote in full-grain leather with a suede lining. Fits a laptop, a water bottle and the rest of your day.',
      images: [image('photo-1624687943971-e86af76d57de'), image('photo-1760624294469-550753ec203a')],
      inStock: 10,
      price: 195,
      sizes: ['S', 'M', 'L'],
      tags: ['bag', 'leather', 'tote'],
      type: 'Accessories',
      gender: 'women',
    },
    {
      title: 'Canvas Daypack',
      slug: 'canvas-daypack',
      description:
        'A clean everyday backpack in waxed canvas with leather trim. Padded laptop sleeve, magnetic top closure and two side pockets.',
      images: [image('photo-1602845860431-35374f24f48d'), image('photo-1550253594-356b2f788907')],
      inStock: 14,
      price: 110,
      sizes: ['S', 'M', 'L'],
      tags: ['backpack', 'canvas', 'unisex'],
      type: 'Accessories',
      gender: 'unisex',
    },
    {
      title: 'Minimal Runner',
      slug: 'minimal-runner',
      description:
        'A low-profile runner in soft leather with a lightweight rubber sole. Clean lines, all-day comfort, no logos.',
      images: [image('photo-1596744288358-45428ce99fc4'), image('photo-1722489291844-b7ef817e10d5')],
      inStock: 17,
      price: 130,
      sizes: ['S', 'M', 'L', 'XL'],
      tags: ['sneaker', 'leather', 'unisex'],
      type: 'Accessories',
      gender: 'unisex',
    },
    {
      title: 'Leather Belt',
      slug: 'leather-belt',
      description:
        'A minimal belt in vegetable-tanned leather with a brushed metal buckle. Cut to a clean 3 cm width.',
      images: [image('photo-1664286074176-5206ee5dc878'), image('photo-1711443982852-b3df5c563448')],
      inStock: 23,
      price: 65,
      sizes: ['S', 'M', 'L', 'XL'],
      tags: ['belt', 'leather', 'essential'],
      type: 'Accessories',
      gender: 'men',
    },
    {
      title: 'Wool Scarf',
      slug: 'wool-scarf',
      description:
        'A soft lambswool scarf with a subtle herringbone weave and hand-knotted fringe. Warm without the bulk.',
      images: [image('photo-1609803384069-19f3e5a70e75'), image('photo-1601379327700-05347ab58e57')],
      inStock: 19,
      price: 55,
      sizes: ['S', 'M', 'L'],
      tags: ['scarf', 'wool', 'winter'],
      type: 'Accessories',
      gender: 'women',
    },
    {
      title: 'Cotton Cap',
      slug: 'cotton-cap',
      description:
        'A six-panel cap in washed cotton twill with a curved brim and an adjustable strap. A quiet everyday staple.',
      images: [image('photo-1588850561407-ed78c282e89b'), image('photo-1691256676359-20e5c6d4bc92')],
      inStock: 28,
      price: 35,
      sizes: ['S', 'M', 'L'],
      tags: ['cap', 'cotton', 'unisex'],
      type: 'Accessories',
      gender: 'unisex',
    },
    {
      title: 'Acetate Sunglasses',
      slug: 'acetate-sunglasses',
      description:
        'Hand-polished acetate frames with a softly rounded silhouette and UV400 lenses. Designed to suit almost everyone.',
      images: [image('photo-1584036553516-bf83210aa16c'), image('photo-1611222777277-61319d63ca94')],
      inStock: 20,
      price: 90,
      sizes: ['S', 'M', 'L'],
      tags: ['sunglasses', 'acetate', 'unisex'],
      type: 'Accessories',
      gender: 'unisex',
    },
  ],
};
