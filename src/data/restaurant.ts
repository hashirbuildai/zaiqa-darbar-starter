export type AppView = 'home' | 'menu';

export type MenuCategory =
  | 'Starters'
  | 'BBQ & Grill'
  | 'Karahi & Curries'
  | 'Biryani & Rice'
  | 'Breads'
  | 'Desserts & Drinks';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  price: number;
  image: string;
  imageAlt: string;
  featured?: boolean;
  spiceLevel?: 'Mild' | 'Medium' | 'Spicy';
  servingNote?: string;
}

export const RESTAURANT = {
  name: 'Zaiqa Darbar',
  fullName: 'Zaiqa Darbar Restaurant',
  city: 'Lahore',
  address: '12-B Main Boulevard, Gulberg III, Lahore',
  hours: 'Mon-Sun 12:00 PM-12:00 AM',
  phoneDisplay: '+92 300 1234567',
  whatsappNumber: '923001234567',
  demoBadge: 'Demo — Plan 1 Starter Rs 1,500/month',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=12-B+Main+Boulevard,+Gulberg+III,+Lahore,+Pakistan',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Main+Boulevard+Gulberg+III+Lahore+Pakistan&output=embed',
  heroImage:
    'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1600&q=85',
  aboutImage:
    'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=1200&q=80',
} as const;

export const MENU_CATEGORIES: MenuCategory[] = [
  'Starters',
  'BBQ & Grill',
  'Karahi & Curries',
  'Biryani & Rice',
  'Breads',
  'Desserts & Drinks',
];

