import saareegamaImg from '../assets/collections/saareegama.jpg'
import kundanapuBommaImg from '../assets/collections/kundanapu-bomma.jpg'
import gibsonGirlImg from '../assets/collections/gibson-girl.jpg'
import youImg from '../assets/collections/you.jpg'
import modernWomenImg from '../assets/collections/21st-century-women.jpg'
import silverJewelryImg from '../assets/collections/silver-jewelry.jpg'
import stylingJewelleryImg from '../assets/collections/styling-jewellery.jpg'
import footwearImg from '../assets/collections/footwear.jpg'
import video1 from '../assets/videos/video1.mp4'
import video2 from '../assets/videos/video2.mp4'
import fashion1 from '../assets/videos/fashion-1.mp4'
import fashion2 from '../assets/videos/fashion-2.mp4'
import fashion3 from '../assets/videos/fashion-3.mp4'
import fashion4 from '../assets/videos/fashion-4.mp4'
import fashion5 from '../assets/videos/fashion-5.mp4'
import fashion6 from '../assets/videos/fashion-6.mp4'

export const ANNOUNCEMENTS = [
  'FREE SHIPPING ACROSS INDIA',
  'CUSTOM FITTING AVAILABLE',
  'FESTIVE OFFER: FLAT 15% OFF ON BRIDAL LEHENGAS — CODE: KALAHAMSA15',
  'FRESH ARRIVALS: HANDWOVEN KANCHIPURAM SILKS NOW LIVE',
  'EXTRA ₹1,000 OFF ON ORDERS ABOVE ₹14,999 — CODE: SILK1000',
]

export const EXPLORE_COLLECTIONS = [
  {
    id: 'regular-wear',
    name: 'Kalahamsa Regular Wear',
    description:
      'Effortless everyday kurtis, co-ord sets, tunics, cotton dresses, and daily drapes.',
    image: youImg,
    subcategories: [
      'Kurtis & Tunics',
      'Co-ord Sets',
      'Everyday Sarees',
      'Cotton Dresses',
      'Office Ethnic Wear',
    ],
  },
  {
    id: 'ethnics',
    name: 'Kalahamsa Ethnics',
    description:
      'Festive anarkalis, heritage sarees, and celebration-ready ensembles.',
    image: kundanapuBommaImg,
  },
  {
    id: 'pride',
    name: 'Kalahamsa Pride',
    description:
      'Statement signature couture crafted in small batches for milestone occasions.',
    image: modernWomenImg,
  },
  {
    id: 'blouses',
    name: 'Kalahamsa Blouses',
    description:
      'Tailored designer and bridal zardozi blouses stitched to your exact fit.',
    image: gibsonGirlImg,
    subcategories: ['Designer Blouses', 'Bridal Zardozi Blouses'],
  },
  {
    id: 'handlooms',
    name: 'Kalahamsa Handlooms',
    description:
      'Pure mulberry Kanchipuram silks and heirloom weaves straight from master looms.',
    image: saareegamaImg,
  },
  {
    id: 'silver-jewelry',
    name: 'Kalahamsa Silver Jewelry',
    description:
      'Handcrafted 925 oxidized sterling silver temple necklaces, jhumkas, and bangles.',
    image: silverJewelryImg,
    subcategories: ['Silver Necklaces', 'Silver Earrings & Bangles'],
  },
  {
    id: 'styling-jewellery',
    name: 'Kalahamsa Styling Jewellery',
    description:
      'Antique gold-plated kundan chokers, pearl sets, and festive statement pieces.',
    image: stylingJewelleryImg,
  },
  {
    id: 'footwear',
    name: 'Kalahamsa Footwear',
    description:
      'Hand-embroidered velvet juttis, zari mojaris, and cushioned festive flats.',
    image: footwearImg,
  },
]

