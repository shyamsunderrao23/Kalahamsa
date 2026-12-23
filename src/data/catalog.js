import saareegamaImg from '../assets/collections/saareegama.jpg'
import kundanapuBommaImg from '../assets/collections/kundanapu-bomma.jpg'
import gibsonGirlImg from '../assets/collections/gibson-girl.jpg'
import youImg from '../assets/collections/you.jpg'
import modernWomenImg from '../assets/collections/21st-century-women.jpg'

export const ANNOUNCEMENTS = [
  'FREE SHIPPING ACROSS INDIA',
  'CUSTOM FITTING AVAILABLE',
  'FESTIVE OFFER: FLAT 15% OFF ON BRIDAL LEHENGAS — CODE: KALAHAMSA15',
  'FRESH ARRIVALS: HANDWOVEN KANCHIPURAM SILKS NOW LIVE',
  'EXTRA ₹1,000 OFF ON ORDERS ABOVE ₹14,999 — CODE: SILK1000',
]

export const EXPLORE_COLLECTIONS = [
  {
    id: 'saareegama',
    name: 'Saareegama',
    description:
      'Melodic Kanchipuram weaves in pure mulberry silk and antique gold zari.',
    image: saareegamaImg,
  },
  {
    id: 'kundanapu-bomma',
    name: 'Kundanapu bomma',
    description:
      'Regal bridal lehengas and zardozi couture crafted for grand celebrations.',
    image: kundanapuBommaImg,
  },
  {
    id: 'gibson-girl',
    name: 'Gibson girl',
    description:
      'Vintage-inspired organza sarees paired with classic puff-sleeve blouses.',
    image: gibsonGirlImg,
  },
  {
    id: 'you',
    name: 'You',
    description:
      'Bespoke custom-fitted anarkalis and silhouettes tailored to your form.',
    image: youImg,
  },
  {
    id: '21st-century-women',
    name: '21st Century Women',
    description:
      'Contemporary draped couture gowns for the effortless modern muse.',
    image: modernWomenImg,
  },
]

