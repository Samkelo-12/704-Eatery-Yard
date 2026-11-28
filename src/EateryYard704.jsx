import React, { useState, useMemo } from 'react';
import {
  Flame,
  Utensils,
  ShoppingBag,
  Calendar,
  Clock,
  MapPin,
  Phone,
  MessageCircle,
  Star,
  Plus,
  Minus,
  Trash2,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  Menu,
  X,
  Users,
  Sparkles,
  BarChart3,
  ChefHat,
  Store,
  Camera,
  ExternalLink,
  AlertCircle,
  TrendingUp,
  DollarSign,
  SlidersHorizontal,
  Award,
  Home,
  Image as ImageIcon,
  Check,
  Truck,
  Bike
} from 'lucide-react';

// ============================================================================
// 1. SHOP CONFIG & LOCAL PHOTO SLOTS
// Place your real photos in `public/images/` matching these filenames.
// If an image isn't added yet, `SmartImage` renders a styled Flame & Charcoal
// preview frame with the expected path so the layout always looks pitch-ready.
// ============================================================================
const EATERY_CONFIG = {
  name: '704 EATERY YARD',
  tagline: 'Street Classics • Iplate • Shisanyama',
  heroHeadline: 'Flame-Grilled Shisanyama, Hot Iplates & BBL Kotas at 704.',
  heroSubheadline:
    'Freshly fried chips, R45 BBL Kotas, hearty Beef & Chicken Curry Iplates, and charcoal-seared Shisanyama sold by weight—served hot from the black container in Bruntville.',
  address: 'Black container by Khulakahle pre school in Bruntville',
  contacts: [
    {
      label: 'Primary Line',
      display: '073 100 7357',
      tel: '+27731007357',
      whatsapp: '27731007357'
    },
    {
      label: 'Secondary Line',
      display: '072 448 0730',
      tel: '+27724480730',
      whatsapp: '27724480730'
    }
  ],
  hoursSummary: '6am – 7pm (Daily)',
  prepTimeText: '10–20 mins',
  hours: [
    { day: 'Monday', time: '6am – 7pm', dayIndex: 1 },
    { day: 'Tuesday', time: '6am – 7pm', dayIndex: 2 },
    { day: 'Wednesday', time: '6am – 7pm', dayIndex: 3 },
    { day: 'Thursday', time: '6am – 7pm', dayIndex: 4 },
    { day: 'Friday', time: '6am – 7pm', dayIndex: 5 },
    { day: 'Saturday', time: '6am – 7pm', dayIndex: 6 },
    { day: 'Sunday', time: '6am – 7pm', dayIndex: 0 }
  ]
};

const EATERY_IMAGES = {
  heroYard: '/images/hero-yard.jpg',
  wingsChips: '/images/wings-chips.jpg',
  fishChips: '/images/fish-chips.jpg',
  bblKota: '/images/bbl-kota.jpg',
  iplateCurry: '/images/iplate-curry.jpg',
  shisanyamaGrill: '/images/shisanyama-grill.jpg',
  sidesPlatter: '/images/sides-platter.jpg',
  containerYard: '/images/container-yard.jpg'
};

const INITIAL_MENU_ITEMS = [
  // 1. MENU (Street Classics)
  {
    id: 'fish-and-chips',
    name: 'Fish & Chips',
    category: 'Menu / Street Classics',
    pricingType: 'fixed',
    price: 55,
    prepMins: 12,
    tagText: 'Crispy Golden',
    badge: 'Popular',
    featured: false,
    inStock: true,
    image: EATERY_IMAGES.fishChips,
    description:
      'Golden battered hake fillet fried crisp and served with hot slap chips, lemon wedge, and seasoning.'
  },
  {
    id: 'fried-chips',
    name: 'Fried Chips',
    category: 'Menu / Street Classics',
    pricingType: 'sizes',
    price: 15,
    sizeOptions: [
      { id: 'small', label: 'Small', price: 15 },
      { id: 'medium', label: 'Medium', price: 20 },
      { id: 'large', label: 'Large', price: 30 }
    ],
    prepMins: 8,
    tagText: 'R15 / R20 / R30',
    badge: null,
    featured: false,
    inStock: true,
    image: EATERY_IMAGES.wingsChips,
    description:
      'Hand-cut golden slap chips tossed in spiced salt & vinegar—choose Small (R15), Medium (R20), or Large (R30).'
  },
  {
    id: 'wings-and-chips',
    name: 'Wings & Chips',
    category: 'Menu / Street Classics',
    pricingType: 'fixed',
    price: 60,
    prepMins: 15,
    tagText: 'Flame Basted',
    badge: 'Top Pick',
    featured: true,
    inStock: true,
    image: EATERY_IMAGES.wingsChips,
    description:
      'Sticky flame-grilled chicken wings drizzled with house basting over a generous bed of hot slap chips.'
  },
  {
    id: 'bbl-kota',
    name: 'BBL Kota',
    category: 'Menu / Street Classics',
    pricingType: 'fixed',
    price: 45,
    prepMins: 10,
    tagText: 'House Kota',
    badge: 'Best Seller',
    featured: true,
    inStock: true,
    image: EATERY_IMAGES.bblKota,
    description:
      'Our signature stacked BBL Kota loaded with golden slap chips, polony, russian, cheese, and archer.'
  },
  {
    id: 'igwinya',
    name: 'Igwinya',
    category: 'Menu / Street Classics',
    pricingType: 'fixed',
    price: 5,
    prepMins: 5,
    tagText: 'Fresh Morning Batch',
    badge: null,
    featured: false,
    inStock: true,
    image: EATERY_IMAGES.bblKota,
    description:
      'Warm, golden-fried traditional vetkoek—fluffy inside and crisp outside, great on its own or with curry.'
  },
  {
    id: 'wors-roll',
    name: 'Wors Roll',
    category: 'Menu / Street Classics',
    pricingType: 'fixed',
    price: 30,
    prepMins: 10,
    tagText: 'Off The Coals',
    badge: null,
    featured: false,
    inStock: true,
    image: EATERY_IMAGES.shisanyamaGrill,
    description:
      'Juicy flame-grilled farm boerewors tucked into a soft buttered roll with smoky onion relish & sauce.'
  },

  // 2. IPLATE
  {
    id: 'beef-curry-iplate',
    name: 'Beef Curry (Iplate)',
    category: 'Iplate',
    pricingType: 'fixed',
    price: 55,
    prepMins: 12,
    tagText: 'Slow-Simmered',
    badge: 'Hearty Iplate',
    featured: false,
    inStock: true,
    image: EATERY_IMAGES.iplateCurry,
    description:
      'Tender slow-cooked beef curry simmered in rich aromatic spices—pair with Uphuthu/Pap, Steamed Bread, or salads.'
  },
  {
    id: 'chicken-curry-iplate',
    name: 'Chicken Curry (Iplate)',
    category: 'Iplate',
    pricingType: 'fixed',
    price: 50,
    prepMins: 12,
    tagText: 'House Favorite',
    badge: null,
    featured: false,
    inStock: true,
    image: EATERY_IMAGES.iplateCurry,
    description:
      'Flavorful home-style chicken curry cooked on the bone in savory gravy—ideal with Steamed Bread or Uphuthu.'
  },

  // 3. SHISANYAMA MENU (Sold by Weight)
  {
    id: 'shisanyama-chuck',
    name: 'Chuck (Shisanyama)',
    category: 'Shisanyama',
    pricingType: 'weight',
    price: 80,
    weightOptions: [
      { id: 'r50', label: 'R50 Cut (~300g)', price: 50 },
      { id: 'r80', label: 'R80 Cut (~500g)', price: 80 },
      { id: 'r100', label: 'R100 Cut (~650g)', price: 100 },
      { id: 'r150', label: 'R150 Cut (~1kg)', price: 150 }
    ],
    prepMins: 20,
    tagText: 'Sold By Weight',
    badge: 'Flame Grill',
    featured: true,
    inStock: true,
    image: EATERY_IMAGES.shisanyamaGrill,
    description:
      'Marbled beef chuck seared over live coals with 704 braai spice. Sold by weight—select your cut portion.'
  },
  {
    id: 'shisanyama-short-rib',
    name: 'Short Rib (Shisanyama)',
    category: 'Shisanyama',
    pricingType: 'weight',
    price: 80,
    weightOptions: [
      { id: 'r50', label: 'R50 Cut', price: 50 },
      { id: 'r80', label: 'R80 Cut', price: 80 },
      { id: 'r100', label: 'R100 Cut', price: 100 },
      { id: 'r150', label: 'R150 Cut', price: 150 }
    ],
    prepMins: 22,
    tagText: 'Sold By Weight',
    badge: 'Rich & Smoky',
    featured: false,
    inStock: true,
    image: EATERY_IMAGES.shisanyamaGrill,
    description:
      'Meaty beef short ribs slow-charred over open flames until caramelized and tender. Sold by weight.'
  },
  {
    id: 'shisanyama-brisket',
    name: 'Brisket (Shisanyama)',
    category: 'Shisanyama',
    pricingType: 'weight',
    price: 80,
    weightOptions: [
      { id: 'r50', label: 'R50 Cut', price: 50 },
      { id: 'r80', label: 'R80 Cut', price: 80 },
      { id: 'r100', label: 'R100 Cut', price: 100 },
      { id: 'r150', label: 'R150 Cut', price: 150 }
    ],
    prepMins: 20,
    tagText: 'Sold By Weight',
    badge: null,
    featured: false,
    inStock: true,
    image: EATERY_IMAGES.shisanyamaGrill,
    description:
      'Juicy flame-grilled beef brisket sliced hot off the braai grid. Sold by weight—pick your portion size.'
  },
  {
    id: 'shisanyama-wors',
    name: 'Wors (Shisanyama)',
    category: 'Shisanyama',
    pricingType: 'weight',
    price: 50,
    weightOptions: [
      { id: 'r50', label: 'R50 Coil', price: 50 },
      { id: 'r80', label: 'R80 Coil', price: 80 },
      { id: 'r100', label: 'R100 Coil', price: 100 },
      { id: 'r150', label: 'R150 Family Coil', price: 150 }
    ],
    prepMins: 15,
    tagText: 'Sold By Weight',
    badge: null,
    featured: false,
    inStock: true,
    image: EATERY_IMAGES.shisanyamaGrill,
    description:
      'Traditional coarse-ground boerewors coiled and flame-grilled to perfection. Sold by weight.'
  },

  // 4. SIDES
  {
    id: 'side-sambals',
    name: 'Sambals',
    category: 'Sides',
    pricingType: 'fixed',
    price: 10,
    prepMins: 3,
    tagText: 'Fresh Side',
    badge: null,
    featured: false,
    inStock: true,
    image: EATERY_IMAGES.sidesPlatter,
    description: 'Finely diced fresh tomato, onion, and coriander salsa with a zesty vinegar kick.'
  },
  {
    id: 'side-archer',
    name: 'Archer',
    category: 'Sides',
    pricingType: 'fixed',
    price: 10,
    prepMins: 2,
    tagText: 'Spicy Side',
    badge: null,
    featured: false,
    inStock: true,
    image: EATERY_IMAGES.sidesPlatter,
    description: 'Rich, tangy mango & vegetable atchar to level up any kota, iplate, or braai cut.'
  },
  {
    id: 'side-greek-salad',
    name: 'Greek Salad',
    category: 'Sides',
    pricingType: 'fixed',
    price: 15,
    prepMins: 5,
    tagText: 'Crisp Salad',
    badge: null,
    featured: false,
    inStock: true,
    image: EATERY_IMAGES.sidesPlatter,
    description: 'Crisp lettuce, ripe tomatoes, cucumber, olives, and feta cubes with herb dressing.'
  },
  {
    id: 'side-chakalaka',
    name: 'Chakalaka',
    category: 'Sides',
    pricingType: 'fixed',
    price: 12,
    prepMins: 3,
    tagText: 'House Relish',
    badge: null,
    featured: false,
    inStock: true,
    image: EATERY_IMAGES.sidesPlatter,
    description: 'Spicy, hearty bean and carrot chakalaka simmered with peppers and warm curry spices.'
  },
  {
    id: 'side-coleslaw',
    name: 'Coleslaw',
    category: 'Sides',
    pricingType: 'fixed',
    price: 12,
    prepMins: 3,
    tagText: 'Creamy Side',
    badge: null,
    featured: false,
    inStock: true,
    image: EATERY_IMAGES.sidesPlatter,
    description: 'Crunchy shredded cabbage and grated carrot tossed in a cool, creamy dressing.'
  },
  {
    id: 'side-steamed-bread',
    name: 'Steamed Bread',
    category: 'Sides',
    pricingType: 'fixed',
    price: 12,
    prepMins: 4,
    tagText: 'Ujeqe',
    badge: null,
    featured: false,
    inStock: true,
    image: EATERY_IMAGES.sidesPlatter,
    description: 'Soft, fluffy traditional steamed bread—ideal for soaking up Beef or Chicken Curry gravy.'
  },
  {
    id: 'side-uphuthu-pap',
    name: 'Uphuthu / Pap',
    category: 'Sides',
    pricingType: 'fixed',
    price: 12,
    prepMins: 5,
    tagText: 'Staple Side',
    badge: null,
    featured: false,
    inStock: true,
    image: EATERY_IMAGES.sidesPlatter,
    description: 'Traditional crumbly uphuthu or smooth stywe pap served hot alongside shisanyama or curry.'
  }
];