export const ALL_PRODUCTS = [
  {
    id: 'bs-1',
    name: 'Kanchipuram Zari Silk Saree',
    collectionId: 'handlooms',
    collection: 'Kalahamsa Handlooms',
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
    video: fashion1,
  },
  {
    id: 'bs-2',
    name: 'Madhurima Bridal Lehenga',
    collectionId: 'ethnics',
    collection: 'Kalahamsa Ethnics',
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
    video: fashion2,
  },
  {
    id: 'bs-3',
    name: 'Ivory Puff-Sleeve Designer Blouse',
    collectionId: 'blouses',
    collection: 'Kalahamsa Blouses',
    category: 'best-sellers',
    originalPrice: 6800,
    price: 5400,
    rating: 4.8,
    reviewCount: 29,
    fabric: 'Pure Silk Organza & Raw Silk with Pearl Scallop Trim',
    description:
      'Tailored vintage-inspired ivory puff-sleeve blouse finished with hand-sewn freshwater pearl edging for sarees and lehengas.',
    sizes: ['XS', 'S', 'M', 'L', 'Custom Fit'],
    image: gibsonGirlImg,
    video: fashion3,
  },
  {
    id: 'bs-4',
    name: 'Plum Chanderi Everyday Kurti',
    collectionId: 'regular-wear',
    collection: 'Kalahamsa Regular Wear',
    category: 'best-sellers',
    originalPrice: 6500,
    price: 5200,
    rating: 4.8,
    reviewCount: 25,
    fabric: 'Breathable Chanderi Silk-Cotton with Resham Yoke',
    description:
      'Lightweight everyday straight-cut kurti with subtle zari trim—ideal for workdays and intimate gatherings.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom Fit'],
    image: youImg,
    video: fashion4,
  },
  {
    id: 'na-1',
    name: 'Draped Magenta Couture Gown',
    collectionId: 'pride',
    collection: 'Kalahamsa Pride',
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
    video: fashion5,
  },
  {
    id: 'na-2',
    name: 'Oxidized Temple Silver Haar',
    collectionId: 'silver-jewelry',
    collection: 'Kalahamsa Silver Jewelry',
    category: 'new-arrivals',
    originalPrice: 11200,
    price: 9400,
    rating: 4.9,
    reviewCount: 21,
    fabric: '925 Sterling Silver with Ghungroo Drops & Jhumkas',
    description:
      'Handcrafted South Indian temple silver necklace paired with matching jhumka earrings in an antique oxidized finish.',
    sizes: ['One Size'],
    image: silverJewelryImg,
    video: fashion6,
  },
  {
    id: 'na-3',
    name: 'Royal Kundan Pearl Choker Set',
    collectionId: 'styling-jewellery',
    collection: 'Kalahamsa Styling Jewellery',
    category: 'new-arrivals',
    originalPrice: 8900,
    price: 7200,
    rating: 4.8,
    reviewCount: 17,
    fabric: '22k Gold-Plated Brass with Kundan & Freshwater Pearls',
    description:
      'Statement kundan choker and pearl-cluster bangles designed to pair effortlessly with Kanchipuram silks and bridal lehengas.',
    sizes: ['One Size'],
    image: stylingJewelleryImg,
    video: video1,
  },
  {
    id: 'na-4',
    name: 'Magenta Velvet Zari Juttis',
    collectionId: 'footwear',
    collection: 'Kalahamsa Footwear',
    category: 'new-arrivals',
    originalPrice: 4200,
    price: 3400,
    rating: 4.9,
    reviewCount: 33,
    fabric: 'Deep Magenta Velvet, Antique Zari & Cushioned Leather',
    description:
      'Hand-embroidered bridal juttis with memory-foam cushioning and soft tan leather lining for all-day festive comfort.',
    sizes: ['36', '37', '38', '39', '40', '41'],
    image: footwearImg,
    video: video2,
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
        heading: 'REGULAR WEAR',
        links: [
          { label: 'Kurtis & Tunics', filter: 'regular-wear' },
          { label: 'Co-ord Sets', filter: 'regular-wear' },
          { label: 'Everyday Sarees', filter: 'regular-wear' },
          { label: 'Cotton Dresses', filter: 'regular-wear' },
          { label: 'Office Ethnic Wear', filter: 'regular-wear' },
        ],
      },
      {
        heading: 'BLOUSES & SILVER JEWELRY',
        links: [
          { label: 'Designer Blouses', filter: 'blouses' },
          { label: 'Bridal Zardozi Blouses', filter: 'blouses' },
          { label: 'Silver Necklaces', filter: 'silver-jewelry' },
          { label: 'Silver Earrings & Bangles', filter: 'silver-jewelry' },
        ],
      },
    ],
    featured: [
      {
        tag: 'HANDLOOMS',
        title: 'Timeless Kanchipuram weaves',
        image: saareegamaImg,
        filter: 'handlooms',
      },
      {
        tag: 'ETHNICS',
        title: 'Heirloom zardozi couture',
        image: kundanapuBommaImg,
        filter: 'ethnics',
      },
    ],
  },
  COLLECTIONS: {
    columns: [
      {
        heading: 'MAIN COLLECTIONS',
        links: [
          { label: 'Kalahamsa Regular Wear', filter: 'regular-wear' },
          { label: 'Kalahamsa Ethnics', filter: 'ethnics' },
          { label: 'Kalahamsa Pride', filter: 'pride' },
          { label: 'Kalahamsa Handlooms', filter: 'handlooms' },
          { label: 'Kalahamsa Styling Jewellery', filter: 'styling-jewellery' },
          { label: 'Kalahamsa Footwear', filter: 'footwear' },
        ],
      },
      {
        heading: 'REGULAR WEAR (5)',
        links: [
          { label: 'Kurtis & Tunics', filter: 'regular-wear' },
          { label: 'Co-ord Sets', filter: 'regular-wear' },
          { label: 'Everyday Sarees', filter: 'regular-wear' },
          { label: 'Cotton Dresses', filter: 'regular-wear' },
          { label: 'Office Ethnic Wear', filter: 'regular-wear' },
        ],
      },
      {
        heading: 'BLOUSES & SILVER JEWELRY',
        links: [
          { label: 'Designer Blouses', filter: 'blouses' },
          { label: 'Bridal Zardozi Blouses', filter: 'blouses' },
          { label: 'Silver Necklaces', filter: 'silver-jewelry' },
          { label: 'Silver Earrings & Bangles', filter: 'silver-jewelry' },
        ],
      },
    ],
    featured: [
      {
        tag: 'SILVER JEWELRY',
        title: '925 oxidized temple silver',
        image: silverJewelryImg,
        filter: 'silver-jewelry',
      },
      {
        tag: 'FOOTWEAR',
        title: 'Handcrafted velvet juttis',
        image: footwearImg,
        filter: 'footwear',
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
      '“I ordered a bespoke plum kurti and silver haar for a family reception—both arrived ready to wear and looked timeless.”',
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

export const ABOUT_STUDIO = {
  eyebrow: 'OUR ATELIER',
  title: 'Kalahamsa Studio',
  description:
    'Founded as a women-led Indian couture house, Kalahamsa Studio bridges centuries-old South Indian handloom artistry with contemporary bespoke tailoring. From pure Kanchipuram mulberry silks to hand-embroidered bridal lehengas, every silhouette is crafted in small runs with master weavers and patternmakers.',
  highlights: [
    { label: 'Flagship Studio', value: 'Jubilee Hills, Hyderabad' },
    { label: 'Studio Hours', value: 'Tue – Sun, 10:30 AM – 8:00 PM' },
    { label: 'Appointments', value: 'In-Studio & Video Fitting' },
    { label: 'Craft Promise', value: '100% Silk Mark Certified' },
  ],
  experiences: [
    {
      period: '2016 – 2018',
      role: 'Handloom Cluster Collaborations',
      detail:
        'Partnered directly with 40+ master weaving families across Kanchipuram, Gadwal, and Pochampally to preserve traditional korvai borders and pure zari motifs.',
    },
    {
      period: '2019 – 2021',
      role: 'Bespoke Bridal & Couture Tailoring',
      detail:
        'Launched our in-house zardozi and patternmaking atelier, delivering over 1,500 custom-fitted bridal trousseau ensembles and designer blouses.',
    },
    {
      period: '2022 – 2024',
      role: 'Editorial & Celebrity Styling',
      detail:
        'Styled leading South Indian film personalities, classical dancers, and red-carpet appearances across awards nights and cultural galas.',
    },
    {
      period: '2025 – Present',
      role: 'Omnichannel Couture & Video Consultations',
      detail:
        'Expanded Pan-India free shipping and worldwide DHL Express delivery with live 1-on-1 video fitting sessions for patrons globally.',
    },
  ],
  celebrityShowcase: [
    {
      id: 'celeb-1',
      name: 'Niharika V.',
      occasion: 'SIIMA Red Carpet • Kalahamsa Handlooms',
      image: saareegamaImg,
      video: fashion1,
    },
    {
      id: 'celeb-2',
      name: 'Aishwarya R.',
      occasion: 'Royal Sangeet Feature • Kalahamsa Ethnics',
      image: kundanapuBommaImg,
      video: fashion2,
    },
    {
      id: 'celeb-3',
      name: 'Shruthi K.',
      occasion: 'Magazine Cover Edit • Kalahamsa Pride',
      image: modernWomenImg,
      video: fashion5,
    },
    {
      id: 'celeb-4',
      name: 'Lakshmi M.',
      occasion: 'Heritage Film Premiere • Kalahamsa Blouses',
      image: gibsonGirlImg,
      video: fashion3,
    },
  ],
}

export function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}
