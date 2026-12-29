export type MenuCategory = 'All' | 'Specialty Coffee' | 'Mojitos & Shakes' | 'Teas' | 'Bites & Cakes';

export interface CafeMenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'All'>;
  note: string;
  tag: string;
  image: string;
  alt: string;
}

export interface CafeSpecimen {
  title: string;
  note: string;
  image: string;
  alt: string;
  tileBg: string;
  tileInk: string;
}

export interface CafeReview {
  id: string;
  author: string;
  detail: string;
  quote: string;
}

export interface CafeFaq {
  question: string;
  answer: string;
}

export const LUCIES_INFO = {
  name: "Lucie's Cafe' & Bistro",
  shortName: "LUCIE'S",
  established: 'Est. 2021 · Featured in La Marzocco Quarterly',
  addressLine1: 'MA. Shezi, Dhilbahaaru Magu',
  addressLine2: 'Malé 20235, Maldives',
  phone: '+960 794-2229',
  whatsappDigits: '9607942229',
  email: 'lucies.cafenbistro@gmail.com',
  instagram: 'https://www.instagram.com/lucies.cafenbistro/',
  instagramHandle: '@lucies.cafenbistro',
  facebook: 'https://www.facebook.com/Lucies.cafenbistro/',
  hoursWeekday: 'Sat to Thu · 09:00 to 00:00',
  hoursFriday: 'Friday · 17:00 to 00:00',
  deliveryWindow: 'Direct Malé Delivery · 12:00 to 23:00',
  deliveryApps: 'Also on Eeezap, Foodies & Avasfood',
};

export const CAFE_MENU: CafeMenuItem[] = [
  {
    id: 'v60-african',
    name: 'V60 Manual Pour-Over (African Blend)',
    category: 'Specialty Coffee',
    note: 'Single-origin African beans hand-bloomed to order with bright, aromatic clarity.',
    tag: 'Barista highlight',
    image: '/images/v60-manual-pourover-830d35.jpg',
    alt: 'Manual V60 pour-over coffee blooming alongside gooseneck kettle at Lucies',
  },
  {
    id: 'signature-latte',
    name: 'Signature Rosetta or Swan Latte',
    category: 'Specialty Coffee',
    note: 'Velvety microfoam over freshly calibrated espresso. Available in Hazelnut, Matcha, or Red Velvet.',
    tag: 'House favorite',
    image: '/images/swan-latte-art-0089c7.jpg',
    alt: 'Specialty milk coffee featuring swan latte art at Lucies Cafe and Bistro',
  },
  {
    id: 'affogato-frappe',
    name: 'Espresso Affogato & Branded Iced Frappe',
    category: 'Specialty Coffee',
    note: 'Hot espresso poured over vanilla ice cream, or our signature chilled Oreo frappe. Ask for EDI-Cup.',
    tag: 'Chilled classic',
    image: '/images/barista-layered-iced-drink-62441f.jpg',
    alt: 'Smiling barista carrying layered iced drink in front of glowing neon angel wings',
  },
  {
    id: 'berry-mojito',
    name: 'Berry & Passionfruit Mojitos',
    category: 'Mojitos & Shakes',
    note: 'Crushed berries or tangy passionfruit muddled with fresh mint and sparkling lime.',
    tag: 'Guest favorite',
    image: '/images/berry-mojito-card-games-a29e0d.jpg',
    alt: 'Purple berry mojito garnished with fresh mint beside card games at Lucies',
  },
  {
    id: 'pandan-ocean',
    name: 'Pandan Milkshake & Ocean Blue Cooler',
    category: 'Mojitos & Shakes',
    note: 'Fragrant creamy pandan shake or chilled tropical citrus cooler alongside healthy drink options.',
    tag: 'Cold signature',
    image: '/images/barista-layered-iced-drink-62441f.jpg',
    alt: 'Layered chilled signature beverage served at Lucies Cafe and Bistro',
  },
  {
    id: 'tea-infusions',
    name: 'Moroccan Mint, Rooibos & Forest Fruit Tea',
    category: 'Teas',
    note: 'Brewed loose-leaf hot or poured over ice, including crisp Iced Green Tea and floral cordials.',
    tag: 'Hot or iced',
    image: '/images/upper-balcony-coffee-skyline-7aedfb.jpg',
    alt: 'Beverage served on the upstairs balcony overlooking leafy Male skyline',
  },
  {
    id: 'savory-sub-bites',
    name: 'Crispy Chicken Submarine & Savory Bites',
    category: 'Bites & Cakes',
    note: 'Warm toasted submarine baguettes and golden crispy café fingers built for sharing over card games.',
    tag: 'Bistro kitchen',
    image: '/images/crispy-savory-cafe-bites-23ae34.jpg',
    alt: 'Golden crispy fried savory cafe bites plated on white ceramic dish',
  },
  {
    id: 'warm-brownie',
    name: 'Warm Chocolate Brownie & Vanilla Ice Cream',
    category: 'Bites & Cakes',
    note: 'Fudgy warm chocolate square topped with melting vanilla scoop, ideal beside a double espresso.',
    tag: 'Most ordered',
    image: '/images/rosetta-latte-warm-brownie-959061.jpg',
    alt: 'Overhead view of rosetta latte paired with warm chocolate brownie and ice cream',
  },
  {
    id: 'ganache-cheesecake',
    name: 'Dark Chocolate Ganache & Blueberry Cheesecake',
    category: 'Bites & Cakes',
    note: 'Daily glass-counter cakes plated on slate ceramic, from rich dark ganache to baked blueberry compote.',
    tag: 'Counter bake',
    image: '/images/dark-chocolate-ganache-cake-b91db9.jpg',
    alt: 'Dark chocolate ganache cake slice plated on dark ceramic tableware',
  },
];