export const MENU_ITEMS: MenuItem[] = [
  // Starters (4)
  {
    id: 'punjabi-samosa',
    name: 'Lahori Qeema Samosa',
    category: 'Starters',
    description:
      'Crisp golden pastry parcels filled with spiced minced beef, roasted cumin, and green chilies. Served with mint chutney and tamarind glaze.',
    price: 550,
    image:
      'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Crisp golden Lahori samosas with chutney',
    spiceLevel: 'Medium',
    servingNote: '4 Pieces',
  },
  {
    id: 'darbar-starter-platter',
    name: 'Darbar Royal Starter Platter',
    category: 'Starters',
    description:
      'A curated tasting plate pairing spiced paneer tikka bites, crispy chicken pakora, herb aloo samosa, and house chutneys for the table.',
    price: 1650,
    image:
      'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Assorted Pakistani starter platter with charred tikka and chutneys',
    featured: true,
    spiceLevel: 'Medium',
    servingNote: 'Serves 2–3',
  },
  {
    id: 'crispy-chicken-pakora',
    name: 'Masala Chicken Pakora',
    category: 'Starters',
    description:
      'Tender boneless chicken strips marinated in ginger-garlic, ajwain, and gram flour batter, fried until crisp and dusted with chaat masala.',
    price: 780,
    image:
      'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&h=675&crop=focalpoint&fp-x=0.35&fp-y=0.55&fp-z=1.25&q=80',
    imageAlt: 'Crispy spiced chicken pakora appetizer',
    spiceLevel: 'Medium',
    servingNote: '8 Pieces',
  },
  {
    id: 'tandoori-paneer-tikka',
    name: 'Charcoal Paneer Tikka',
    category: 'Starters',
    description:
      'House-pressed cottage cheese cubes rested in Kashmiri chili yogurt marinade and blistered over live oak coals with charred peppers.',
    price: 920,
    image:
      'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=900&h=675&crop=focalpoint&fp-x=0.6&fp-y=0.45&fp-z=1.2&q=80',
    imageAlt: 'Smoky charcoal-grilled paneer tikka skewers',
    spiceLevel: 'Mild',
    servingNote: '6 Pieces',
  },

  // BBQ & Grill (4)
  {
    id: 'charcoal-seekh-kabab',
    name: 'Reshmi Beef Seekh Kabab',
    category: 'BBQ & Grill',
    description:
      'Hand-minced beef folded with fresh coriander, caramelized onion, and warm darbar spices, flame-grilled on flat iron skewers until smoky.',
    price: 1250,
    image:
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Charcoal-grilled beef seekh kabab platter',
    featured: true,
    spiceLevel: 'Medium',
    servingNote: '4 Skewers',
  },
  {
    id: 'lahori-chicken-tikka',
    name: 'Angara Chicken Tikka',
    category: 'BBQ & Grill',
    description:
      'Quarter chicken marinated overnight in hung curd, roasted red chilies, and lemon juice, seared over glowing charcoal with smoky basting butter.',
    price: 680,
    image:
      'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Smoky red-spiced Angara chicken tikka grilled over charcoal',
    spiceLevel: 'Spicy',
    servingNote: 'Leg or Chest',
  },
  {
    id: 'malai-boti-skewers',
    name: 'Zafrani Malai Boti',
    category: 'BBQ & Grill',
    description:
      'Velvety boneless chicken morsels bathed in fresh cream, green cardamom, white pepper, and mild green chili, grilled tender over embers.',
    price: 1380,
    image:
      'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&w=900&h=675&crop=focalpoint&fp-x=0.55&fp-y=0.45&fp-z=1.3&q=80',
    imageAlt: 'Creamy grilled Zafrani malai boti skewers',
    spiceLevel: 'Mild',
    servingNote: '10 Pieces',
  },
  {
    id: 'grilled-mutton-chops',
    name: 'Namkeen Mutton Chops',
    category: 'BBQ & Grill',
    description:
      'Prime rib chops slow-cured with Himalayan pink salt, cracked black pepper, and raw papaya before a fierce charcoal sear. Served with lime.',
    price: 2250,
    image:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Caramelized charcoal-grilled mutton chops',
    spiceLevel: 'Medium',
    servingNote: '6 Pieces',
  },

  // Karahi & Curries (4)
  {
    id: 'lahori-mutton-karahi',
    name: 'Signature Mutton Karahi',
    category: 'Karahi & Curries',
    description:
      'Our flagship bone-in mutton wok-tossed over high flame in vine-ripened tomatoes, clarified butter, ginger juliennes, and crushed black pepper.',
    price: 3850,
    image:
      'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Bubbling Lahori mutton karahi garnished with fresh ginger and cilantro',
    featured: true,
    spiceLevel: 'Medium',
    servingNote: 'Full (1 kg)',
  },
  {
    id: 'chicken-makhni-handi',
    name: 'Chicken Makhni Handi',
    category: 'Karahi & Curries',
    description:
      'Clay-pot boneless chicken simmered in a silky spiced tomato-cashew reduction finished with cultured butter, kasuri methi, and cream.',
    price: 2150,
    image:
      'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Rich clay-pot chicken makhni handi curry',
    featured: true,
    spiceLevel: 'Mild',
    servingNote: 'Full Handi',
  },
  {
    id: 'shahi-rogan-josh',
    name: 'Darbar Mutton Rogan Josh',
    category: 'Karahi & Curries',
    description:
      'Slow-braised lamb shank and shoulder pieces steeped in aromatic Kashmiri chilies, browned shallots, saffron strands, and whole garam masala.',
    price: 2650,
    image:
      'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Aromatic spiced mutton rogan josh curry',
    spiceLevel: 'Medium',
    servingNote: 'Serves 2',
  },
  {
    id: 'peshawari-chicken-karahi',
    name: 'Charsi Chicken Karahi',
    category: 'Karahi & Curries',
    description:
      'Minimalist frontier-style wok karahi celebrating fresh tomato sweetness, green chilies, sea salt, garlic, and generous julienned ginger.',
    price: 2450,
    image:
      'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Freshly cooked Charsi chicken karahi with green chilies',
    spiceLevel: 'Spicy',
    servingNote: 'Full (1 kg)',
  },

  // Biryani & Rice (4)
  {
    id: 'chicken-dum-biryani',
    name: 'Royal Chicken Dum Biryani',
    category: 'Biryani & Rice',
    description:
      'Aged basmati rice steamed under sealed dough with saffron milk, tender spiced chicken, crispy fried onions, mint, and whole cardamom.',
    price: 1150,
    image:
      'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Fragrant saffron chicken dum biryani with fried onions',
    featured: true,
    spiceLevel: 'Medium',
    servingNote: 'Serves 1–2',
  },
  {
    id: 'mutton-sindhi-biryani',
    name: 'Special Mutton Dum Biryani',
    category: 'Biryani & Rice',
    description:
      'Succulent slow-cooked mutton layered with fiery spiced masala, golden potatoes, tart dried plums, and fluffy long-grain basmati.',
    price: 1650,
    image:
      'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Special mutton dum biryani garnished with fresh herbs',
    spiceLevel: 'Spicy',
    servingNote: 'Serves 1–2',
  },
  {
    id: 'kabuli-yakhni-pulao',
    name: 'Beef Yakhni Pulao',
    category: 'Biryani & Rice',
    description:
      'Delicate aromatic basmati simmered strictly in rich bone-marrow yakhni broth with tender beef cuts, caramelized raisins, and toasted almonds.',
    price: 1450,
    image:
      'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=900&h=675&crop=focalpoint&fp-x=0.5&fp-y=0.6&fp-z=1.28&q=80',
    imageAlt: 'Fragrant beef yakhni pulao rice dish',
    spiceLevel: 'Mild',
    servingNote: 'Serves 1–2',
  },
  {
    id: 'zeera-saffron-rice',
    name: 'Zafrani Zeera Basmati',
    category: 'Biryani & Rice',
    description:
      'Extra-long aged basmati gently tempered with roasted black cumin seeds, clarified desi ghee, bay leaf, and a whisper of saffron.',
    price: 620,
    image:
      'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=900&h=675&crop=focalpoint&fp-x=0.65&fp-y=0.55&fp-z=1.35&q=80',
    imageAlt: 'Fluffy saffron-infused zeera basmati rice',
    spiceLevel: 'Mild',
    servingNote: 'Serves 2',
  },

  // Breads (4)
  {
    id: 'roghni-naan',
    name: 'Roghni Naan',
    category: 'Breads',
    description:
      'Fluffy tandoor-baked leavened flatbread glazed with milk and desi ghee, crowned generously with toasted white sesame and kalonji seeds.',
    price: 140,
    image:
      'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&h=675&crop=focalpoint&fp-x=0.28&fp-y=0.35&fp-z=1.45&q=80',
    imageAlt: 'Warm sesame-crusted Pakistani roghni naan',
    servingNote: '1 Piece',
  },
  {
    id: 'butter-garlic-naan',
    name: 'Roasted Garlic Butter Naan',
    category: 'Breads',
    description:
      'Blistered clay-oven naan brushed with warm herb butter, finely minced roasted garlic, and freshly torn coriander leaves.',
    price: 190,
    image:
      'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&h=675&crop=focalpoint&fp-x=0.72&fp-y=0.4&fp-z=1.45&q=80',
    imageAlt: 'Freshly baked garlic butter naan from the tandoor',
    servingNote: '1 Piece',
  },
  {
    id: 'peshawari-naan',
    name: 'Shahi Peshawari Naan',
    category: 'Breads',
    description:
      'Slightly sweet tandoori specialty stuffed with finely ground pistachios, blanched almonds, desiccated coconut, and plump golden raisins.',
    price: 320,
    image:
      'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&h=675&crop=focalpoint&fp-x=0.22&fp-y=0.72&fp-z=1.45&q=80',
    imageAlt: 'Warm nutty Shahi Peshawari naan bread',
    servingNote: '1 Piece',
  },
  {
    id: 'khamiri-tandoori-roti',
    name: 'Khamiri Tandoori Roti',
    category: 'Breads',
    description:
      'Naturally leavened whole-wheat flatbread baked crisp on the blazing walls of our clay tandoor. The ideal companion for karahi.',
    price: 90,
    image:
      'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&h=675&crop=focalpoint&fp-x=0.8&fp-y=0.65&fp-z=1.55&q=80',
    imageAlt: 'Traditional tandoori whole-wheat roti',
    servingNote: '1 Piece',
  },

  // Desserts & Drinks (4)
  {
    id: 'warm-gulab-jamun',
    name: 'Warm Khoya Gulab Jamun',
    category: 'Desserts & Drinks',
    description:
      'Golden milk-solid dumplings steeped gently in warm rosewater, green cardamom, and saffron syrup, finished with slivered pistachios.',
    price: 490,
    image:
      'https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Warm syrup-soaked gulab jamun dusted with pistachios',
    featured: true,
    servingNote: '3 Pieces',
  },
  {
    id: 'saffron-mango-lassi',
    name: 'Chilled Mango Lassi',
    category: 'Desserts & Drinks',
    description:
      'Thick hand-churned yogurt smoothie blended with ripe Sindhri mangoes, saffron threads, crushed ice, and a hint of roasted cardamom.',
    price: 480,
    image:
      'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Chilled golden mango lassi garnished with saffron',
    servingNote: 'Tall Glass',
  },
  {
    id: 'elaichi-doodh-patti',
    name: 'Kashmiri & Elaichi Chai',
    category: 'Desserts & Drinks',
    description:
      'Slow-simmered whole milk tea infused with crushed green cardamom pods, delicate spices, and toasted almond slivers. Served piping hot.',
    price: 320,
    image:
      'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Warm aromatic spiced cardamom chai tea',
    servingNote: 'Ceramic Cup',
  },
  {
    id: 'shahi-matka-kheer',
    name: 'Shahi Pistachio Kheer',
    category: 'Desserts & Drinks',
    description:
      'Slow-reduced milk and crushed basmati pudding chilled in traditional earthenware, delicately scented with kewra water and crushed nuts.',
    price: 540,
    image:
      'https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?auto=format&fit=crop&w=900&h=675&crop=focalpoint&fp-x=0.5&fp-y=0.35&fp-z=1.35&q=80',
    imageAlt: 'Chilled traditional Shahi pistachio kheer dessert',
    servingNote: 'Clay Bowl',
  },
];

export function formatRs(amount: number): string {
  return `Rs ${amount.toLocaleString('en-PK')}`;
}

export function getDishWhatsAppUrl(item: MenuItem): string {
  const message = `Assalam-o-Alaikum Zaiqa Darbar! I would like to order:\n\n• ${item.name} — ${formatRs(item.price)}\n\nPlease confirm availability and delivery/pickup details.`;
  return `https://wa.me/${RESTAURANT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function getGeneralWhatsAppUrl(): string {
  const message = `Assalam-o-Alaikum Zaiqa Darbar! I would like to place an order or inquire about a table reservation.`;
  return `https://wa.me/${RESTAURANT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