export const ALL_PRODUCTS = [
  {
    id: 'bs-1',
    name: 'Kanchipuram Zari Silk Saree',
    collectionId: 'saareegama',
    collection: 'Saareegama',
    category: 'best-sellers',
    originalPrice: 21500,
    price: 18500,
    rating: 4.9,
    reviewCount: 48,
    fabric: 'Pure Mulberry Kanchipuram Silk with Antique Gold Temple Zari',
    description:
      'Handwoven over 18 days by master weavers in Kanchipuram, this signature magenta saree features luminous korvai borders and delicate gold buttis across the drape.',
    sizes: ['Free Size', 'With Custom Blouse'],
    image: saareegamaImg,
  },
  {
    id: 'bs-2',
    name: 'Madhurima Bridal Lehenga',
    collectionId: 'kundanapu-bomma',
    collection: 'Kundanapu bomma',
    category: 'best-sellers',
    originalPrice: 48000,
    price: 42000,
    rating: 5.0,
    reviewCount: 36,
    fabric: 'Deep Berry Micro-Velvet & Hand-Embroidered Zardozi',
    description:
      'A regal bridal lehenga richly embellished with antique dabka, kundan stones, and resham floral motifs, paired with a sheer embroidered net dupatta.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom Fit'],
    image: kundanapuBommaImg,
  },
  {
    id: 'bs-3',
    name: 'Blush Organza Heritage Saree',
    collectionId: 'gibson-girl',
    collection: 'Gibson girl',
    category: 'best-sellers',
    originalPrice: 17500,
    price: 14800,
    rating: 4.8,
    reviewCount: 29,
    fabric: 'Pure Silk Organza with Scalloped Pearl Edging',
    description:
      'Featherlight porcelain blush organza finished with hand-sewn freshwater pearl edging and paired with our signature ivory puff-sleeve silk blouse.',
    sizes: ['XS', 'S', 'M', 'L', 'Custom Fit'],
    image: gibsonGirlImg,
  },
  {
    id: 'na-1',
    name: 'Draped Magenta Couture Gown',
    collectionId: '21st-century-women',
    collection: '21st Century Women',
    category: 'new-arrivals',
    originalPrice: 26000,
    price: 22500,
    rating: 4.9,
    reviewCount: 19,
    fabric: 'Sculpted Silk Crepe with Woven Zari Pallu',
    description:
      'An effortless pre-draped saree gown featuring a structured bustier bodice and flowing magenta silk pallu—designed for cocktail evenings and receptions.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom Fit'],
    image: modernWomenImg,
  },
  {
    id: 'na-2',
    name: 'Ivory Pearl Puff-Sleeve Saree',
    collectionId: 'gibson-girl',
    collection: 'Gibson girl',
    category: 'new-arrivals',
    originalPrice: 18200,
    price: 15400,
    rating: 4.8,
    reviewCount: 14,
    fabric: 'Chanderi Silk Organza with Hand-Woven Motifs',
    description:
      'Inspired by early 20th-century romantic tailoring, this ivory and blush drape balances airy translucence with structured vintage sleeves.',
    sizes: ['XS', 'S', 'M', 'L', 'Custom Fit'],
    image: gibsonGirlImg,
  },
  {
    id: 'na-3',
    name: 'Plum Embroidered Anarkali',
    collectionId: 'you',
    collection: 'You',
    category: 'new-arrivals',
    originalPrice: 19500,
    price: 16200,
    rating: 4.9,
    reviewCount: 22,
    fabric: 'Pure Tussar & Mulberry Silk with Resham Yoke',
    description:
      'Floor-grazing deep plum kalidar anarkali tailored for flattering movement, complete with hand-embroidered neckline and tonal organza dupatta.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom Fit'],
    image: youImg,
  },
  {
    id: 'col-7',
    name: 'Raga Temple Border Silk Saree',
    collectionId: 'saareegama',
    collection: 'Saareegama',
    category: 'best-sellers',
    originalPrice: 23000,
    price: 19900,
    rating: 4.9,
    reviewCount: 31,
    fabric: 'Pure Kanchipuram Silk with Pure Zari',
    description:
      'Classic deep magenta body woven with rhythmic temple borders and a rich pallu that catches evening light.',
    sizes: ['Free Size', 'With Custom Blouse'],
    image: saareegamaImg,
  },
  {
    id: 'col-8',
    name: 'Maharani Berry Zardozi Lehenga',
    collectionId: 'kundanapu-bomma',
    collection: 'Kundanapu bomma',
    category: 'new-arrivals',
    originalPrice: 44500,
    price: 38900,
    rating: 5.0,
    reviewCount: 18,
    fabric: 'Raw Silk & Velvet with Zardozi Borders',
    description:
      'Crafted for pheras and receptions with intricate heritage motifs and a double-dupatta bridal styling option.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom Fit'],
    image: kundanapuBommaImg,
  },
  {
    id: 'col-9',
    name: 'Bespoke Berry Kurta Ensemble',
    collectionId: 'you',
    collection: 'You',
    category: 'best-sellers',
    originalPrice: 14500,
    price: 12400,
    rating: 4.8,
    reviewCount: 25,
    fabric: 'Pure Chanderi Silk with Zari Trim',
    description:
      'Tailored straight-cut silhouette designed for intimate festivities with custom sleeve and neckline options.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom Fit'],
    image: youImg,
  },
  {
    id: 'col-10',
    name: 'Sculpted Magenta Reception Drape',
    collectionId: '21st-century-women',
    collection: '21st Century Women',
    category: 'new-arrivals',
    originalPrice: 24800,
    price: 21200,
    rating: 4.9,
    reviewCount: 16,
    fabric: 'Silk Satin Crepe with Handwoven Pallu',
    description:
      'A sleek contemporary silhouette combining a sleeveless draped shoulder with a fluid floor-length skirt.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom Fit'],
    image: modernWomenImg,
  },
]