export const CAFE_SPECIMENS: CafeSpecimen[] = [
  {
    title: 'Second-floor canopy balcony',
    note: 'Pull up a chair upstairs looking straight out across Dhilbahaaru Magu’s leafy trees and golden dome with an iced brew.',
    image: '/images/upper-terrace-canopy-tables-9ecf6b.jpg',
    alt: 'Second-floor balcony tables overlooking leafy street greenery in Male',
    tileBg: '#141413',
    tileInk: '#ffffff',
  },
  {
    title: 'Board games and midnight talks',
    note: 'UNO, Monopoly Deal, Skip-Bo, Exploding Kittens, and books wait right on our wall shelf alongside Poetry Nights and D&D tables.',
    image: '/images/board-card-games-shelf-5543df.jpg',
    alt: 'Wall shelf stocked with UNO, Monopoly Deal, Skip-Bo, and Exploding Kittens',
    tileBg: '#1d5c5c',
    tileInk: '#ffffff',
  },
  {
    title: 'La Marzocco craft until midnight',
    note: 'Open Saturday to Thursday until 00:00 (and Fridays from 17:00), serving calibrated African roasts and fresh counter bakes.',
    image: '/images/interior-pastry-case-staircase-850082.jpg',
    alt: 'Ground-floor bistro interior with glass pastry display case and stairs',
    tileBg: '#eaeae6',
    tileInk: '#141413',
  },
];

export const CAFE_REVIEWS: CafeReview[] = [
  {
    id: 'kate',
    author: 'Kate James',
    detail: 'Local Guide · Google Maps 5/5',
    quote: 'Lovely little coffee spot which serves great coffee. I loved the upstairs seating, looking out on the hustle and bustle of Malé. The girls who work there were super lovely and helped me get a taxi to the airport when my phone was not working.',
  },
  {
    id: 'eshal',
    author: 'Aishath Eshal',
    detail: 'Google Maps 5/5',
    quote: 'Had the best mojitos. The staff was welcoming and friendly. The place had a cozy chill vibe.',
  },
  {
    id: 'vee',
    author: 'Vee Bauzon',
    detail: 'Local Guide · Google Maps 5/5',
    quote: 'If you are looking for a place where you can have some peace and quiet time, I suggest you stop by Lucie’s. Cool ambience, friendly staff, and tables with card and board games available.',
  },
  {
    id: 'coach',
    author: 'Coach Sub',
    detail: 'Local Guide · Google Maps 5/5',
    quote: 'African blends of coffee will make you smile. Another calm, genuine alternative for specialty coffee in Malé.',
  },
];

export const CAFE_FAQS: CafeFaq[] = [
  {
    question: 'What are Lucie’s opening hours on weekdays and Fridays?',
    answer: 'We open Saturday through Thursday from 09:00 AM until midnight (12:00 AM), and every Friday from 5:00 PM until midnight.',
  },
  {
    question: 'How does direct delivery work in Malé?',
    answer: 'Lucie’s runs direct deliveries across Malé daily from 12:00 PM to 11:00 PM via WhatsApp (+960 794-2229), and you can also order through Eeezap, Foodies, and Avasfood.',
  },
  {
    question: 'What is the typical price range per person?',
    answer: 'Most coffee, mocktail, dessert, and light bite visits average up to MVR 150 per person (within MVR 1 to 200). Card, debit, and contactless NFC payments are all accepted.',
  },
  {
    question: 'Can I reserve a table for board games, study groups, or balcony seating?',
    answer: 'Yes. Choose Ground Floor AC or our Open-Air 2nd-Floor Balcony inside the order & table planner above and message +960 794-2229 to hold your table.',
  },
  {
    question: 'Do you host community nights or live acoustic music?',
    answer: 'Yes. Watch @lucies.cafenbistro on Instagram for upcoming live acoustic sessions, Poetry Nights, D&D gatherings, and seasonal pop-ups.',
  },
  {
    question: 'How is Lucie’s related to Sauced Up by Lucie’s?',
    answer: 'Lucie’s Cafe’ & Bistro on Dhilbahaaru Magu (Est. 2021) is our original specialty coffee, mojito, dessert, and café-bites venue; our sister kitchen Sauced Up by Lucie’s on Hithigas Magu focuses on full pasta, burger, and comfort-food dining.',
  },
];