const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    title: 'Wings & Chips',
    category: 'Street Classics',
    menuId: 'wings-and-chips',
    priceLabel: 'R60',
    src: EATERY_IMAGES.wingsChips,
    caption: 'Sticky flame-basted wings piled over golden slap chips with sauce drizzle.'
  },
  {
    id: 'gal-2',
    title: 'BBL Kota & Fresh Igwinya',
    category: 'Street Classics',
    menuId: 'bbl-kota',
    priceLabel: 'R45',
    src: EATERY_IMAGES.bblKota,
    caption: 'Loaded BBL Kota at R45 and warm morning Igwinya at R5.'
  },
  {
    id: 'gal-3',
    title: 'Shisanyama Off The Coals',
    category: 'Shisanyama Grill',
    menuId: 'shisanyama-chuck',
    priceLabel: 'By Weight',
    src: EATERY_IMAGES.shisanyamaGrill,
    caption: 'Chuck, Short Rib, Brisket & Wors seared over open flames and sold by weight.'
  },
  {
    id: 'gal-4',
    title: 'Beef & Chicken Curry Iplates',
    category: 'Iplates & Sides',
    menuId: 'beef-curry-iplate',
    priceLabel: 'R50 – R55',
    src: EATERY_IMAGES.iplateCurry,
    caption: 'Rich Beef Curry (R55) & Chicken Curry (R50) served with Uphuthu/Pap, Steamed Bread & salads.'
  },
  {
    id: 'gal-5',
    title: 'Fresh Sides & Salads Spread',
    category: 'Iplates & Sides',
    menuId: 'side-chakalaka',
    priceLabel: 'From R10',
    src: EATERY_IMAGES.sidesPlatter,
    caption: 'Sambals, Archer, Greek Salad, Chakalaka, Coleslaw, Steamed Bread & Uphuthu / Pap.'
  },
  {
    id: 'gal-6',
    title: '704 Container Yard — Bruntville',
    category: 'Container Yard',
    menuId: 'shisanyama-short-rib',
    priceLabel: 'Open 6am–7pm',
    src: EATERY_IMAGES.containerYard,
    caption: 'Find the signature black container by Khulakahle pre school in Bruntville.'
  }
];

const REVIEWS = [
  {
    id: 'rev-1',
    author: 'Sibusiso Mkhize',
    dish: 'BBL Kota (R45)',
    rating: 5,
    text: 'Best R45 BBL Kota in Bruntville! Always fresh chips, great archer, and quick service at the black container.'
  },
  {
    id: 'rev-2',
    author: 'Thobile Zuma',
    dish: 'Beef Curry Iplate & Steamed Bread',
    rating: 5,
    text: 'The Beef Curry iplate with steamed bread and chakalaka tastes like proper home cooking. Huge portion for R55.'
  },
  {
    id: 'rev-3',
    author: 'Mandla Dlamini',
    dish: 'Shisanyama Chuck & Wors',
    rating: 5,
    text: 'Pulled up at 704 Eatery Yard by Khulakahle pre school—picked our chuck and wors by weight off the coals, served hot with uphuthu and sambals.'
  }
];

const INITIAL_ORDERS = [
  {
    id: '704-101',
    customerName: 'Sibusiso Mkhize',
    customerPhone: '073 412 8890',
    fulfillment: 'Yard Collection',
    paymentMethod: 'Cash / Card at Container',
    notes: 'Extra archer on the BBL Kotas',
    items: [
      { id: 'bbl-kota', name: 'BBL Kota', qty: 2, price: 45 },
      { id: 'igwinya', name: 'Igwinya', qty: 4, price: 5 }
    ],
    total: 110,
    status: 'Ready for Pickup',
    placedAt: '12:15'
  },
  {
    id: '704-102',
    customerName: 'Thobile Zuma',
    customerPhone: '082 904 1132',
    fulfillment: 'Eat-In at Yard',
    paymentMethod: 'Card / Tap',
    notes: 'Serve with Uphuthu / Pap and Chakalaka',
    items: [
      { id: 'beef-curry-iplate', name: 'Beef Curry (Iplate)', qty: 1, price: 55 },
      { id: 'side-uphuthu-pap', name: 'Uphuthu / Pap', qty: 1, price: 12 },
      { id: 'side-chakalaka', name: 'Chakalaka', qty: 1, price: 12 }
    ],
    total: 79,
    status: 'On The Grill',
    placedAt: '12:32'
  },
  {
    id: '704-103',
    customerName: 'Mandla Dlamini',
    customerPhone: '079 551 6721',
    fulfillment: 'Yard Collection',
    paymentMethod: 'EFT',
    notes: 'Well done chuck & wors, add sambals',
    items: [
      {
        id: 'shisanyama-chuck-r100',
        name: 'Chuck (Shisanyama) — R100 Cut (~650g)',
        qty: 1,
        price: 100
      },
      {
        id: 'shisanyama-wors-r50',
        name: 'Wors (Shisanyama) — R50 Coil',
        qty: 1,
        price: 50
      },
      { id: 'side-sambals', name: 'Sambals', qty: 1, price: 10 }
    ],
    total: 160,
    status: 'New Order',
    placedAt: '12:48'
  }
];

const INITIAL_TABLE_BOOKINGS = [
  {
    id: 'TBL-21',
    guestName: 'Sipho & Crew',
    phone: '071 882 3301',
    date: 'Today',
    time: '14:30',
    guests: 6,
    zone: 'Covered Container Patio'
  },
  {
    id: 'TBL-22',
    guestName: 'Zanele Mokoena',
    phone: '083 409 7715',
    date: 'Today',
    time: '17:00',
    guests: 4,
    zone: 'Open Fire Yard'
  }
];

// ============================================================================
// REUSABLE IMAGE & DECORATIVE COMPONENTS
// ============================================================================
function SmartImage({
  src,
  alt,
  fallbackTitle,
  fallbackSubtitle,
  className = 'w-full h-56'
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`relative overflow-hidden flex flex-col items-center justify-center text-center p-5 bg-gradient-to-br from-[#1C1C22] via-[#141418] to-[#0B0B0D] border-b border-white/10 select-none ${className}`}
      >
        {/* Subtle ember glow radial */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              'radial-gradient(circle at 50% 30%, rgba(249, 115, 22, 0.35), transparent 68%)'
          }}
        />
        <div className="relative z-10 flex flex-col items-center max-w-[240px]">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500/25 to-yellow-400/20 border border-orange-500/40 text-orange-400 flex items-center justify-center mb-2.5 shadow-lg shadow-orange-500/10">
            <Flame className="w-6 h-6" />
          </div>
          <p className="text-sm font-black text-stone-100 leading-snug">
            {fallbackTitle || alt}
          </p>
          {fallbackSubtitle && (
            <p className="text-[11px] text-stone-400 mt-1 line-clamp-2 leading-snug">
              {fallbackSubtitle}
            </p>
          )}
          {src && (
            <span className="mt-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-black/70 text-amber-300 border border-orange-500/30">
              Photo slot: {src}
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
      loading="lazy"
    />
  );
}

