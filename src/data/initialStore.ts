import { CategoryKey, Order, Product } from '../types/store';

export const HERO_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrAGSRWkw_DAgPnQ6_Yt8Nq31ZRqrAZEEgGscbUMiomTJTTWYcO6PgmFrkjmfrBR6eOb58WF5gu_PgGMFGysFnPnwxMGjPe_KP32xu-YaVGZ3cN2v1ILF04VhUcoom954Hk_qoWeRg1b7vYP5xlKyltm0D87RyR7JAmr4pi-gtfZ81mA_hhUAHrMCu71ZSpie2NVCEYDLIOx-riSl4f9AYaX_RS8RG602Rgc8Thj6DYivL8HQ4pg';

export const ABOUT_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrCf3SdEVNrNIgrVy1tbEjCXujLSiPLuGoMUtuwRWnUoVw0EeN_IaQw2S5WAR3wIVUcZf8-Q4b4LHy9Y_rz7M_ep0ZF_P6tWoLK1LWEY5ydp4gP766njBuoNZgO9Qgx8ypg09LOLBjvn0Dpnqq6OvdARk5pDjeVndiKt7lGoN9KmoD3lQNymkguaLf2ia-G8mjALy8qPKsDcPIadMq2c5WNfgeGYYJBlsabdMChkBVLYhxbgz2Z6cigXf3cB';

export const PDP_WORN_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrCnhf5k8u62TwvDJBppXgAS_vxCOlr2iSlUS1B_B71IwoN9fWt9H9kRKVVGLfMR_JtUr5qv9K-n9VTvthhuUaXQQWl9Ndl1Ejk8mdal3srdfnCLOf0TzaBZtiH4Oc-F4qR8usDWTZiKpoOIkdl-TsRE-dRkFnP4msU_zoftQzVY6irKEUk0rGRXNjOYjgRZe4BzpZLYirGP8pHSNYxp6UhS20W0HnZEHpCjtBue24DWdlSvRflugps_Nkk';

export const PDP_BOX_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrDC58eTpouuMq6UiKY_8jj9obvvqMhy71CXHRgvcgNko3Z2nQ4hfyRnf3qpGsIJkOVBM5dwokGZ1hYcemndxoRTX7Yzr4FGI6e2QcC-EZTewjCkuPbVxDm0r3Vyun_FdCvzYak61YJ5iFxh5AH4cqAyR7gNpi2x7eSF95-rbCy5dUS5vajLxnByYdXd1k8-lwmIAgAYQ8ne699kLnMNia9BEsUMf0QIzqU9J5y4MnqAzJxhZ03dQrQmHg';

export const CATEGORY_CARDS: {
  key: CategoryKey;
  label: string;
  countLabel: string;
  image: string;
  alt: string;
}[] = [
  {
    key: 'earrings',
    label: 'Earrings',
    countLabel: '18 Pieces',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrD6QZbRWfaLxBmSN9YzhEnxTAOW0Z70l9spzPj6f5kl4jc9zzs3TCzekFFn0RmgcEn_Uup5U5J6olti8UJ02iHW_PT0WDZ8CbM-3shoI8bAmE492PD9DxQSkAqV-VS80moN_cFPMdb19LJC1uFjkQ7UMSpMTZkWMkQmIaXoyw0Le4m-zrdAbhAvza2azrV-EobPhx13PyfsQpHm2bsr_fnunMT4EQdACpHPauM8YF3GZmG4_LQwXg',
    alt: '18k gold bow and pearl drop earrings',
  },
  {
    key: 'necklaces',
    label: 'Necklaces',
    countLabel: '14 Pieces',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCTwDmRRQgYEkdj0GvznBLsYNWs182dW9pnYbwvgw-bZLtnJ4tVMQ-M4GpYtZlqjX-FKBT6hPrR5bFF5VsHnLokmCXUjrGnMdF3h2BVYsAQ-VbxirWZACamIuYa1GqBwxlk-WTt3qUc4xmzdDj_qRU_P4Gdwl8Gt9pRf3Hn3YDlrZiZyQl_B2edK-VXH_zTL97bAE6Jw_TRRre05sDWZ7_QIYvsXUTkgK6YEjiX5b7cXdzWiu3C9n4',
    alt: 'Delicate gold bow and pearl pendant necklace',
  },
  {
    key: 'rings',
    label: 'Rings',
    countLabel: '12 Pieces',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDEh7ELLRb-SXvdCx7ikHGnXVlHrhUFpK7VHpFL7l9NlN_GI7X-U5bO7aIoSoJB9lQBSc3enBNX221mVR6wJ2AE49W9PIb2A2ea-7n3q6-JLKuQWLFTr5vg1DsVoissuAT9ATy9Te_DFpf93reNDuLUB-_AIk7C5XdmOscCjZBWERD7rjj_afhZW7TG-h9EPnuaoLZzYDFk9zcmUJJkNVgHEUAUbuRUGEO4ELTFJJodC820jQ',
    alt: 'Dainty gold and deep garnet gemstone rings',
  },
  {
    key: 'bracelets',
    label: 'Bracelets',
    countLabel: '10 Pieces',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDczu8pqeNLiNndPnHuUOBctPz3aRrwNVGKG9E3ONewb5s_wkorSgiMXOrdAI9HEEJ0BHLY5rGgDsLgyu65rOLxrur9LUnrGT2macbO44ouCEUsJAuoPzVYnuJ4wFJNoWJ6GYW04EW-p3tV4_9fItCWE8KAo6cATqCxiQ3pq5i2ZEk5HtexHRZsvBocEi2t3G80-aeOuoZQARol6FvzmpgiEbZSaD598DCqqlB8lAOAND3qYENUick',
    alt: 'Fine gold charm bracelet with miniature bow and pearls',
  },
];