export const MEGA_MENUS = {
  SHOP: {
    columns: [
      {
        heading: 'KALAHAMSA',
        links: [
          { label: 'Shop All', filter: 'all' },
          { label: 'Best Sellers', filter: 'best-sellers' },
          { label: 'New Arrivals', filter: 'new-arrivals' },
        ],
      },
      {
        heading: 'SHOP BY SILHOUETTE',
        links: [
          { label: 'Sarees', filter: 'saareegama' },
          { label: 'Lehengas', filter: 'kundanapu-bomma' },
          { label: 'Anarkalis', filter: 'you' },
          { label: 'Couture Gowns', filter: '21st-century-women' },
        ],
      },
      {
        heading: 'SHOP BY FABRIC',
        links: [
          { label: 'Kanchipuram Silk', filter: 'saareegama', swatch: '#C20E67' },
          { label: 'Velvet Zardozi', filter: 'kundanapu-bomma', swatch: '#850844' },
          { label: 'Porcelain Organza', filter: 'gibson-girl', swatch: '#F0DCE3' },
          { label: 'Mulberry Silk', filter: 'you', swatch: '#762344' },
          { label: 'Draped Crepe Silk', filter: '21st-century-women', swatch: '#B97D7B' },
        ],
      },
    ],
    featured: [
      {
        tag: 'JOURNAL',
        title: 'Timeless handloom trends',
        image: saareegamaImg,
        filter: 'saareegama',
      },
      {
        tag: 'BRIDAL EDIT',
        title: 'Heirloom zardozi weaves',
        image: kundanapuBommaImg,
        filter: 'kundanapu-bomma',
      },
    ],
  },
  COLLECTIONS: {
    columns: [
      {
        heading: 'CURATED EDITS',
        links: [
          { label: 'Explore All Collections', filter: 'all' },
          { label: 'Festive Couture', filter: 'best-sellers' },
        ],
      },
      {
        heading: 'SIGNATURE LINES',
        links: [
          { label: 'Saareegama', filter: 'saareegama' },
          { label: 'Kundanapu bomma', filter: 'kundanapu-bomma' },
          { label: 'Gibson girl', filter: 'gibson-girl' },
          { label: 'You', filter: 'you' },
          { label: '21st Century Women', filter: '21st-century-women' },
        ],
      },
      {
        heading: 'BY OCCASION',
        links: [
          { label: 'Bridal Trousseau', filter: 'kundanapu-bomma', swatch: '#850844' },
          { label: 'Sangeet & Mehendi', filter: 'saareegama', swatch: '#C20E67' },
          { label: 'Daytime Soirée', filter: 'gibson-girl', swatch: '#F0DCE3' },
          { label: 'Reception Couture', filter: '21st-century-women', swatch: '#1A0D14' },
        ],
      },
    ],
    featured: [
      {
        tag: 'SPOTLIGHT',
        title: 'Modern Indian muses',
        image: modernWomenImg,
        filter: '21st-century-women',
      },
      {
        tag: 'HERITAGE',
        title: 'Vintage organza grace',
        image: gibsonGirlImg,
        filter: 'gibson-girl',
      },
    ],
  },
}

export const TESTIMONIALS = [
  {
    id: 't-1',
    quote:
      '“The magenta Kanchipuram weave and custom blouse fitting exceeded every expectation. From video measurement to doorstep delivery, the studio made me feel truly cared for.”',
    name: 'Ananya Reddy',
    role: 'Bride • Hyderabad',
    image: saareegamaImg,
  },
  {
    id: 't-2',
    quote:
      '“My sangeet lehenga felt like wearing a piece of heritage art. The zardozi craftsmanship and deep berry velvet drape drew compliments all evening.”',
    name: 'Meera Krishnan',
    role: 'Bridal Couture Patron • Chennai',
    image: kundanapuBommaImg,
  },
  {
    id: 't-3',
    quote:
      '“Featherlight organza with the cleanest vintage puff-sleeve tailoring. Kalahamsa blends traditional artistry with effortless modern comfort.”',
    name: 'Divya Sharma',
    role: 'Stylist • Bengaluru',
    image: gibsonGirlImg,
  },
  {
    id: 't-4',
    quote:
      '“I ordered a bespoke plum anarkali for a family reception and the silhouette fit like a dream without a single alteration needed.”',
    name: 'Kavya Nair',
    role: 'Couture Client • Kochi',
    image: youImg,
  },
]

export const FAQS = [
  {
    q: 'Do you offer international shipping?',
    a: 'Yes, we ship worldwide via DHL Express. Free shipping is included on all orders across India, and international shipping rates are calculated at checkout.',
  },
  {
    q: 'Can I track my order?',
    a: 'Once your order is dispatched, you will receive a tracking link via email and WhatsApp so you can follow your package in real time.',
  },
  {
    q: 'What are the delivery times?',
    a: 'Ready-to-ship pieces arrive within 4–6 business days across India. Custom-fitted couture and bridal orders take 2–3 weeks for bespoke tailoring.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We accept UPI, all major credit and debit cards, net banking, and international cards via our encrypted checkout.',
  },
  {
    q: 'Can I change my shipping address after placing an order?',
    a: 'Yes, please reach out to our concierge team within 12 hours of placing your order and we will update your delivery address before dispatch.',
  },
  {
    q: 'How does custom fitting work?',
    a: 'After placing your order, our stylist connects with you to confirm your exact measurements or schedule a quick video fitting session.',
  },
  {
    q: 'How should I care for my garments?',
    a: 'We recommend dry cleaning only for pure Kanchipuram silks, organzas, and zardozi embroidery, and storing them in breathable muslin wraps.',
  },
]

export function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}