function EmberAccentBar() {
  return (
    <div
      aria-hidden="true"
      className="h-1 w-full bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-400"
    />
  );
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export default function EateryYard704() {
  // Pitch Demo Switcher: 'customer' | 'kitchen' | 'owner'
  const [roleView, setRoleView] = useState('customer');

  // Customer Storefront Active Tab: 'home' | 'menu' | 'gallery' | 'visit' | 'order'
  const [activeTab, setActiveTab] = useState('home');

  // Sub-mode inside 'order' tab: 'checkout' | 'table'
  const [orderSubTab, setOrderSubTab] = useState('checkout');

  // Mobile navigation drawer toggle
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Live Menu Items state (Owner can toggle In Stock / Sold Out live!)
  const [menuItems, setMenuItems] = useState(INITIAL_MENU_ITEMS);
  const [selectedMenuCategory, setSelectedMenuCategory] = useState('All');

  // Selected size/weight option per item ID (for Fried Chips & Shisanyama cuts)
  const [selectedOptions, setSelectedOptions] = useState({
    'fried-chips': 'medium',
    'shisanyama-chuck': 'r80',
    'shisanyama-short-rib': 'r80',
    'shisanyama-brisket': 'r80',
    'shisanyama-wors': 'r50'
  });

  // Gallery Filter & Lightbox state
  const [galleryCategory, setGalleryCategory] = useState('All');
  const [lightboxItem, setLightboxItem] = useState(null);

  // Live Shopping Cart state: array of { id, name, price, qty }
  const [cart, setCart] = useState([
    { id: 'bbl-kota', name: 'BBL Kota', price: 45, qty: 1 }
  ]);

  // Live Orders (shared between Customer Checkout, Kitchen Queue & Owner Dashboard)
  const [orders, setOrders] = useState(INITIAL_ORDERS);

  // Live Table Reservations
  const [tableBookings, setTableBookings] = useState(INITIAL_TABLE_BOOKINGS);

  // Checkout Form state
  const [checkoutForm, setCheckoutForm] = useState({
    customerName: '',
    customerPhone: '',
    fulfillment: 'Yard Collection',
    paymentMethod: 'Cash / Card at Container',
    notes: ''
  });
  const [checkoutError, setCheckoutError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  // Table Booking Form state
  const [tableForm, setTableForm] = useState({
    guestName: '',
    phone: '',
    date: 'Today',
    time: '15:00',
    guests: 4,
    zone: 'Covered Container Patio'
  });
  const [tableError, setTableError] = useState('');
  const [confirmedTable, setConfirmedTable] = useState(null);

  // Toast feedback
  const [toast, setToast] = useState(null);
  const triggerToast = (message) => {
    setToast(message);
    setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 3200);
  };

  // --- DERIVED CART METRICS ---
  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );
  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cart]
  );

  // --- RESOLVE ACTIVE VARIANT (SIZE OR WEIGHT CUT) FOR AN ITEM ---
  const resolveMenuVariant = (menuItem) => {
    if (menuItem.pricingType === 'sizes' && menuItem.sizeOptions) {
      const chosenId = selectedOptions[menuItem.id] || menuItem.sizeOptions[0].id;
      const opt =
        menuItem.sizeOptions.find((o) => o.id === chosenId) ||
        menuItem.sizeOptions[0];
      return {
        cartId: `${menuItem.id}-${opt.id}`,
        displayName: `${menuItem.name} (${opt.label})`,
        unitPrice: opt.price
      };
    }
    if (menuItem.pricingType === 'weight' && menuItem.weightOptions) {
      const chosenId = selectedOptions[menuItem.id] || menuItem.weightOptions[0].id;
      const opt =
        menuItem.weightOptions.find((o) => o.id === chosenId) ||
        menuItem.weightOptions[0];
      return {
        cartId: `${menuItem.id}-${opt.id}`,
        displayName: `${menuItem.name} — ${opt.label}`,
        unitPrice: opt.price
      };
    }
    return {
      cartId: menuItem.id,
      displayName: menuItem.name,
      unitPrice: menuItem.price
    };
  };

  // --- CART HANDLERS ---
  const addToCart = (menuItem) => {
    if (!menuItem.inStock) {
      triggerToast(`${menuItem.name} is currently marked Sold Out.`);
      return;
    }
    const { cartId, displayName, unitPrice } = resolveMenuVariant(menuItem);

    setCart((prev) => {
      const existing = prev.find((c) => c.id === cartId);
      if (existing) {
        return prev.map((c) =>
          c.id === cartId ? { ...c, qty: c.qty + 1 } : c
        );
      }
      return [
        ...prev,
        { id: cartId, name: displayName, price: unitPrice, qty: 1 }
      ];
    });
    triggerToast(`Added ${displayName} (R${unitPrice}) to your order`);
  };

  const updateCartQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const goToCustomerTab = (tab, subTab = null) => {
    setRoleView('customer');
    setActiveTab(tab);
    if (subTab) setOrderSubTab(subTab);
    setMobileNavOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // --- PLACE FOOD ORDER ---
  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (cart.length === 0) {
      setCheckoutError('Your order tray is empty. Add a kota or grill platter first.');
      return;
    }
    if (!checkoutForm.customerName.trim()) {
      setCheckoutError('Please enter your name for the kitchen ticket.');
      return;
    }
    if (!checkoutForm.customerPhone.trim()) {
      setCheckoutError('Please enter a mobile/WhatsApp number for pickup updates.');
      return;
    }

    setCheckoutError('');
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes()
    ).padStart(2, '0')}`;
    const nextNum = 104 + orders.length;
    const newOrder = {
      id: `704-${nextNum}`,
      customerName: checkoutForm.customerName.trim(),
      customerPhone: checkoutForm.customerPhone.trim(),
      fulfillment: checkoutForm.fulfillment,
      paymentMethod: checkoutForm.paymentMethod,
      notes: checkoutForm.notes.trim() || 'Standard preparation',
      items: [...cart],
      total: cartSubtotal,
      status: 'New Order',
      placedAt: timeStr
    };

    setOrders((prev) => [newOrder, ...prev]);
    setConfirmedOrder(newOrder);
    setCart([]);
    triggerToast(`Order #${newOrder.id} sent straight to the 704 Grill Queue!`);
  };

  // --- BOOK A YARD TABLE ---
  const handleBookTable = (e) => {
    e.preventDefault();
    if (!tableForm.guestName.trim()) {
      setTableError('Please enter a name for the table reservation.');
      return;
    }
    if (!tableForm.phone.trim()) {
      setTableError('Please enter a contact number.');
      return;
    }

    setTableError('');
    const newReservation = {
      id: `TBL-${23 + tableBookings.length}`,
      guestName: tableForm.guestName.trim(),
      phone: tableForm.phone.trim(),
      date: tableForm.date,
      time: tableForm.time,
      guests: Number(tableForm.guests),
      zone: tableForm.zone
    };

    setTableBookings((prev) => [newReservation, ...prev]);
    setConfirmedTable(newReservation);
    triggerToast(`Table ${newReservation.id} reserved in ${newReservation.zone}!`);
  };

  // --- KITCHEN QUEUE & OWNER DASHBOARD ACTIONS ---
  const advanceOrderStatus = (orderId, nextStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: nextStatus } : o))
    );
    triggerToast(`Ticket #${orderId} updated to "${nextStatus}"`);
  };

  const toggleItemStock = (itemId) => {
    setMenuItems((prev) =>
      prev.map((item) => {
        if (item.id === itemId) {
          const updated = { ...item, inStock: !item.inStock };
          triggerToast(
            `${updated.name} marked ${updated.inStock ? 'In Stock' : 'Sold Out'}`
          );
          return updated;
        }
        return item;
      })
    );
  };

  // --- FILTERED MENU & GALLERY ---
  const menuCategories = [
    'All',
    'Menu / Street Classics',
    'Iplate',
    'Shisanyama',
    'Sides'
  ];

  const filteredMenu = useMemo(() => {
    if (selectedMenuCategory === 'All') return menuItems;
    return menuItems.filter((item) => item.category === selectedMenuCategory);
  }, [menuItems, selectedMenuCategory]);

  const filteredGallery = useMemo(() => {
    if (galleryCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === galleryCategory);
  }, [galleryCategory]);

  // --- OWNER DASHBOARD METRICS ---
  const ownerMetrics = useMemo(() => {
    const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
    const activeKitchenCount = orders.filter(
      (o) => o.status === 'New Order' || o.status === 'On The Grill'
    ).length;
    const avgBasket =
      orders.length > 0 ? Math.round(totalRevenue / orders.length) : 0;

    // Tally item sales
    const itemSalesMap = {};
    orders.forEach((order) => {
      order.items.forEach((line) => {
        if (!itemSalesMap[line.name]) {
          itemSalesMap[line.name] = { name: line.name, qty: 0, revenue: 0 };
        }
        itemSalesMap[line.name].qty += line.qty;
        itemSalesMap[line.name].revenue += line.qty * line.price;
      });
    });

    const topSellers = Object.values(itemSalesMap)
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 5);

    return {
      totalRevenue,
      totalOrders: orders.length,
      activeKitchenCount,
      avgBasket,
      tablesCount: tableBookings.length,
      topSellers
    };
  }, [orders, tableBookings]);

  const todayDayIndex = new Date().getDay();
  const primaryContact = EATERY_CONFIG.contacts[0];
  const whatsappDirectUrl = `https://wa.me/${primaryContact.whatsapp}?text=${encodeURIComponent(
    `Hi ${EATERY_CONFIG.name}, I'd like to place an order or ask about today's menu!`
  )}`;

  const NAV_LINKS = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'menu', label: 'Menu', icon: Utensils },
    { id: 'gallery', label: 'Gallery', icon: ImageIcon },
    { id: 'visit', label: 'Visit & Reviews', icon: MapPin }
  ];

  const getOrderStatusBadge = (status) => {
    switch (status) {
      case 'New Order':
        return 'bg-orange-500/20 text-orange-300 border-orange-500/40';
      case 'On The Grill':
        return 'bg-yellow-400/20 text-yellow-300 border-yellow-400/40';
      case 'Ready for Pickup':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
      case 'Completed':
        return 'bg-stone-700/40 text-stone-300 border-stone-600';
      default:
        return 'bg-stone-800 text-stone-300 border-stone-700';
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0B0D] text-stone-100 font-sans antialiased selection:bg-orange-500 selection:text-white">
      <EmberAccentBar />

      {/* =====================================================================
          STICKY TOP HEADER + MULTI-PAGE MENU + PITCH ROLE SWITCHER
         ===================================================================== */}
      <header className="sticky top-0 z-40 bg-[#0B0B0D]/95 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-col gap-2.5">
          {/* Top Row: Brand Logo, Desktop Menu, Cart/Order Button, Mobile Toggle */}
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => goToCustomerTab('home')}
              className="flex items-center gap-3 text-left group shrink-0"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 via-amber-500 to-yellow-400 text-zinc-950 flex items-center justify-center shadow-lg shadow-orange-500/25 group-hover:scale-105 transition-transform">
                <Flame className="w-5 h-5 stroke-[2.5]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-black text-base sm:text-lg tracking-tight text-white">
                    {EATERY_CONFIG.name}
                  </span>
                  <span className="hidden xl:inline-block text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-amber-400/15 text-amber-300 border border-amber-400/35">
                    Bruntville
                  </span>
                </div>
                <p className="text-[11px] text-stone-400 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Open {EATERY_CONFIG.hoursSummary} • Black Container</span>
                </p>
              </div>
            </button>

            {/* Desktop Navigation Tabs */}
            <nav
              aria-label="Primary Storefront Navigation"
              className="hidden lg:flex items-center gap-1"
            >
              {NAV_LINKS.map((item) => {
                const isActive =
                  roleView === 'customer' && activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => goToCustomerTab(item.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all ${
                      isActive
                        ? 'bg-orange-500/15 text-orange-400 border border-orange-500/40'
                        : 'text-stone-400 hover:text-amber-300 border border-transparent'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Right CTA: Live Cart / Order & Table Button + Mobile Menu Button */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goToCustomerTab('order', 'checkout')}
                className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all ${
                  roleView === 'customer' && activeTab === 'order'
                    ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-zinc-950 ring-2 ring-orange-400/50 shadow-lg shadow-orange-500/25'
                    : 'bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-400 text-zinc-950 hover:brightness-110 shadow-md shadow-orange-500/20'
                }`}
              >
                <ShoppingBag className="w-4 h-4 stroke-[2.4]" />
                <span>Order &amp; Table</span>
                {cartCount > 0 && (
                  <span className="px-1.5 py-0.5 rounded-md bg-zinc-950 text-amber-300 text-[11px] font-black">
                    {cartCount} • R{cartSubtotal}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => setMobileNavOpen((prev) => !prev)}
                aria-label={mobileNavOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileNavOpen}
                className="lg:hidden p-2 rounded-xl bg-[#141418] border border-white/15 text-orange-400 hover:border-orange-500/50"
              >
                {mobileNavOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Hamburger Menu Drawer */}
          {mobileNavOpen && (
            <nav
              aria-label="Mobile Navigation"
              className="lg:hidden pt-2 pb-1 border-t border-white/10 flex flex-col gap-1.5"
            >
              {NAV_LINKS.map((item) => {
                const IconComp = item.icon;
                const isActive =
                  roleView === 'customer' && activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => goToCustomerTab(item.id)}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-extrabold transition-all ${
                      isActive
                        ? 'bg-orange-500/15 text-orange-400 border border-orange-500/40'
                        : 'bg-[#141418] text-stone-300 border border-white/10'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <IconComp className="w-4 h-4 text-orange-400" />
                      <span>{item.label}</span>
                    </span>
                    <ChevronRight className="w-4 h-4 opacity-60" />
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => goToCustomerTab('order', 'table')}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-extrabold bg-[#141418] text-amber-300 border border-amber-400/30"
              >
                <span className="flex items-center gap-2.5">
                  <Calendar className="w-4 h-4 text-amber-400" />
                  <span>Book a Yard Table</span>
                </span>
                <ChevronRight className="w-4 h-4 opacity-60" />
              </button>
            </nav>
          )}

          {/* Subtle Pitch / Demo Mode Role Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/10">
            <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>System View:</span>
            </span>

            <div
              role="tablist"
              aria-label="System View Switcher"
              className="inline-flex p-0.5 rounded-xl bg-[#141418] border border-white/10 gap-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={roleView === 'customer'}
                onClick={() => {
                  setRoleView('customer');
                  setMobileNavOpen(false);
                }}
                className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-lg text-[11px] sm:text-xs font-extrabold transition-all ${
                  roleView === 'customer'
                    ? 'bg-gradient-to-r from-orange-500 to-amber-400 text-zinc-950'
                    : 'text-stone-400 hover:text-amber-300'
                }`}
              >
                <Store className="w-3.5 h-3.5 shrink-0" />
                <span>Customer Site</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={roleView === 'kitchen'}
                onClick={() => {
                  setRoleView('kitchen');
                  setMobileNavOpen(false);
                }}
                className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-lg text-[11px] sm:text-xs font-extrabold transition-all ${
                  roleView === 'kitchen'
                    ? 'bg-gradient-to-r from-orange-500 to-amber-400 text-zinc-950'
                    : 'text-stone-400 hover:text-amber-300'
                }`}
              >
                <ChefHat className="w-3.5 h-3.5 shrink-0" />
                <span>Kitchen Queue</span>
                {ownerMetrics.activeKitchenCount > 0 && (
                  <span className="px-1.5 py-0.2 rounded-full text-[10px] font-black bg-zinc-950 text-orange-400">
                    {ownerMetrics.activeKitchenCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={roleView === 'owner'}
                onClick={() => {
                  setRoleView('owner');
                  setMobileNavOpen(false);
                }}
                className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-lg text-[11px] sm:text-xs font-extrabold transition-all ${
                  roleView === 'owner'
                    ? 'bg-gradient-to-r from-orange-500 to-amber-400 text-zinc-950'
                    : 'text-stone-400 hover:text-amber-300'
                }`}
              >
                <BarChart3 className="w-3.5 h-3.5 shrink-0" />
                <span>Owner Dashboard</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 max-w-sm bg-[#1C1C22] border border-orange-500/50 text-stone-100 px-4 py-3 rounded-xl shadow-2xl shadow-black/70 flex items-center gap-3"
        >
          <Flame className="w-5 h-5 text-orange-400 shrink-0" />
          <p className="text-xs sm:text-sm font-semibold">{toast}</p>
        </div>
      )}

      {/* =====================================================================
          CUSTOMER STOREFRONT VIEWS (Multi-Tab Pages)
         ===================================================================== */}
      {roleView === 'customer' && (
        <div className="flex-1">
          {/* -----------------------------------------------------------------
              TAB 1: HOME PAGE
             ----------------------------------------------------------------- */}
          {activeTab === 'home' && (
            <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-12">
              {/* Hero Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                <div className="lg:col-span-7 space-y-5">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/15 border border-amber-400/40 text-xs font-extrabold text-amber-300">
                    <Flame className="w-3.5 h-3.5 text-orange-400" />
                    <span>
                      Open {EATERY_CONFIG.hoursSummary} • Bruntville
                    </span>
                  </div>

                  <h1 className="text-3xl sm:text-5xl lg:text-[50px] font-black tracking-tight leading-[1.08] text-white">
                    {EATERY_CONFIG.heroHeadline}
                  </h1>

                  <p className="text-sm sm:text-lg text-stone-300 max-w-2xl leading-relaxed">
                    {EATERY_CONFIG.heroSubheadline}
                  </p>

                  {/* Primary Action Buttons */}
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => goToCustomerTab('order', 'checkout')}
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-black bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-400 text-zinc-950 hover:brightness-110 shadow-lg shadow-orange-500/25 transition-all"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>Order Now</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => goToCustomerTab('menu')}
                      className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm sm:text-base font-extrabold bg-[#141418] text-amber-300 border border-amber-400/40 hover:border-amber-400 transition-colors"
                    >
                      <Utensils className="w-4 h-4 text-amber-400" />
                      <span>Full Menu</span>
                    </button>

                    <a
                      href={whatsappDirectUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl text-sm font-bold bg-[#141418] text-stone-200 border border-white/15 hover:border-emerald-400 hover:text-emerald-300 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-emerald-400" />
                      <span>WhatsApp {primaryContact.display}</span>
                    </a>
                  </div>

                  {/* Quick Highlights Strip */}
                  <div className="pt-5 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 max-w-2xl border-t border-white/10">
                    <div className="p-3 rounded-2xl bg-[#141418] border border-white/10">
                      <p className="text-xs font-black text-amber-300">
                        Street Classics
                      </p>
                      <p className="text-[11px] text-stone-400 mt-0.5">
                        BBL Kota R45 • Wings &amp; Chips R60
                      </p>
                    </div>
                    <div className="p-3 rounded-2xl bg-[#141418] border border-white/10">
                      <p className="text-xs font-black text-orange-400">
                        Iplates &amp; Shisanyama
                      </p>
                      <p className="text-[11px] text-stone-400 mt-0.5">
                        Curries from R50 • Meats by weight
                      </p>
                    </div>
                    <div className="p-3 rounded-2xl bg-[#141418] border border-white/10">
                      <p className="text-xs font-black text-emerald-400">
                        Bruntville Spot
                      </p>
                      <p className="text-[11px] text-stone-400 mt-0.5">
                        Black container by Khulakahle pre school
                      </p>
                    </div>
                  </div>
                </div>

                {/* Hero Photo Card with Gold Arch Accent */}
                <div className="lg:col-span-5">
                  <div className="rounded-3xl bg-[#141418] border-2 border-amber-400/50 overflow-hidden shadow-2xl shadow-black/60">
                    <EmberAccentBar />
                    <SmartImage
                      src={EATERY_IMAGES.heroYard}
                      alt="704 Eatery Yard Shisanyama & Wings"
                      fallbackTitle="704 Eatery Yard — Bruntville"
                      fallbackSubtitle="Drop your main grill photo at public/images/hero-yard.jpg"
                      className="w-full h-72 sm:h-96"
                    />
                    <div className="p-4 sm:p-5 flex items-center justify-between gap-3 bg-[#141418]">
                      <div>
                        <p className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                          Today&apos;s Hot Combo
                        </p>
                        <p className="text-sm font-bold text-white mt-0.5">
                          Wings &amp; Chips (R60) + BBL Kota (R45)
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          const wings = menuItems.find(
                            (m) => m.id === 'wings-and-chips'
                          );
                          if (wings) addToCart(wings);
                        }}
                        className="px-3.5 py-2 rounded-xl text-xs font-black bg-amber-400/20 text-amber-300 border border-amber-400/40 hover:bg-amber-400 hover:text-zinc-950 transition-colors shrink-0"
                      >
                        + Wings R60
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* 3 Signature Highlight Cards */}
              <section>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
                  <div>
                    <span className="text-xs font-extrabold uppercase tracking-widest text-amber-300">
                      Straight Off The Grill &amp; Fryer
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-black text-white mt-1">
                      704 Bruntville Favorites
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => goToCustomerTab('menu')}
                    className="self-start sm:self-auto inline-flex items-center gap-1.5 text-xs font-extrabold text-amber-300 hover:text-orange-400"
                  >
                    <span>Explore Full Menu ({menuItems.length} items)</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {menuItems
                    .filter((item) => item.featured)
                    .map((item) => {
                      const variant = resolveMenuVariant(item);
                      return (
                        <article
                          key={item.id}
                          className="rounded-2xl bg-[#141418] border border-white/10 hover:border-amber-400/50 overflow-hidden flex flex-col justify-between transition-all shadow-xl shadow-black/40"
                        >
                          <div>
                            <div className="relative">
                              <SmartImage
                                src={item.image}
                                alt={item.name}
                                fallbackTitle={item.name}
                                fallbackSubtitle={item.description}
                                className="w-full h-52"
                              />
                              {item.badge && (
                                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-black bg-gradient-to-r from-orange-500 to-yellow-400 text-zinc-950 shadow">
                                  {item.badge}
                                </span>
                              )}
                              <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg text-xs font-black bg-black/85 text-amber-300 border border-amber-400/40">
                                {item.pricingType === 'weight'
                                  ? 'Sold by Weight'
                                  : `R${variant.unitPrice}`}
                              </span>
                            </div>

                            <div className="p-5">
                              <div className="flex items-center justify-between text-[11px] font-bold text-amber-300 uppercase tracking-wider">
                                <span>{item.category}</span>
                                <span>{item.tagText}</span>
                              </div>
                              <h3 className="text-lg font-extrabold text-white mt-1">
                                {item.name}
                              </h3>
                              <p className="text-xs sm:text-sm text-stone-400 mt-2 leading-relaxed">
                                {item.description}
                              </p>
                            </div>
                          </div>

                          <div className="px-5 pb-5">
                            <button
                              type="button"
                              disabled={!item.inStock}
                              onClick={() => addToCart(item)}
                              className={`w-full py-3 rounded-xl text-xs sm:text-sm font-black flex items-center justify-center gap-1.5 transition-all ${
                                item.inStock
                                  ? 'bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-400 text-zinc-950 hover:brightness-110'
                                  : 'bg-zinc-800 text-stone-500 cursor-not-allowed'
                              }`}
                            >
                              <Plus className="w-4 h-4" />
                              <span>
                                {item.inStock
                                  ? `Add to Order — R${variant.unitPrice}`
                                  : 'Sold Out Today'}
                              </span>
                            </button>
                          </div>
                        </article>
                      );
                    })}
                </div>
              </section>
            </main>
          )}

          {/* -----------------------------------------------------------------
              TAB 2: FULL MENU PAGE (With Size & Shisanyama Weight Selectors)
             ----------------------------------------------------------------- */}
          {activeTab === 'menu' && (
            <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 pb-28">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-widest text-amber-300">
                    Open {EATERY_CONFIG.hoursSummary} • Bruntville
                  </span>
                  <h1 className="text-2xl sm:text-4xl font-black text-white mt-1">
                    704 Eatery Yard Menu
                  </h1>
                  <p className="text-sm text-stone-400 mt-1">
                    Choose chip sizes (R15 / R20 / R30), Shisanyama weight cuts, Iplates, and
                    fresh sides.
                  </p>
                </div>

                {cartCount > 0 && (
                  <button
                    type="button"
                    onClick={() => goToCustomerTab('order', 'checkout')}
                    className="self-start sm:self-auto px-5 py-2.5 rounded-xl text-xs sm:text-sm font-black bg-gradient-to-r from-orange-500 to-yellow-400 text-zinc-950 inline-flex items-center gap-2 shadow-lg shadow-orange-500/20"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>
                      View Order ({cartCount} • R{cartSubtotal})
                    </span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Category Filter Pills */}
              <div className="flex flex-wrap items-center gap-2 mb-7">
                {menuCategories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedMenuCategory(category)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-all ${
                      selectedMenuCategory === category
                        ? 'bg-gradient-to-r from-orange-500 to-amber-400 text-zinc-950 border-orange-400 shadow-md shadow-orange-500/20'
                        : 'bg-[#141418] text-stone-300 border-white/10 hover:border-amber-400/40 hover:text-amber-300'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              {/* Menu Items Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredMenu.map((item) => {
                  const variant = resolveMenuVariant(item);
                  const inCartItem = cart.find((c) => c.id === variant.cartId);

                  return (
                    <div
                      key={item.id}
                      className={`rounded-2xl bg-[#141418] border overflow-hidden flex flex-col justify-between transition-all ${
                        item.inStock
                          ? 'border-white/10 hover:border-amber-400/50'
                          : 'border-rose-500/30 opacity-75'
                      }`}
                    >
                      <div>
                        <div className="relative">
                          <SmartImage
                            src={item.image}
                            alt={item.name}
                            fallbackTitle={item.name}
                            fallbackSubtitle={item.description}
                            className="w-full h-44"
                          />
                          {!item.inStock ? (
                            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-black bg-rose-600 text-white">
                              Sold Out
                            </span>
                          ) : (
                            item.badge && (
                              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-black bg-amber-400 text-zinc-950">
                                {item.badge}
                              </span>
                            )
                          )}
                          <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg text-xs sm:text-sm font-black bg-black/85 text-amber-300 border border-amber-400/40">
                            {item.pricingType === 'sizes'
                              ? 'R15 / R20 / R30'
                              : item.pricingType === 'weight'
                              ? `Sold by Weight • R${variant.unitPrice}`
                              : `R${item.price}`}
                          </span>
                        </div>

                        <div className="p-5">
                          <div className="flex items-center justify-between text-[11px] font-bold text-amber-300">
                            <span>{item.category}</span>
                            <span className="inline-flex items-center gap-1 text-stone-400">
                              <Clock className="w-3 h-3 text-amber-400" />
                              {item.prepMins}m
                            </span>
                          </div>
                          <h2 className="text-lg font-extrabold text-white mt-1">
                            {item.name}
                          </h2>
                          <p className="text-xs sm:text-sm text-stone-400 mt-2 leading-relaxed">
                            {item.description}
                          </p>

                          {/* Size Selector for Fried Chips (R15 / R20 / R30) */}
                          {item.pricingType === 'sizes' && item.sizeOptions && (
                            <div className="mt-3.5">
                              <span className="block text-[11px] font-bold text-stone-300 mb-1.5">
                                Choose Portion Size:
                              </span>
                              <div className="grid grid-cols-3 gap-1.5">
                                {item.sizeOptions.map((opt) => {
                                  const active =
                                    (selectedOptions[item.id] || 'medium') === opt.id;
                                  return (
                                    <button
                                      key={opt.id}
                                      type="button"
                                      onClick={() =>
                                        setSelectedOptions((prev) => ({
                                          ...prev,
                                          [item.id]: opt.id
                                        }))
                                      }
                                      className={`py-1.5 px-2 rounded-lg text-[11px] font-extrabold border transition-all ${
                                        active
                                          ? 'bg-amber-400 text-zinc-950 border-amber-400'
                                          : 'bg-[#1C1C22] text-stone-300 border-white/10 hover:border-amber-400/40'
                                      }`}
                                    >
                                      {opt.label} • R{opt.price}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          )}

                          {/* Weight Portion Selector for Shisanyama Cuts */}
                          {item.pricingType === 'weight' && item.weightOptions && (
                            <div className="mt-3.5">
                              <span className="block text-[11px] font-bold text-stone-300 mb-1.5">
                                Select Weight Portion (Sold by Weight):
                              </span>
                              <div className="grid grid-cols-2 gap-1.5">
                                {item.weightOptions.map((opt) => {
                                  const active =
                                    (selectedOptions[item.id] ||
                                      item.weightOptions[0].id) === opt.id;
                                  return (
                                    <button
                                      key={opt.id}
                                      type="button"
                                      onClick={() =>
                                        setSelectedOptions((prev) => ({
                                          ...prev,
                                          [item.id]: opt.id
                                        }))
                                      }
                                      className={`py-1.5 px-2 rounded-lg text-[11px] font-extrabold border transition-all ${
                                        active
                                          ? 'bg-amber-400 text-zinc-950 border-amber-400'
                                          : 'bg-[#1C1C22] text-stone-300 border-white/10 hover:border-amber-400/40'
                                      }`}
                                    >
                                      {opt.label}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="px-5 pb-5 pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                        <span className="text-xs font-bold text-amber-300/90">
                          {item.tagText}
                        </span>

                        {!item.inStock ? (
                          <span className="px-3.5 py-2 rounded-xl text-xs font-extrabold bg-rose-500/15 text-rose-300 border border-rose-500/30">
                            Unavailable
                          </span>
                        ) : inCartItem ? (
                          <div className="inline-flex items-center gap-2 bg-[#1C1C22] border border-amber-400/50 rounded-xl p-1">
                            <button
                              type="button"
                              onClick={() => updateCartQty(variant.cartId, -1)}
                              aria-label="Decrease quantity"
                              className="w-7 h-7 rounded-lg bg-zinc-900 text-stone-200 hover:text-orange-400 flex items-center justify-center"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="text-xs font-black px-1.5 text-amber-300">
                              {inCartItem.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateCartQty(variant.cartId, 1)}
                              aria-label="Increase quantity"
                              className="w-7 h-7 rounded-lg bg-amber-400 text-zinc-950 font-black flex items-center justify-center"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => addToCart(item)}
                            className="px-4 py-2 rounded-xl text-xs font-black bg-gradient-to-r from-orange-500 to-yellow-400 text-zinc-950 hover:brightness-110 inline-flex items-center gap-1"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>Add • R{variant.unitPrice}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Sticky Floating Checkout Bar when Cart has items */}
              {cartCount > 0 && (
                <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30 w-[92%] max-w-xl">
                  <div className="rounded-2xl bg-[#1C1C22]/95 backdrop-blur-xl border border-orange-500/60 p-3.5 shadow-2xl shadow-black/80 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-orange-500/20 border border-orange-500/40 text-orange-400 flex items-center justify-center font-black text-sm">
                        {cartCount}
                      </div>
                      <div>
                        <p className="text-xs text-stone-400">Your 704 Order Tray</p>
                        <p className="text-base font-black text-amber-300">
                          R{cartSubtotal}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => goToCustomerTab('order', 'checkout')}
                      className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-black bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-400 text-zinc-950 inline-flex items-center gap-1.5 hover:brightness-110"
                    >
                      <span>Checkout Now</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </main>
          )}

          {/* -----------------------------------------------------------------
              TAB 3: GALLERY PAGE
             ----------------------------------------------------------------- */}
          {activeTab === 'gallery' && (
            <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-widest text-amber-300">
                    Visual Cravings • Bruntville
                  </span>
                  <h1 className="text-2xl sm:text-4xl font-black text-white mt-1">
                    704 Food &amp; Container Yard Gallery
                  </h1>
                  <p className="text-sm text-stone-400 mt-1">
                    Click any photo to view full size, or hit Order This Dish to add it straight to
                    your tray.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {[
                    'All',
                    'Street Classics',
                    'Shisanyama Grill',
                    'Iplates & Sides',
                    'Container Yard'
                  ].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setGalleryCategory(cat)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold border transition-all ${
                        galleryCategory === cat
                          ? 'bg-gradient-to-r from-orange-500 to-amber-400 text-zinc-950 border-orange-400'
                          : 'bg-[#141418] text-stone-300 border-white/10 hover:border-amber-400/40'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredGallery.map((gal) => {
                  const linkedDish = menuItems.find((m) => m.id === gal.menuId);
                  return (
                    <div
                      key={gal.id}
                      className="group rounded-2xl bg-[#141418] border border-white/10 hover:border-amber-400/50 overflow-hidden flex flex-col justify-between transition-all"
                    >
                      <button
                        type="button"
                        onClick={() => setLightboxItem(gal)}
                        className="block w-full text-left overflow-hidden"
                      >
                        <SmartImage
                          src={gal.src}
                          alt={gal.title}
                          fallbackTitle={gal.title}
                          fallbackSubtitle={gal.caption}
                          className="w-full h-60 group-hover:scale-105 transition-transform duration-300"
                        />
                      </button>

                      <div className="p-4 flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-300">
                            {gal.category} • {gal.priceLabel}
                          </span>
                          <h2 className="text-sm font-extrabold text-white truncate mt-0.5">
                            {gal.title}
                          </h2>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            if (linkedDish) addToCart(linkedDish);
                            goToCustomerTab('order', 'checkout');
                          }}
                          className="px-3 py-1.5 rounded-lg text-xs font-black bg-amber-400/15 text-amber-300 border border-amber-400/40 hover:bg-amber-400 hover:text-zinc-950 transition-colors shrink-0"
                        >
                          Order This Dish
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Lightbox Modal */}
              {lightboxItem && (
                <div
                  className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
                  onClick={() => setLightboxItem(null)}
                >
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="w-full max-w-lg rounded-3xl bg-[#141418] border border-amber-400/40 overflow-hidden shadow-2xl"
                  >
                    <div className="relative">
                      <SmartImage
                        src={lightboxItem.src}
                        alt={lightboxItem.title}
                        fallbackTitle={lightboxItem.title}
                        fallbackSubtitle={lightboxItem.caption}
                        className="w-full h-80"
                      />
                      <button
                        type="button"
                        onClick={() => setLightboxItem(null)}
                        aria-label="Close lightbox"
                        className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/85 text-white border border-white/20 flex items-center justify-center hover:border-amber-400"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="p-5 flex items-center justify-between gap-4">
                      <div>
                        <span className="text-xs font-extrabold uppercase text-amber-300">
                          {lightboxItem.category} • {lightboxItem.priceLabel}
                        </span>
                        <h3 className="text-lg font-black text-white">
                          {lightboxItem.title}
                        </h3>
                        <p className="text-xs text-stone-400 mt-1">
                          {lightboxItem.caption}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          const linkedDish = menuItems.find(
                            (m) => m.id === lightboxItem.menuId
                          );
                          setLightboxItem(null);
                          if (linkedDish) addToCart(linkedDish);
                          goToCustomerTab('order', 'checkout');
                        }}
                        className="px-4 py-2.5 rounded-xl text-xs font-black bg-gradient-to-r from-orange-500 to-yellow-400 text-zinc-950 shrink-0"
                      >
                        Order This Dish
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </main>
          )}

          {/* -----------------------------------------------------------------
              TAB 4: VISIT & REVIEWS PAGE (Authentic Bruntville Location & Dual Numbers)
             ----------------------------------------------------------------- */}
          {activeTab === 'visit' && (
            <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-10">
              {/* Location & Hours */}
              <div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-amber-300">
                  Pull Up To The Black Container
                </span>
                <h1 className="text-2xl sm:text-4xl font-black text-white mt-1">
                  Location, Hours &amp; Contact Us
                </h1>

                <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Location & Direct Contact Card */}
                  <div className="lg:col-span-6 rounded-3xl bg-[#141418] border border-white/10 p-6 sm:p-7 flex flex-col justify-between gap-6">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-orange-500 to-yellow-400 text-zinc-950 flex items-center justify-center">
                          <Flame className="w-6 h-6 stroke-[2.5]" />
                        </div>
                        <div>
                          <h2 className="font-black text-xl text-white">
                            {EATERY_CONFIG.name}
                          </h2>
                          <p className="text-xs font-bold text-amber-300">
                            {EATERY_CONFIG.tagline}
                          </p>
                        </div>
                      </div>

                      <div className="p-4 rounded-2xl bg-[#1C1C22] border border-amber-400/30 space-y-2">
                        <p className="text-[11px] font-extrabold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-orange-400" />
                          <span>Address / Location</span>
                        </p>
                        <p className="text-sm sm:text-base font-extrabold text-white">
                          {EATERY_CONFIG.address}
                        </p>
                      </div>

                      {/* Both Contact Numbers with Call & WhatsApp buttons */}
                      <div className="space-y-2.5 pt-1">
                        <p className="text-xs font-extrabold uppercase tracking-wider text-stone-400">
                          Contact Us (Call or WhatsApp)
                        </p>
                        {EATERY_CONFIG.contacts.map((contact) => (
                          <div
                            key={contact.display}
                            className="p-3.5 rounded-2xl bg-[#1C1C22] border border-white/10 flex flex-wrap items-center justify-between gap-3"
                          >
                            <div className="flex items-center gap-2.5">
                              <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                              <div>
                                <p className="text-sm font-black text-white">
                                  {contact.display}
                                </p>
                                <p className="text-[11px] text-stone-400">
                                  {contact.label}
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center gap-2">
                              <a
                                href={`tel:${contact.tel}`}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold bg-zinc-900 border border-white/15 text-stone-100 hover:border-amber-400"
                              >
                                <Phone className="w-3.5 h-3.5 text-amber-400" />
                                <span>Call</span>
                              </a>
                              <a
                                href={`https://wa.me/${
                                  contact.whatsapp
                                }?text=${encodeURIComponent(
                                  `Hi 704 Eatery Yard (${contact.display}), I'd like to place an order!`
                                )}`}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-500 hover:text-zinc-950 transition-colors"
                              >
                                <MessageCircle className="w-3.5 h-3.5" />
                                <span>WhatsApp</span>
                              </a>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => goToCustomerTab('order', 'checkout')}
                        className="px-5 py-3 rounded-xl text-xs sm:text-sm font-black bg-gradient-to-r from-orange-500 to-yellow-400 text-zinc-950"
                      >
                        Order Online Now
                      </button>

                      <button
                        type="button"
                        onClick={() => goToCustomerTab('order', 'table')}
                        className="px-5 py-3 rounded-xl text-xs sm:text-sm font-extrabold bg-[#1C1C22] border border-amber-400/40 text-amber-300 hover:border-amber-400"
                      >
                        Book a Yard Table
                      </button>
                    </div>
                  </div>

                  {/* Trading Hours Card */}
                  <div className="lg:col-span-6 rounded-3xl bg-[#141418] border border-white/10 p-6 sm:p-7">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-base sm:text-lg font-extrabold text-white flex items-center gap-2">
                        <Clock className="w-4 h-4 text-amber-400" />
                        <span>Trading Hours</span>
                      </h2>
                      <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                        {EATERY_CONFIG.hoursSummary}
                      </span>
                    </div>

                    <div className="divide-y divide-white/10 text-xs sm:text-sm">
                      {EATERY_CONFIG.hours.map((row) => {
                        const isToday = row.dayIndex === todayDayIndex;
                        return (
                          <div
                            key={row.day}
                            className={`py-2.5 flex items-center justify-between ${
                              isToday
                                ? 'text-amber-300 font-extrabold'
                                : 'text-stone-300'
                            }`}
                          >
                            <span className="flex items-center gap-2">
                              <span>{row.day}</span>
                              {isToday && (
                                <span className="text-[10px] px-2 py-0.5 rounded-full bg-gradient-to-r from-orange-500 to-yellow-400 text-zinc-950 font-black">
                                  TODAY
                                </span>
                              )}
                            </span>
                            <span>{row.time}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Reviews Grid */}
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <span className="text-xs font-extrabold uppercase tracking-widest text-orange-400">
                      4.9 ★ Rated By Locals
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-black text-white mt-1">
                      What Regulars Say About 704
                    </h2>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {REVIEWS.map((rev) => (
                    <div
                      key={rev.id}
                      className="rounded-2xl bg-[#141418] border border-white/10 p-5 sm:p-6"
                    >
                      <div className="flex items-center gap-1 text-amber-400 mb-3">
                        {Array.from({ length: rev.rating }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="w-4 h-4 fill-amber-400 text-amber-400"
                          />
                        ))}
                      </div>
                      <p className="text-sm text-stone-200 leading-relaxed">
                        &ldquo;{rev.text}&rdquo;
                      </p>
                      <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                        <span className="font-extrabold text-white">{rev.author}</span>
                        <span className="text-orange-400 font-semibold">{rev.dish}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </main>
          )}

          {/* -----------------------------------------------------------------
              TAB 5: ORDER CHECKOUT & BOOK A YARD TABLE PAGE
             ----------------------------------------------------------------- */}
          {activeTab === 'order' && (
            <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-black text-white">
                    Order Food or Reserve a Yard Table
                  </h1>
                  <p className="text-sm text-stone-400 mt-1">
                    Orders appear live in the Kitchen Queue and update Owner Dashboard sales.
                  </p>
                </div>

                {/* Sub-mode Toggle */}
                <div className="inline-flex p-1 rounded-2xl bg-[#141418] border border-white/10 gap-1 self-start sm:self-auto">
                  <button
                    type="button"
                    onClick={() => setOrderSubTab('checkout')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all ${
                      orderSubTab === 'checkout'
                        ? 'bg-gradient-to-r from-orange-500 to-yellow-400 text-zinc-950'
                        : 'text-stone-400 hover:text-amber-300'
                    }`}
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Food Order ({cartCount})</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setOrderSubTab('table')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all ${
                      orderSubTab === 'table'
                        ? 'bg-gradient-to-r from-orange-500 to-yellow-400 text-zinc-950'
                        : 'text-stone-400 hover:text-amber-300'
                    }`}
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book a Yard Table</span>
                  </button>
                </div>
              </div>

              {/* SUB-VIEW A: FOOD ORDER CHECKOUT */}
              {orderSubTab === 'checkout' && (
                <div>
                  {confirmedOrder ? (
                    <div className="rounded-3xl bg-[#141418] border-2 border-orange-500/60 overflow-hidden shadow-2xl">
                      <EmberAccentBar />
                      <div className="p-6 sm:p-8 text-center max-w-xl mx-auto">
                        <div className="w-16 h-16 rounded-2xl bg-orange-500/20 border border-orange-500/40 text-orange-400 flex items-center justify-center mx-auto mb-4">
                          <CheckCircle2 className="w-8 h-8" />
                        </div>
                        <span className="text-xs font-extrabold uppercase tracking-widest text-amber-300">
                          Kitchen Ticket #{confirmedOrder.id}
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-black text-white mt-1">
                          Order Sent To The Grill!
                        </h2>
                        <p className="text-sm text-stone-300 mt-2">
                          Your ticket is now live in the{' '}
                          <button
                            type="button"
                            onClick={() => setRoleView('kitchen')}
                            className="text-orange-400 underline font-bold"
                          >
                            Kitchen Queue
                          </button>{' '}
                          and{' '}
                          <button
                            type="button"
                            onClick={() => setRoleView('owner')}
                            className="text-amber-300 underline font-bold"
                          >
                            Owner Dashboard
                          </button>
                          .
                        </p>

                        <div className="mt-6 rounded-2xl bg-[#1C1C22] border border-white/10 p-5 text-left space-y-3 text-sm">
                          <div className="flex justify-between pb-2 border-b border-white/10">
                            <span className="text-stone-400">Customer</span>
                            <span className="font-bold text-white">
                              {confirmedOrder.customerName} ({confirmedOrder.customerPhone})
                            </span>
                          </div>
                          <div className="flex justify-between pb-2 border-b border-white/10">
                            <span className="text-stone-400">Fulfillment</span>
                            <span className="font-bold text-amber-300">
                              {confirmedOrder.fulfillment} • {confirmedOrder.paymentMethod}
                            </span>
                          </div>
                          <div className="space-y-1.5 pb-2 border-b border-white/10">
                            {confirmedOrder.items.map((line) => (
                              <div key={line.id} className="flex justify-between text-xs">
                                <span className="text-stone-200">
                                  {line.qty}x {line.name}
                                </span>
                                <span className="font-bold text-white">
                                  R{line.qty * line.price}
                                </span>
                              </div>
                            ))}
                          </div>
                          <div className="flex justify-between text-base font-black">
                            <span className="text-white">Total Paid / Due</span>
                            <span className="text-amber-300">R{confirmedOrder.total}</span>
                          </div>
                        </div>

                        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                          <a
                            href={`https://wa.me/${
                              primaryContact.whatsapp
                            }?text=${encodeURIComponent(
                              `Hi 704 Eatery Yard! Order #${confirmedOrder.id} (${
                                confirmedOrder.fulfillment
                              }) for ${confirmedOrder.customerName}: ${confirmedOrder.items
                                .map((i) => `${i.qty}x ${i.name}`)
                                .join(', ')} — Total R${confirmedOrder.total}.`
                            )}`}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-black bg-emerald-500 text-zinc-950 hover:brightness-110"
                          >
                            <MessageCircle className="w-4 h-4" />
                            <span>Send Receipt via WhatsApp ({primaryContact.display})</span>
                          </a>

                          <button
                            type="button"
                            onClick={() => {
                              setConfirmedOrder(null);
                              goToCustomerTab('menu');
                            }}
                            className="px-5 py-3 rounded-xl text-xs sm:text-sm font-extrabold bg-[#1C1C22] text-stone-200 border border-white/15 hover:border-orange-400"
                          >
                            Start Another Order
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                      {/* Left: Editable Cart Items */}
                      <div className="lg:col-span-6 rounded-2xl bg-[#141418] border border-white/10 p-5 sm:p-6 space-y-4">
                        <div className="flex items-center justify-between">
                          <h2 className="text-lg font-extrabold text-white">
                            1. Your Order Tray
                          </h2>
                          <button
                            type="button"
                            onClick={() => goToCustomerTab('menu')}
                            className="text-xs font-extrabold text-orange-400 hover:underline"
                          >
                            + Add More Dishes
                          </button>
                        </div>

                        {cart.length === 0 ? (
                          <div className="py-10 text-center rounded-2xl bg-[#1C1C22] border border-dashed border-white/15 p-4">
                            <Utensils className="w-8 h-8 text-stone-500 mx-auto mb-2" />
                            <p className="text-sm font-bold text-stone-300">
                              Your order tray is empty
                            </p>
                            <p className="text-xs text-stone-400 mt-1">
                              Browse our kotas, wings, and shisa nyama platters to add items.
                            </p>
                            <button
                              type="button"
                              onClick={() => goToCustomerTab('menu')}
                              className="mt-4 px-4 py-2 rounded-xl text-xs font-black bg-gradient-to-r from-orange-500 to-yellow-400 text-zinc-950"
                            >
                              Browse Menu
                            </button>
                          </div>
                        ) : (
                          <div className="space-y-3">
                            {cart.map((item) => (
                              <div
                                key={item.id}
                                className="p-3.5 rounded-xl bg-[#1C1C22] border border-white/10 flex items-center justify-between gap-3"
                              >
                                <div className="min-w-0">
                                  <p className="font-bold text-sm text-white truncate">
                                    {item.name}
                                  </p>
                                  <p className="text-xs text-amber-300 font-bold mt-0.5">
                                    R{item.price} each
                                  </p>
                                </div>

                                <div className="flex items-center gap-2 shrink-0">
                                  <button
                                    type="button"
                                    onClick={() => updateCartQty(item.id, -1)}
                                    aria-label="Decrease quantity"
                                    className="w-7 h-7 rounded-lg bg-zinc-900 border border-white/10 text-stone-200 flex items-center justify-center"
                                  >
                                    <Minus className="w-3.5 h-3.5" />
                                  </button>
                                  <span className="text-xs font-black w-5 text-center text-white">
                                    {item.qty}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => updateCartQty(item.id, 1)}
                                    aria-label="Increase quantity"
                                    className="w-7 h-7 rounded-lg bg-orange-500 text-zinc-950 font-black flex items-center justify-center"
                                  >
                                    <Plus className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => removeFromCart(item.id)}
                                    aria-label="Remove item"
                                    className="p-1.5 text-stone-400 hover:text-rose-400 ml-1"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </div>
                            ))}

                            <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                              <span className="text-sm font-bold text-stone-300">
                                Order Total
                              </span>
                              <span className="text-2xl font-black text-amber-300">
                                R{cartSubtotal}
                              </span>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Right: Customer & Fulfillment Details Form */}
                      <form
                        onSubmit={handlePlaceOrder}
                        noValidate
                        className="lg:col-span-6 rounded-2xl bg-[#141418] border border-white/10 p-5 sm:p-6 space-y-4"
                      >
                        <h2 className="text-lg font-extrabold text-white">
                          2. Collection &amp; Checkout Details
                        </h2>

                        {checkoutError && (
                          <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2">
                            <AlertCircle className="w-4 h-4 shrink-0" />
                            <span>{checkoutError}</span>
                          </div>
                        )}

                        <div>
                          <label className="block text-xs font-bold text-stone-300 mb-1.5">
                            How would you like your food?
                          </label>
                          <div className="grid grid-cols-3 gap-2">
                            {[
                              { label: 'Yard Collection', icon: ShoppingBag },
                              { label: 'Eat-In at Yard', icon: Utensils },
                              { label: 'Local Delivery', icon: Bike }
                            ].map((opt) => {
                              const IconOpt = opt.icon;
                              const active = checkoutForm.fulfillment === opt.label;
                              return (
                                <button
                                  key={opt.label}
                                  type="button"
                                  onClick={() =>
                                    setCheckoutForm({
                                      ...checkoutForm,
                                      fulfillment: opt.label
                                    })
                                  }
                                  className={`p-2.5 rounded-xl border text-center transition-all flex flex-col items-center gap-1 ${
                                    active
                                      ? 'bg-orange-500/20 border-orange-500 text-amber-300 font-extrabold'
                                      : 'bg-[#1C1C22] border-white/10 text-stone-400 hover:border-orange-500/40'
                                  }`}
                                >
                                  <IconOpt className="w-4 h-4 text-orange-400" />
                                  <span className="text-[11px] leading-tight">
                                    {opt.label}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                          <div>
                            <label className="block text-xs font-bold text-stone-300 mb-1">
                              Your Name *
                            </label>
                            <input
                              type="text"
                              placeholder="e.g. Thando Maseko"
                              value={checkoutForm.customerName}
                              onChange={(e) =>
                                setCheckoutForm({
                                  ...checkoutForm,
                                  customerName: e.target.value
                                })
                              }
                              className="w-full px-3.5 py-2.5 rounded-xl bg-[#1C1C22] border border-white/10 text-sm text-white outline-none focus:border-orange-500"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-stone-300 mb-1">
                              Phone / WhatsApp *
                            </label>
                            <input
                              type="tel"
                              placeholder="e.g. 072 881 4029"
                              value={checkoutForm.customerPhone}
                              onChange={(e) =>
                                setCheckoutForm({
                                  ...checkoutForm,
                                  customerPhone: e.target.value
                                })
                              }
                              className="w-full px-3.5 py-2.5 rounded-xl bg-[#1C1C22] border border-white/10 text-sm text-white outline-none focus:border-orange-500"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-stone-300 mb-1">
                            Payment Method
                          </label>
                          <select
                            value={checkoutForm.paymentMethod}
                            onChange={(e) =>
                              setCheckoutForm({
                                ...checkoutForm,
                                paymentMethod: e.target.value
                              })
                            }
                            className="w-full px-3.5 py-2.5 rounded-xl bg-[#1C1C22] border border-white/10 text-sm text-white outline-none focus:border-orange-500"
                          >
                            <option value="Card / Yoco Tap">
                              Card / Yoco Tap at Counter
                            </option>
                            <option value="Cash on Collection">
                              Cash on Collection / Arrival
                            </option>
                            <option value="EFT">Instant EFT</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-stone-300 mb-1">
                            Grill, Weight &amp; Side Notes (Optional)
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. Well-done chuck, extra archer, add steamed bread"
                            value={checkoutForm.notes}
                            onChange={(e) =>
                              setCheckoutForm({ ...checkoutForm, notes: e.target.value })
                            }
                            className="w-full px-3.5 py-2.5 rounded-xl bg-[#1C1C22] border border-white/10 text-sm text-white outline-none focus:border-orange-500"
                          />
                        </div>

                        <button
                          type="submit"
                          className="w-full py-3.5 rounded-xl text-sm font-black bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-400 text-zinc-950 hover:brightness-110 shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2"
                        >
                          <Flame className="w-4 h-4" />
                          <span>Place Order (R{cartSubtotal})</span>
                        </button>
                      </form>
                    </div>
                  )}
                </div>
              )}

              {/* SUB-VIEW B: BOOK A YARD TABLE */}
              {orderSubTab === 'table' && (
                <div className="max-w-2xl mx-auto">
                  {confirmedTable ? (
                    <div className="rounded-3xl bg-[#141418] border-2 border-amber-400/50 p-6 sm:p-8 text-center space-y-4">
                      <div className="w-14 h-14 rounded-2xl bg-amber-400/20 border border-amber-400/40 text-amber-300 flex items-center justify-center mx-auto">
                        <CheckCircle2 className="w-7 h-7" />
                      </div>
                      <span className="text-xs font-extrabold uppercase tracking-widest text-orange-400">
                        Reservation #{confirmedTable.id}
                      </span>
                      <h2 className="text-2xl font-black text-white">
                        Yard Table Reserved!
                      </h2>
                      <p className="text-sm text-stone-300">
                        We&apos;ve reserved a{' '}
                        <span className="text-amber-300 font-bold">
                          {confirmedTable.zone}
                        </span>{' '}
                        table for{' '}
                        <span className="text-white font-bold">
                          {confirmedTable.guests} guests
                        </span>{' '}
                        on {confirmedTable.date} at {confirmedTable.time} under{' '}
                        {confirmedTable.guestName}.
                      </p>
                      <div className="pt-2 flex justify-center gap-3">
                        <button
                          type="button"
                          onClick={() => setConfirmedTable(null)}
                          className="px-5 py-2.5 rounded-xl text-xs font-black bg-gradient-to-r from-orange-500 to-yellow-400 text-zinc-950"
                        >
                          Make Another Reservation
                        </button>
                        <button
                          type="button"
                          onClick={() => goToCustomerTab('menu')}
                          className="px-5 py-2.5 rounded-xl text-xs font-bold bg-[#1C1C22] border border-white/15 text-stone-200"
                        >
                          Pre-Order Platters
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form
                      onSubmit={handleBookTable}
                      noValidate
                      className="rounded-3xl bg-[#141418] border border-white/10 p-6 sm:p-8 space-y-5"
                    >
                      <div>
                        <h2 className="text-xl font-black text-white">
                          Reserve a Table at 704 Eatery Yard
                        </h2>
                        <p className="text-xs sm:text-sm text-stone-400 mt-1">
                          Ideal for group shisa nyama platters, birthdays, and weekend chill
                          sessions.
                        </p>
                      </div>

                      {tableError && (
                        <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2">
                          <AlertCircle className="w-4 h-4 shrink-0" />
                          <span>{tableError}</span>
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                        <div>
                          <label className="block text-xs font-bold text-stone-300 mb-1">
                            Day
                          </label>
                          <select
                            value={tableForm.date}
                            onChange={(e) =>
                              setTableForm({ ...tableForm, date: e.target.value })
                            }
                            className="w-full px-3.5 py-2.5 rounded-xl bg-[#1C1C22] border border-white/10 text-sm text-white outline-none focus:border-orange-500"
                          >
                            <option value="Today">Today</option>
                            <option value="Tomorrow">Tomorrow</option>
                            <option value="This Friday">This Friday</option>
                            <option value="This Saturday">This Saturday</option>
                            <option value="This Sunday">This Sunday</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-stone-300 mb-1">
                            Arrival Time (Open 6am – 7pm)
                          </label>
                          <select
                            value={tableForm.time}
                            onChange={(e) =>
                              setTableForm({ ...tableForm, time: e.target.value })
                            }
                            className="w-full px-3.5 py-2.5 rounded-xl bg-[#1C1C22] border border-white/10 text-sm text-white outline-none focus:border-orange-500"
                          >
                            {[
                              '08:00',
                              '10:00',
                              '12:00',
                              '13:30',
                              '15:00',
                              '17:00',
                              '18:00'
                            ].map((t) => (
                              <option key={t} value={t}>
                                {t}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-stone-300 mb-1">
                            Party Size
                          </label>
                          <select
                            value={tableForm.guests}
                            onChange={(e) =>
                              setTableForm({
                                ...tableForm,
                                guests: Number(e.target.value)
                              })
                            }
                            className="w-full px-3.5 py-2.5 rounded-xl bg-[#1C1C22] border border-white/10 text-sm text-white outline-none focus:border-orange-500"
                          >
                            {[2, 4, 6, 8, 10, 12].map((num) => (
                              <option key={num} value={num}>
                                {num} Guests
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-stone-300 mb-1.5">
                          Seating Zone
                        </label>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          {[
                            'Covered Container Patio',
                            'Open Fire Yard',
                            'VIP Booth'
                          ].map((zone) => (
                            <button
                              key={zone}
                              type="button"
                              onClick={() => setTableForm({ ...tableForm, zone })}
                              className={`py-2.5 px-3 rounded-xl border text-xs font-extrabold transition-all ${
                                tableForm.zone === zone
                                  ? 'bg-orange-500/20 border-orange-500 text-amber-300'
                                  : 'bg-[#1C1C22] border-white/10 text-stone-400 hover:border-orange-500/40'
                              }`}
                            >
                              {zone}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div>
                          <label className="block text-xs font-bold text-stone-300 mb-1">
                            Host Name *
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. Boitumelo Ndlovu"
                            value={tableForm.guestName}
                            onChange={(e) =>
                              setTableForm({ ...tableForm, guestName: e.target.value })
                            }
                            className="w-full px-3.5 py-2.5 rounded-xl bg-[#1C1C22] border border-white/10 text-sm text-white outline-none focus:border-orange-500"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-stone-300 mb-1">
                            Contact Number *
                          </label>
                          <input
                            type="tel"
                            placeholder="e.g. 078 334 9120"
                            value={tableForm.phone}
                            onChange={(e) =>
                              setTableForm({ ...tableForm, phone: e.target.value })
                            }
                            className="w-full px-3.5 py-2.5 rounded-xl bg-[#1C1C22] border border-white/10 text-sm text-white outline-none focus:border-orange-500"
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full py-3.5 rounded-xl text-sm font-black bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-400 text-zinc-950 hover:brightness-110 shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2"
                      >
                        <Calendar className="w-4 h-4" />
                        <span>Confirm Yard Table</span>
                      </button>
                    </form>
                  )}
                </div>
              )}
            </main>
          )}
        </div>
      )}

      {/* =====================================================================
          ROLE 2: KITCHEN DISPLAY SYSTEM (LIVE ORDER QUEUE)
         ===================================================================== */}
      {roleView === 'kitchen' && (
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-orange-400">
                <ChefHat className="w-4 h-4" />
                <span>Live Grill &amp; Kota Prep Tickets</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-white mt-1">
                704 Kitchen Queue (KDS)
              </h1>
              <p className="text-sm text-stone-400 mt-1">
                Orders placed on the Customer Site appear here instantly. Advance ticket status
                with one tap.
              </p>
            </div>

            <div className="flex items-center gap-3 text-xs font-bold">
              <span className="px-3 py-1.5 rounded-xl bg-orange-500/15 text-orange-300 border border-orange-500/35">
                New: {orders.filter((o) => o.status === 'New Order').length}
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-yellow-400/15 text-yellow-300 border border-yellow-400/35">
                On Grill: {orders.filter((o) => o.status === 'On The Grill').length}
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-emerald-500/15 text-emerald-300 border border-emerald-500/35">
                Ready: {orders.filter((o) => o.status === 'Ready for Pickup').length}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {orders.map((order) => (
              <div
                key={order.id}
                className="rounded-2xl bg-[#141418] border border-white/10 p-5 flex flex-col justify-between gap-4 shadow-xl shadow-black/40"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-xs font-mono font-black text-amber-300">
                        #{order.id} • {order.placedAt}
                      </span>
                      <h2 className="text-lg font-extrabold text-white mt-0.5">
                        {order.customerName}
                      </h2>
                      <p className="text-xs text-stone-400">
                        {order.fulfillment} • {order.customerPhone}
                      </p>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold border shrink-0 ${getOrderStatusBadge(
                        order.status
                      )}`}
                    >
                      {order.status}
                    </span>
                  </div>

                  {/* Itemized Prep List */}
                  <div className="rounded-xl bg-[#1C1C22] border border-white/10 p-3.5 space-y-2">
                    {order.items.map((line) => (
                      <div
                        key={line.id}
                        className="flex items-center justify-between text-xs sm:text-sm"
                      >
                        <span className="font-bold text-stone-100">
                          <span className="text-orange-400 font-black mr-1.5">
                            {line.qty}×
                          </span>
                          {line.name}
                        </span>
                        <span className="text-stone-400 font-semibold">
                          R{line.qty * line.price}
                        </span>
                      </div>
                    ))}
                  </div>

                  {order.notes && (
                    <p className="text-xs text-amber-300/90 bg-amber-400/10 border border-amber-400/25 rounded-lg px-3 py-2">
                      Prep Note: {order.notes}
                    </p>
                  )}
                </div>

                {/* One-Click Status Progression */}
                <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                  <span className="text-sm font-black text-white">R{order.total}</span>

                  <div className="flex items-center gap-1.5">
                    {order.status === 'New Order' && (
                      <button
                        type="button"
                        onClick={() => advanceOrderStatus(order.id, 'On The Grill')}
                        className="px-3.5 py-2 rounded-xl text-xs font-black bg-gradient-to-r from-orange-500 to-yellow-400 text-zinc-950"
                      >
                        Start On Grill →
                      </button>
                    )}
                    {order.status === 'On The Grill' && (
                      <button
                        type="button"
                        onClick={() =>
                          advanceOrderStatus(order.id, 'Ready for Pickup')
                        }
                        className="px-3.5 py-2 rounded-xl text-xs font-black bg-emerald-400 text-zinc-950"
                      >
                        Mark Ready ✓
                      </button>
                    )}
                    {order.status === 'Ready for Pickup' && (
                      <button
                        type="button"
                        onClick={() => advanceOrderStatus(order.id, 'Completed')}
                        className="px-3.5 py-2 rounded-xl text-xs font-bold bg-[#1C1C22] border border-white/15 text-stone-200 hover:border-emerald-400"
                      >
                        Handed Over
                      </button>
                    )}
                    {order.status === 'Completed' && (
                      <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" /> Served
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      )}

      {/* =====================================================================
          ROLE 3: OWNER DASHBOARD (SALES KPIs & LIVE STOCK TOGGLES)
         ===================================================================== */}
      {roleView === 'owner' && (
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-orange-400">
              <BarChart3 className="w-4 h-4" />
              <span>Real-Time Stall Revenue &amp; Inventory Control</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white mt-1">
              704 Owner Dashboard
            </h1>
            <p className="text-sm text-stone-400 mt-1">
              Track ZAR sales, table bookings, top sellers, and toggle dishes Sold Out live.
            </p>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-2xl bg-[#141418] border border-white/10 p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-stone-400">Today&apos;s Sales</span>
                <div className="p-2 rounded-lg bg-orange-500/15 text-orange-400">
                  <DollarSign className="w-4 h-4" />
                </div>
              </div>
              <p className="text-2xl sm:text-3xl font-black text-amber-300 mt-3">
                R{ownerMetrics.totalRevenue}
              </p>
              <p className="text-xs text-emerald-400 font-semibold mt-1 flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" />
                Live synced with orders
              </p>
            </div>

            <div className="rounded-2xl bg-[#141418] border border-white/10 p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-stone-400">Total Orders</span>
                <div className="p-2 rounded-lg bg-orange-500/15 text-orange-400">
                  <ShoppingBag className="w-4 h-4" />
                </div>
              </div>
              <p className="text-2xl sm:text-3xl font-black text-white mt-3">
                {ownerMetrics.totalOrders}
              </p>
              <p className="text-xs text-stone-400 mt-1">
                {ownerMetrics.activeKitchenCount} active on grill
              </p>
            </div>

            <div className="rounded-2xl bg-[#141418] border border-white/10 p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-stone-400">Avg Basket Size</span>
                <div className="p-2 rounded-lg bg-amber-400/15 text-amber-300">
                  <Award className="w-4 h-4" />
                </div>
              </div>
              <p className="text-2xl sm:text-3xl font-black text-white mt-3">
                R{ownerMetrics.avgBasket}
              </p>
              <p className="text-xs text-stone-400 mt-1">Peak window: 13:00 – 19:30</p>
            </div>

            <div className="rounded-2xl bg-[#141418] border border-white/10 p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-stone-400">
                  Yard Tables Booked
                </span>
                <div className="p-2 rounded-lg bg-emerald-500/15 text-emerald-400">
                  <Users className="w-4 h-4" />
                </div>
              </div>
              <p className="text-2xl sm:text-3xl font-black text-white mt-3">
                {ownerMetrics.tablesCount}
              </p>
              <p className="text-xs text-stone-400 mt-1">Pergola &amp; Fire Yard zones</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Top-Selling Menu Items */}
            <div className="lg:col-span-5 rounded-2xl bg-[#141418] border border-white/10 p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base sm:text-lg font-extrabold text-white">
                    Top-Selling Dishes
                  </h2>
                  <p className="text-xs text-stone-400">Ranked by ZAR revenue today</p>
                </div>
                <Flame className="w-5 h-5 text-orange-400" />
              </div>

              <div className="space-y-3.5">
                {ownerMetrics.topSellers.map((dish) => {
                  const pct =
                    ownerMetrics.totalRevenue > 0
                      ? Math.round((dish.revenue / ownerMetrics.totalRevenue) * 100)
                      : 0;
                  return (
                    <div key={dish.name} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs sm:text-sm">
                        <span className="font-bold text-stone-100 truncate pr-2">
                          {dish.name}{' '}
                          <span className="text-stone-400 font-normal">
                            ({dish.qty} sold)
                          </span>
                        </span>
                        <span className="font-black text-amber-300 shrink-0">
                          R{dish.revenue}
                        </span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-[#1C1C22] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-orange-500 to-yellow-400"
                          style={{ width: `${Math.max(pct, 8)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Upcoming Table Reservations List */}
              <div className="pt-4 border-t border-white/10">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-amber-300 mb-2.5">
                  Yard Table Reservations
                </h3>
                <div className="space-y-2">
                  {tableBookings.map((tbl) => (
                    <div
                      key={tbl.id}
                      className="p-2.5 rounded-xl bg-[#1C1C22] border border-white/10 flex items-center justify-between text-xs"
                    >
                      <div>
                        <span className="font-bold text-white">{tbl.guestName}</span>
                        <span className="text-stone-400 ml-1.5">
                          ({tbl.guests} guests • {tbl.zone})
                        </span>
                      </div>
                      <span className="font-extrabold text-orange-400">
                        {tbl.date} {tbl.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Live Stock / Sold-Out Toggle Control */}
            <div className="lg:col-span-7 rounded-2xl bg-[#141418] border border-white/10 p-5 sm:p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-base sm:text-lg font-extrabold text-white">
                    Live Menu Availability Control
                  </h2>
                  <p className="text-xs text-stone-400">
                    Toggle any item Sold Out—it updates the Customer Menu immediately.
                  </p>
                </div>
                <SlidersHorizontal className="w-5 h-5 text-orange-400" />
              </div>

              <div className="divide-y divide-white/10">
                {menuItems.map((item) => (
                  <div
                    key={item.id}
                    className="py-3 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-white truncate">{item.name}</p>
                      <p className="text-xs text-stone-400">
                        {item.category} •{' '}
                        <span className="text-amber-300 font-bold">
                          {item.pricingType === 'sizes'
                            ? 'R15 / R20 / R30'
                            : item.pricingType === 'weight'
                            ? 'Sold by Weight'
                            : `R${item.price}`}
                        </span>
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleItemStock(item.id)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold border transition-all shrink-0 ${
                        item.inStock
                          ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/25'
                          : 'bg-rose-500/20 text-rose-300 border-rose-500/40 hover:bg-rose-500/30'
                      }`}
                    >
                      {item.inStock ? 'In Stock' : 'Sold Out'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      )}

      <EmberAccentBar />
    </div>
  );
}