export const INSTAGRAM_POSTS: { image: string; alt: string; category: CategoryKey }[] = [
  {
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrA0VNbfYcyu3yfR8VpxMz2lMhXceDjKzP1HC6FS0Nt60jrOxhTnCohD2aO3IPXWOq_MCqTlzr7jbMKhZVfpXOSykbjDrEtDF2GD7KJDj7UnffvKOXkfvA5mVbjq1PGtVxWcxbt6UK3trMpl00Qb85XRy0pauBnBddOo8C5ML-AY5EsIDzjWK3raluLbjL1HMAsabsGFzonrEZ74wScSEEVhefLeVROkvoZz1d8X4CjMxL8O2A',
    alt: 'Gold stacking rings with morning espresso',
    category: 'rings',
  },
  {
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrA11XRRgBgzFviucZ3PmB3iTgQySCGVpjX1n9k_zLY9oX81AtJ94DQF_fOWEiP4CWXPN44y5st7_Psslia6zZqmldSRJ31DQAjuOTu92TVuLj_rRs7bR_GpOCjJ8KNblO_TrioLcn5O2gAwmMXLGznguDwRB1RPs4pgEKQijl1T7F9D_5g7iR2ADGuNPLReXe5WfN8zNI-JkpLMKwAMf98m2jj0rL0Uv2qJuMsdTsRBI_AWAA',
    alt: 'Wine burgundy velvet jewelry box with pearl bow earrings',
    category: 'earrings',
  },
  {
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAvrZ1i1B3POY3Pa9pwqw5Bcc-ha1jufUxjWuSLvZiPorQSCTWCqkLG8i5INwqE1sSt0OdkccsbE2nK-JlDDnjYHtH8mcStCdBXl94NqIzmyu11L5KUgkBxbLMSx-MsUtNbseEu66ryaixaH8BeXL2nl7-o-nGu99JAk4zZBdJgPt_QCLOAg495TFnk5uH9sKzoh2ESVjYkjd0IwF0twcP2J2GoIhVV1vsdNrTo3DQ3bYcyLA',
    alt: 'Sunlit gold necklaces and cream silk ribbons',
    category: 'necklaces',
  },
  {
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBDOFeEb5cYiAjNIzuXETq6YgMGeXbQanE-ITP9Be10WDrLffwJBimkSDPr2U2iL2jIeAsGNJjBnFb52n9FJhw78ktaiQrN9yUKQPJ0zKx0nVGh6LcFXwQDSUdfGMyprROIXTdZ3MyO8akWoUo_LgdEGuggGFrM0U_BVb2Q8zeeYaWBnH21v7DW_VI2mlNl4CiiWMRnR2bHsyy_vAvPxR3vX5FuYSw_3yrG2QAWI-MCj-YI',
    alt: 'Delicate 18k gold bow pendant necklace worn in golden hour light',
    category: 'necklaces',
  },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'etoile-bow-drops',
    sku: 'FMQ-014',
    title: 'Étoile Pearl Bow Drops',
    category: 'earrings',
    price: 12500,
    material: '18k Vermeil · Freshwater Pearl',
    description:
      'Hand-sculpted miniature silk bow studs suspending luminous baroque freshwater pearls. Featherlight for all-day wear and finished with hypoallergenic sterling silver posts plated in thick 18k gold vermeil.',
    badge: 'Bestseller',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCTZROe7-Q17IIKKcCuxZAG6rZfaMJM9JCG2eqIho30jaN2-wMkcactZ-Miir11paf9mZBOOPLZ0CMXQuAyT316e0KXxHqilafGfqdQLm8Un_g9kNm9SRRVdCPdVs7AtrI7GyexgKiqc5ZvHZhdWJSQxvrFBlZY6Z5A0lOnfmOjA4b0rG0_HzzjCjNzWBcTWq0RmbR7uakYeuaxH9PUqdlM5pMxqNSzSWXXIMNk7OOryeNH0mt_5eRikYJToMBKUw',
    gallery: [
      'https://lh3.googleusercontent.com/aida/ALJJyrCTZROe7-Q17IIKKcCuxZAG6rZfaMJM9JCG2eqIho30jaN2-wMkcactZ-Miir11paf9mZBOOPLZ0CMXQuAyT316e0KXxHqilafGfqdQLm8Un_g9kNm9SRRVdCPdVs7AtrI7GyexgKiqc5ZvHZhdWJSQxvrFBlZY6Z5A0lOnfmOjA4b0rG0_HzzjCjNzWBcTWq0RmbR7uakYeuaxH9PUqdlM5pMxqNSzSWXXIMNk7OOryeNH0mt_5eRikYJToMBKUw',
      PDP_WORN_IMAGE,
      PDP_BOX_IMAGE,
    ],
    dimensions: [
      '2.5-micron 18k recycled gold over 925 sterling silver',
      'Natural 8mm freshwater pearl drops (each pair unique)',
      'Total drop length: 22mm · Weight: 1.8g per earring',
    ],
    stock: 4,
    featured: true,
  },
  {
    id: 'velvet-ribbon-locket',
    sku: 'FMQ-021',
    title: 'Velvet Ribbon Locket',
    category: 'necklaces',
    price: 15800,
    material: '18k Vermeil · Wine Silk Cord',
    description:
      'A keepsake heart locket paired with an interchangeable deep wine silk ribbon and 18k gold vermeil box chain. Designed to hold a tiny portrait or handwritten note close to your heart.',
    badge: 'New Arrival',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrB3dbRjNMDcEJCqf9ab4cJkSGwi85LQz9TXFf95HTs54eDib1CQwBVUQUzoXmFNpzhVyptcmfYhNvQUQM9kvtHIkKRFrAs64_MNr0XvMP394AZwuc_-oUNTrx2ml3hpmyUAHn9Vt21VDdShhN4t3XibAj26ksf-FgNN7xpKEwEqUqmvb9bG9BI_eU-RDhdYDqCBC91KjW6b_Z7sOKKARPuOP_hAsKhJFEGkP6iqsXWOJ8GQyIjQd5ceXzIkEQ',
    gallery: [
      'https://lh3.googleusercontent.com/aida/ALJJyrB3dbRjNMDcEJCqf9ab4cJkSGwi85LQz9TXFf95HTs54eDib1CQwBVUQUzoXmFNpzhVyptcmfYhNvQUQM9kvtHIkKRFrAs64_MNr0XvMP394AZwuc_-oUNTrx2ml3hpmyUAHn9Vt21VDdShhN4t3XibAj26ksf-FgNN7xpKEwEqUqmvb9bG9BI_eU-RDhdYDqCBC91KjW6b_Z7sOKKARPuOP_hAsKhJFEGkP6iqsXWOJ8GQyIjQd5ceXzIkEQ',
      CATEGORY_CARDS[1].image,
      PDP_BOX_IMAGE,
    ],
    dimensions: [
      '2.5-micron 18k recycled gold over 925 sterling silver',
      'Interchangeable Italian mulberry silk burgundy ribbon (45cm)',
      'Locket height: 18mm · Hinged interior compartment',
    ],
    stock: 14,
    featured: true,
  },
  {
    id: 'rose-garnet-ring',
    sku: 'FMQ-032',
    title: 'Rosé Garnet Signet Ring',
    category: 'rings',
    price: 17900,
    material: '18k Vermeil · Natural Wine Garnet',
    description:
      'Low-profile oval signet bezel-set with a faceted deep burgundy Mozambique garnet. Crafted for daily stacking with softly chamfered edges and a warm satin inner band.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrC-dK5oiUwKFNhyCwewtlXq06tvUqhtUt5yWPf_VFxHbymhI0Tfv8XiwnjWa8mKbime_ZqnuQEtbsL0MwXtD4m-ICWRVXh2rNywvwS2wXxk5qpcsdImmLUaBxOCNSpyZ8XH0RlLCmxIU0_15slTCpVRoFUDNUpVK9k3ZY1WwFVklNZStIwkPTdY23V9sRQB97m-lubwrI-8oq7TvJkylOC9VKjy5JBWCB6sXtK1VqOLKSKm1KNExca8UrDP',
    gallery: [
      'https://lh3.googleusercontent.com/aida/ALJJyrC-dK5oiUwKFNhyCwewtlXq06tvUqhtUt5yWPf_VFxHbymhI0Tfv8XiwnjWa8mKbime_ZqnuQEtbsL0MwXtD4m-ICWRVXh2rNywvwS2wXxk5qpcsdImmLUaBxOCNSpyZ8XH0RlLCmxIU0_15slTCpVRoFUDNUpVK9k3ZY1WwFVklNZStIwkPTdY23V9sRQB97m-lubwrI-8oq7TvJkylOC9VKjy5JBWCB6sXtK1VqOLKSKm1KNExca8UrDP',
      CATEGORY_CARDS[2].image,
      PDP_BOX_IMAGE,
    ],
    dimensions: [
      '2.5-micron 18k recycled gold over 925 sterling silver',
      'Natural 7×5mm oval rose-cut wine garnet (1.2ct)',
      'Band width: 2.2mm tapered comfort-fit silhouette',
    ],
    stock: 3,
    featured: true,
  },
  {
    id: 'amorette-bracelet',
    sku: 'FMQ-045',
    title: 'Amorette Pearl Bracelet',
    category: 'bracelets',
    price: 11200,
    material: '18k Vermeil · Seed Pearl Clasp',
    description:
      'Fine satellite chain dotted with natural seed pearls and finished with our signature dainty ribbon bow clasp. Adjusts effortlessly from 15.5cm to 18.5cm for solo wear or wrist stacking.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrC4hZrGSOg7DQK5T5jjD18zCt8QltJ5xsv-1B35gKliO6vshVF9sLF48uL61wwdBecCIkKSA9bm-NW6c90-T_mfnoqgA0cvTtvYPWAJVImBc9-gUkaQdhqqj5oKckRcPP8yy04xWoDnQ-YZ-33vmoNbNeOa9FPcG1LLrxe2WNW6zJSyycon_nHEuZvtiT8HK9ilv6sN2m7YNE2zZFVj7OlTQKTocVOpkiqsvaNAljFRfYRat7iq53vTRIiDgdIRC08',
    gallery: [
      'https://lh3.googleusercontent.com/aida/ALJJyrC4hZrGSOg7DQK5T5jjD18zCt8QltJ5xsv-1B35gKliO6vshVF9sLF48uL61wwdBecCIkKSA9bm-NW6c90-T_mfnoqgA0cvTtvYPWAJVImBc9-gUkaQdhqqj5oKckRcPP8yy04xWoDnQ-YZ-33vmoNbNeOa9FPcG1LLrxe2WNW6zJSyycon_nHEuZvtiT8HK9ilv6sN2m7YNE2zZFVj7OlTQKTocVOpkiqsvaNAljFRfYRat7iq53vTRIiDgdIRC08',
      CATEGORY_CARDS[3].image,
      PDP_BOX_IMAGE,
    ],
    dimensions: [
      '2.5-micron 18k recycled gold over 925 sterling silver',
      'Hand-knotted 3.5mm luminous freshwater seed pearls',
      'Length: 16cm + 2.5cm extender · Custom bow clasp',
    ],
    stock: 11,
    featured: true,
  },
  {
    id: 'cherie-ribbon-hoops',
    sku: 'FMQ-052',
    title: 'Chérie Ribbon Hoops',
    category: 'earrings',
    price: 13900,
    material: '18k Vermeil · Baroque Pearl',
    description:
      'Sculpted gold ribbon huggies cradling detachable baroque pearl drops. Wear the delicate bow hoops alone by day or slip on the pearls for candlelit evenings.',
    image: CATEGORY_CARDS[0].image,
    gallery: [CATEGORY_CARDS[0].image, PDP_WORN_IMAGE, PDP_BOX_IMAGE],
    dimensions: [
      '18k gold vermeil over solid recycled 925 silver',
      'Hoop diameter: 14mm · Detachable 9mm baroque pearl charm',
      'Secure click-hinge closure · Weight: 2.1g per earring',
    ],
    stock: 9,
  },
  {
    id: 'coquette-bow-pendant',
    sku: 'FMQ-063',
    title: 'Coquette Bow Pendant',
    category: 'necklaces',
    price: 16500,
    material: '18k Vermeil · 18-Inch Box Chain',
    description:
      'A hand-tied ribbon bow sculpted in solid sterling silver and bathed in 18k gold, anchored by a single blush freshwater pearl drop on a glimmering diamond-cut box chain.',
    image: CATEGORY_CARDS[1].image,
    gallery: [CATEGORY_CARDS[1].image, INSTAGRAM_POSTS[3].image, PDP_BOX_IMAGE],
    dimensions: [
      '2.5-micron 18k gold vermeil over 925 sterling silver',
      'Chain length: 45cm (18 inches) with 40cm jump ring',
      'Bow charm width: 15mm · Natural 6mm drop pearl',
    ],
    stock: 7,
  },
  {
    id: 'margot-stacking-trio',
    sku: 'FMQ-074',
    title: 'Margot Stacking Trio',
    category: 'rings',
    price: 13200,
    material: '18k Vermeil · Set of Three',
    description:
      'Three romantic stacking bands designed to interlock seamlessly: one beaded pearl-inspired band, one twisted silk-cord band, and one dainty wine garnet solitaire.',
    image: CATEGORY_CARDS[2].image,
    gallery: [CATEGORY_CARDS[2].image, INSTAGRAM_POSTS[0].image, PDP_BOX_IMAGE],
    dimensions: [
      'Set of 3 interlocking 18k gold vermeil bands',
      'Ethically sourced 3mm cabochon wine garnet centerpiece',
      'Combined stack width: 5.5mm · Nickel-free & hypoallergenic',
    ],
    stock: 12,
  },
  {
    id: 'bordeaux-charm-chain',
    sku: 'FMQ-081',
    title: 'Bordeaux Charm Chain',
    category: 'bracelets',
    price: 11900,
    material: '18k Vermeil · Ribbon Bow',
    description:
      'Fluid French paperclip links accented with a miniature hand-enamelled wine ribbon charm and luminous pearl tag. Effortless elegance for everyday layering.',
    image: CATEGORY_CARDS[3].image,
    gallery: [CATEGORY_CARDS[3].image, ABOUT_IMAGE, PDP_BOX_IMAGE],
    dimensions: [
      '2.5-micron 18k gold vermeil over 925 sterling silver',
      'Hand-applied burgundy vitreous enamel ribbon detail',
      'Length: 17.5cm · Lobster clasp with pearl charm tag',
    ],
    stock: 6,
  },
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: '#FMQ-1048',
    customer: 'Camille Laurent',
    email: 'camille.laurent@ateliermail.com',
    city: 'Mumbai',
    piecesSummary: 'Étoile Pearl Bow Drops, Velvet Ribbon Locket',
    giftNote: 'For your birthday — wrapped in velvet & gold.',
    status: 'Packing',
    total: 28300,
    createdAt: '2026-12-10T08:15:00Z',
  },
  {
    id: '#FMQ-1047',
    customer: 'Sofia Vance',
    email: 'sofia.vance@studio.co',
    city: 'New Delhi',
    piecesSummary: 'Rosé Garnet Signet Ring',
    status: 'Fulfilled',
    total: 17900,
    createdAt: '2026-12-09T14:40:00Z',
  },
  {
    id: '#FMQ-1046',
    customer: 'Elena Rostova',
    email: 'elena.r@maison.fr',
    city: 'Bengaluru',
    piecesSummary: 'Amorette Pearl Bracelet',
    status: 'Packing',
    total: 11200,
    createdAt: '2026-12-09T11:20:00Z',
  },
  {
    id: '#FMQ-1045',
    customer: 'Margaux Chen',
    email: 'margaux@lumiere.io',
    city: 'Hyderabad',
    piecesSummary: 'Étoile Pearl Bow Drops (×2)',
    status: 'Fulfilled',
    total: 25000,
    createdAt: '2026-12-08T16:05:00Z',
  },
];

export function formatINR(amount: number): string {
  return '₹' + amount.toLocaleString('en-IN');
}
