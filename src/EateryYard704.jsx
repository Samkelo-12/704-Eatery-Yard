import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Flame,
  Utensils,
  ShoppingBag,
  Clock,
  MapPin,
  Phone,
  Plus,
  Minus,
  Trash2,
  CheckCircle2,
  ChevronRight,
  Menu,
  X,
  Sparkles,
  BarChart3,
  ChefHat,
  Store,
  AlertCircle,
  TrendingUp,
  DollarSign,
  SlidersHorizontal,
  Award,
  Home,
  Image as ImageIcon,
  Check,
  Bike,
  Lock,
  LogOut,
  Search,
  Download,
  ClipboardList,
  ArrowDown
} from 'lucide-react';
import { supabase } from './lib/supabase';
import { jsPDF } from 'jspdf';

// ============================================================================
// 1. SHOP CONFIG & LOCAL PHOTO SLOTS
// ============================================================================
const EATERY_CONFIG = {
  name: '704 Eatery Yard',
  tagline: 'Street Classics • Iplate • Shisanyama',
  heroEyebrow: 'BRUNTVILLE • BLACK CONTAINER BY KHULAKAHLE PRE SCHOOL',
  heroHeadline: '704 Eatery Yard',
  heroSubheadline:
    'Flame-grilled Shisanyama sold by weight, slow-simmered Beef & Chicken Curry Iplates, and fresh R45 BBL Kotas—served hot daily from 6am to 7pm.',
  address: 'Black container by Khulakahle pre school in Bruntville',
  contacts: [
    {
      label: 'Primary Line',
      display: '073 100 7357',
      tel: '+27731007357'
    },
    {
      label: 'Secondary Line',
      display: '072 448 0730',
      tel: '+27724480730'
    }
  ],
  hoursSummary: '6am – 7pm (Daily)',
  prepTimeText: '10–20 mins'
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

function formatOrderRow(row) {
  const created = row.created_at ? new Date(row.created_at) : new Date();
  const timeStr = `${String(created.getHours()).padStart(2, '0')}:${String(
    created.getMinutes()
  ).padStart(2, '0')}`;
  const dateStr = created.toLocaleDateString('en-ZA');

  return {
    id: row.order_number ? `704-${row.order_number}` : row.id,
    rawId: row.id,
    customerName: row.customer_name,
    customerPhone: row.customer_phone,
    fulfillment: row.order_type || 'Yard Collection',
    paymentMethod: row.payment_method || 'Cash / Card at Container',
    notes: row.notes || '',
    items: Array.isArray(row.items) ? row.items : [],
    total: Number(row.total_amount || 0),
    status: row.status || 'New Order',
    placedAt: timeStr,
    placedDate: dateStr
  };
}
function generateReceiptPdfDoc(order) {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: [80, 190]
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  let y = 12;

  // Header
  doc.setFillColor(24, 24, 27);
  doc.rect(0, 0, pageWidth, 24, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('704 EATERY YARD', pageWidth / 2, 10, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(253, 230, 138);
  doc.text('Street Classics • Iplate • Shisanyama', pageWidth / 2, 15.5, {
    align: 'center'
  });
  doc.setTextColor(214, 211, 209);
  doc.text('Black container by Khulakahle pre school, Bruntville', pageWidth / 2, 20, {
    align: 'center'
  });

  y = 31;
  doc.setTextColor(24, 24, 27);
  doc.setFontSize(8.5);
  doc.setFont('helvetica', 'bold');
  doc.text(`ORDER TICKET: #${order.id}`, 6, y);

  y += 5;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(87, 83, 78);
  doc.text(`Date & Time: ${order.placedDate || ''} ${order.placedAt || ''}`, 6, y);

  y += 4.5;
  doc.text(`Status: ${order.status}`, 6, y);

  y += 4.5;
  doc.text(`Customer: ${order.customerName}`, 6, y);

  y += 4.5;
  doc.text(`Phone: ${order.customerPhone}`, 6, y);

  y += 4.5;
  doc.text(`Fulfillment: ${order.fulfillment}`, 6, y);

  // Divider
  y += 4;
  doc.setDrawColor(214, 211, 209);
  doc.line(6, y, pageWidth - 6, y);

  // Items Header
  y += 5;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(24, 24, 27);
  doc.text('ITEM', 6, y);
  doc.text('AMOUNT', pageWidth - 6, y, { align: 'right' });

  y += 4.5;
  doc.setFont('helvetica', 'normal');

  order.items.forEach((item) => {
    const lineTotal = Number(item.qty) * Number(item.price);
    const label = `${item.qty}x ${item.name}`;
    const wrappedLabel = doc.splitTextToSize(label, 48);

    doc.text(wrappedLabel, 6, y);
    doc.setFont('helvetica', 'bold');
    doc.text(`R${lineTotal}`, pageWidth - 6, y, { align: 'right' });
    doc.setFont('helvetica', 'normal');

    y += wrappedLabel.length * 4 + 1.5;
  });

  // Divider
  doc.line(6, y, pageWidth - 6, y);
  y += 6;

  // Total
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(194, 65, 12);
  doc.text('TOTAL PAID / DUE', 6, y);
  doc.text(`R${order.total}`, pageWidth - 6, y, { align: 'right' });

  // Optional Notes
  if (order.notes) {
    y += 6;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(87, 83, 78);
    const wrappedNotes = doc.splitTextToSize(`Notes: ${order.notes}`, pageWidth - 12);
    doc.text(wrappedNotes, 6, y);
    y += wrappedNotes.length * 3.8;
  }

  // Footer
  y += 7;
  doc.setDrawColor(214, 211, 209);
  doc.line(6, y, pageWidth - 6, y);
  y += 5;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(24, 24, 27);
  doc.text('Thank you for ordering at 704 Eatery Yard! See you again soon!', pageWidth / 2, y, {
    align: 'center'
  });
  y += 4;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(120, 113, 108);
  doc.text('073 100 7357 • 072 448 0730', pageWidth / 2, y, {
    align: 'center'
  });

  return doc;
}

function downloadOrderReceipt(order) {
  const doc = generateReceiptPdfDoc(order);
  doc.save(`704-eatery-yard-receipt-${order.id}.pdf`);
}
// ============================================================================
// REUSABLE IMAGE COMPONENT (LIGHT EDITORIAL FALLBACK)
// ============================================================================
function SmartImage({
  src,
  alt,
  fallbackTitle,
  fallbackSubtitle,
  darkOverlay = false,
  className = 'w-full h-56'
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`relative overflow-hidden flex flex-col items-center justify-center text-center p-6 select-none ${
          darkOverlay
            ? 'bg-gradient-to-br from-stone-800 via-stone-900 to-zinc-950 text-white'
            : 'bg-gradient-to-br from-[#F1ECE2] via-[#EAE3D5] to-[#E2D9C8] border-b border-stone-200/80 text-stone-900'
        } ${className}`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'radial-gradient(circle at 50% 30%, rgba(194, 65, 12, 0.22), transparent 68%)'
          }}
        />
        {!darkOverlay && (
          <div className="relative z-10 flex flex-col items-center max-w-[240px]">
            <div className="w-11 h-11 rounded-2xl bg-white border border-stone-200 text-orange-700 flex items-center justify-center mb-2.5 shadow-sm">
              <Flame className="w-5 h-5" />
            </div>
            <p className="text-sm font-bold text-stone-900 leading-snug">
              {fallbackTitle || alt}
            </p>
            {fallbackSubtitle && (
              <p className="text-[11px] text-stone-600 mt-1 line-clamp-2 leading-snug">
                {fallbackSubtitle}
              </p>
            )}
            {src && (
              <span className="mt-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-white/80 text-stone-700 border border-stone-300">
                {src}
              </span>
            )}
          </div>
        )}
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

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export default function EateryYard704() {
  // 'customer' | 'staff_login' | 'kitchen' | 'owner'
  const [roleView, setRoleView] = useState('customer');
  // 'home' | 'menu' | 'gallery' | 'track' | 'order'
  const [activeTab, setActiveTab] = useState('home');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const headerRef = useRef(null);
  const homeSectionRef = useRef(null);
  const menuSectionRef = useRef(null);
  const gallerySectionRef = useRef(null);
  const trackSectionRef = useRef(null);
  const orderSectionRef = useRef(null);

  // Supabase Staff Auth state
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  // Live Menu Items state synced with Supabase `menu_items`
  const [menuItems, setMenuItems] = useState(INITIAL_MENU_ITEMS);
  const [selectedMenuCategory, setSelectedMenuCategory] = useState('All');

  const [selectedOptions, setSelectedOptions] = useState({
    'fried-chips': 'medium',
    'shisanyama-chuck': 'r80',
    'shisanyama-short-rib': 'r80',
    'shisanyama-brisket': 'r80',
    'shisanyama-wors': 'r50'
  });

  const [galleryCategory, setGalleryCategory] = useState('All');
  const [lightboxItem, setLightboxItem] = useState(null);

  const [cart, setCart] = useState([]);

  // Staff-only full order list
  const [orders, setOrders] = useState([]);
  const [submittingOrder, setSubmittingOrder] = useState(false);

  // Customer-only isolated order lookup state (either ticket OR phone, or both)
  const [trackTicket, setTrackTicket] = useState('');
  const [trackPhone, setTrackPhone] = useState('');
  const [trackError, setTrackError] = useState('');
  const [trackingLoading, setTrackingLoading] = useState(false);
  const [myTrackedOrders, setMyTrackedOrders] = useState([]);

  const [checkoutForm, setCheckoutForm] = useState({
    customerName: '',
    customerPhone: '',
    fulfillment: 'Yard Collection',
    paymentMethod: 'Card / Yoco Tap',
    notes: ''
  });
  const [checkoutError, setCheckoutError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const [toast, setToast] = useState(null);
  const triggerToast = (message) => {
    setToast(message);
    setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 3200);
  };

  // Start at top on initial page load
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const params = new URLSearchParams(window.location.search);
    if (params.get('staff') === '1') {
      setRoleView('staff_login');
    }
  }, []);

  // --- AUTH SESSION LISTENER ---
  useEffect(() => {
    let mounted = true;
    supabase.auth.getSession().then(({ data }) => {
      if (mounted) {
        setSession(data?.session ?? null);
        setAuthLoading(false);
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (mounted) setSession(nextSession);
    });

    return () => {
      mounted = false;
      listener?.subscription?.unsubscribe();
    };
  }, []);

  // --- INITIAL MENU LOAD & REALTIME SUBSCRIPTION ---
  useEffect(() => {
    let active = true;

    async function loadMenu() {
      const { data: dbMenu } = await supabase.from('menu_items').select('*');
      if (!active || !dbMenu || dbMenu.length === 0) return;

      setMenuItems((prev) =>
        prev.map((localItem) => {
          const match = dbMenu.find(
            (r) =>
              r.name?.toLowerCase() === localItem.name.toLowerCase() ||
              r.id === localItem.id
          );
          return match ? { ...localItem, inStock: Boolean(match.in_stock) } : localItem;
        })
      );
    }

    loadMenu();

    const menuChannel = supabase
      .channel('eatery-704-menu')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'menu_items' },
        (payload) => {
          const updatedRow = payload.new;
          if (!updatedRow) return;
          setMenuItems((prev) =>
            prev.map((item) =>
              item.name?.toLowerCase() === updatedRow.name?.toLowerCase() ||
              item.id === updatedRow.id
                ? { ...item, inStock: Boolean(updatedRow.in_stock) }
                : item
            )
          );
        }
      )
      .subscribe();

    return () => {
      active = false;
      supabase.removeChannel(menuChannel);
    };
  }, []);

  // Load full orders and subscribe ONLY for signed-in staff
  useEffect(() => {
    if (!session) {
      setOrders([]);
      return;
    }

    let active = true;

    async function loadStaffOrders() {
      const { data: dbOrders } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });

      if (active && dbOrders) {
        setOrders(dbOrders.map(formatOrderRow));
      }
    }

    loadStaffOrders();

    const ordersChannel = supabase
      .channel('eatery-704-staff-orders')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'orders' },
        (payload) => {
          if (!payload.new) return;
          const formatted = formatOrderRow(payload.new);
          setOrders((prev) =>
            prev.some((o) => o.rawId === formatted.rawId)
              ? prev
              : [formatted, ...prev]
          );
        }
      )
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'orders' },
        (payload) => {
          if (!payload.new) return;
          const formatted = formatOrderRow(payload.new);
          setOrders((prev) =>
            prev.map((o) => (o.rawId === formatted.rawId ? formatted : o))
          );
        }
      )
      .subscribe();

    return () => {
      active = false;
      supabase.removeChannel(ordersChannel);
    };
  }, [session]);

  const scrollToSection = (tab) => {
    const refs = {
      home: homeSectionRef,
      menu: menuSectionRef,
      gallery: gallerySectionRef,
      track: trackSectionRef,
      order: orderSectionRef
    };
    const target = refs[tab]?.current;
    if (!target) return;
    const headerHeight = headerRef.current ? headerRef.current.offsetHeight + 16 : 84;
    const top = target.getBoundingClientRect().top + window.scrollY - headerHeight;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  };

  const goToCustomerTab = (tab) => {
    const wasCustomer = roleView === 'customer';
    setRoleView('customer');
    setActiveTab(tab);
    setMobileNavOpen(false);
    if (wasCustomer) {
      scrollToSection(tab);
    } else {
      requestAnimationFrame(() => scrollToSection(tab));
    }
  };

  // --- STAFF LOGIN / LOGOUT ---
  const handleStaffLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setLoggingIn(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: loginForm.email.trim(),
      password: loginForm.password
    });
    setLoggingIn(false);
    if (error) {
      setLoginError(error.message);
    } else {
      setLoginForm({ email: '', password: '' });
      setRoleView('kitchen');
      triggerToast('Signed in to 704 staff workspace.');
    }
  };

  const handleStaffLogout = async () => {
    await supabase.auth.signOut();
    setRoleView('customer');
    triggerToast('Signed out of staff workspace.');
  };

  const openStaffArea = (targetView = 'kitchen') => {
    setMobileNavOpen(false);
    setRoleView(session ? targetView : 'staff_login');
    window.scrollTo({ top: 0, behavior: 'smooth' });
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

  // --- PLACE FOOD ORDER (SUPABASE INSERT) ---
  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (cart.length === 0) {
      setCheckoutError('Your order tray is empty. Add a kota or grill platter first.');
      return;
    }
    if (!checkoutForm.customerName.trim()) {
      setCheckoutError('Please enter your name for the order.');
      return;
    }
    if (!checkoutForm.customerPhone.trim()) {
      setCheckoutError('Please enter your phone number so you can track this order.');
      return;
    }

    setCheckoutError('');
    setSubmittingOrder(true);

    const orderId = crypto.randomUUID();
    const createdAtIso = new Date().toISOString();

    const payload = {
      id: orderId,
      customer_name: checkoutForm.customerName.trim(),
      customer_phone: checkoutForm.customerPhone.trim(),
      order_type: checkoutForm.fulfillment,
      items: cart,
      total_amount: cartSubtotal,
      notes: [checkoutForm.paymentMethod, checkoutForm.notes.trim()]
        .filter(Boolean)
        .join(' • '),
      status: 'New Order',
      created_at: createdAtIso
    };

    const { error } = await supabase.from('orders').insert(payload);

    setSubmittingOrder(false);

    if (error) {
      setCheckoutError(`Could not save order: ${error.message}`);
      return;
    }

    // Fetch formatted order back via RPC so the sequential 704-xx ticket number displays
    const { data: lookedUp } = await supabase.rpc('lookup_customer_order', {
      p_ticket: orderId,
      p_phone: checkoutForm.customerPhone.trim()
    });

    const formatted =
      lookedUp && lookedUp.length > 0
        ? formatOrderRow(lookedUp[0])
        : formatOrderRow(payload);

    setConfirmedOrder(formatted);
    setTrackTicket(String(formatted.id));
    setTrackPhone(checkoutForm.customerPhone.trim());
    setMyTrackedOrders([formatted]);
    setTrackError('');
    setCart([]);
    triggerToast(`Order #${formatted.id} placed!`);
  };

  // --- CUSTOMER ORDER LOOKUP (EITHER ORDER NUMBER OR PHONE NUMBER) ---
  const handleLookupOrder = async (e) => {
    e.preventDefault();
    setTrackError('');

    const ticketVal = trackTicket.trim();
    const phoneVal = trackPhone.trim();

    if (!ticketVal && !phoneVal) {
      setTrackError('Enter either your Order Number or your Phone Number.');
      return;
    }

    setTrackingLoading(true);
    const { data, error } = await supabase.rpc('lookup_customer_order', {
      p_ticket: ticketVal,
      p_phone: phoneVal
    });
    setTrackingLoading(false);

    if (error) {
      setTrackError(`Could not check order status: ${error.message}`);
      return;
    }

    const matched = (data || []).map(formatOrderRow);
    setMyTrackedOrders(matched);
    if (matched.length === 0) {
      setTrackError('No matching order found for that entry.');
    }
  };

  // --- KITCHEN QUEUE & OWNER DASHBOARD ACTIONS (SUPABASE UPDATES) ---
  const advanceOrderStatus = async (order, nextStatus) => {
    const prevOrders = orders;
    setOrders((prev) =>
      prev.map((o) => (o.rawId === order.rawId ? { ...o, status: nextStatus } : o))
    );

    const { error } = await supabase
      .from('orders')
      .update({ status: nextStatus })
      .eq('id', order.rawId);

    if (error) {
      setOrders(prevOrders);
      triggerToast(`Failed to update status: ${error.message}`);
    } else {
      triggerToast(`Ticket #${order.id} updated to "${nextStatus}"`);
    }
  };

  const toggleItemStock = async (item) => {
    const nextInStock = !item.inStock;
    const prevMenu = menuItems;
    setMenuItems((prev) =>
      prev.map((m) => (m.id === item.id ? { ...m, inStock: nextInStock } : m))
    );

    const { data: existingRows, error: lookupError } = await supabase
      .from('menu_items')
      .select('id')
      .eq('name', item.name)
      .limit(1);

    if (lookupError) {
      setMenuItems(prevMenu);
      triggerToast(`Could not update stock: ${lookupError.message}`);
      return;
    }

    const writeResult =
      existingRows && existingRows.length > 0
        ? await supabase
            .from('menu_items')
            .update({ in_stock: nextInStock })
            .eq('id', existingRows[0].id)
        : await supabase.from('menu_items').insert({
            name: item.name,
            category: item.category,
            description: item.description,
            base_price: item.price,
            pricing_type: item.pricingType === 'sizes' ? 'portion' : item.pricingType,
            in_stock: nextInStock
          });

    if (writeResult.error) {
      setMenuItems(prevMenu);
      triggerToast(`Could not update stock: ${writeResult.error.message}`);
      return;
    }

    triggerToast(`${item.name} marked ${nextInStock ? 'In Stock' : 'Sold Out'}`);
  };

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

  const ownerMetrics = useMemo(() => {
    const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
    const activeKitchenCount = orders.filter(
      (o) => o.status === 'New Order' || o.status === 'On The Grill'
    ).length;
    const avgBasket =
      orders.length > 0 ? Math.round(totalRevenue / orders.length) : 0;
    const inStockCount = menuItems.filter((item) => item.inStock).length;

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
      inStockCount,
      topSellers
    };
  }, [orders, menuItems]);

  const NAV_LINKS = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'menu', label: 'Menu', icon: Utensils },
    { id: 'gallery', label: 'Gallery', icon: ImageIcon },
    { id: 'track', label: 'Track Order', icon: ClipboardList }
  ];

  const getOrderStatusBadge = (status) => {
    switch (status) {
      case 'New Order':
        return 'bg-orange-50 text-orange-700 border-orange-200';
      case 'On The Grill':
        return 'bg-amber-50 text-amber-800 border-amber-300';
      case 'Ready for Pickup':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Completed':
        return 'bg-stone-100 text-stone-700 border-stone-300';
      default:
        return 'bg-stone-100 text-stone-700 border-stone-200';
    }
  };

  const isStaffView =
    roleView === 'staff_login' || roleView === 'kitchen' || roleView === 'owner';

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F6F1] text-stone-900 font-sans antialiased selection:bg-orange-600 selection:text-white">
      {/* STICKY EDITORIAL TOP NAVIGATION HEADER */}
      <header
        ref={headerRef}
        className="sticky top-0 z-40 bg-[#F8F6F1]/95 backdrop-blur-md border-b border-stone-200/90"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3.5 flex flex-col gap-2.5">
          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => goToCustomerTab('home')}
              className="flex items-center gap-2.5 text-left group shrink-0"
            >
              <span className="font-serif font-bold text-lg sm:text-xl tracking-tight text-stone-900 group-hover:text-orange-700 transition-colors">
                {EATERY_CONFIG.name}
              </span>
              <span className="hidden md:inline-block text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-stone-200/80 text-stone-700">
                Bruntville
              </span>
            </button>

            <nav
              aria-label="Primary Storefront Navigation"
              className="hidden lg:flex items-center gap-7"
            >
              {NAV_LINKS.map((item) => {
                const isActive = roleView === 'customer' && activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => goToCustomerTab(item.id)}
                    className={`py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] border-b-2 transition-all ${
                      isActive
                        ? 'text-stone-950 border-stone-900'
                        : 'text-stone-500 hover:text-stone-900 border-transparent'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => goToCustomerTab('order')}
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-lg text-xs font-bold tracking-wide bg-[#18181B] text-white hover:bg-stone-800 shadow-sm transition-all"
              >
                <span>Order Now</span>
                {cartCount > 0 && (
                  <span className="px-1.5 py-0.5 rounded bg-orange-600 text-white text-[10px] font-extrabold">
                    {cartCount} • R{cartSubtotal}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => setMobileNavOpen((prev) => !prev)}
                aria-label={mobileNavOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileNavOpen}
                className="lg:hidden p-2 rounded-lg bg-white border border-stone-200 text-stone-800 hover:border-stone-400"
              >
                {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {mobileNavOpen && (
            <nav
              aria-label="Mobile Navigation"
              className="lg:hidden pt-2.5 pb-1 border-t border-stone-200 flex flex-col gap-1.5"
            >
              {NAV_LINKS.map((item) => {
                const IconComp = item.icon;
                const isActive = roleView === 'customer' && activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => goToCustomerTab(item.id)}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                      isActive
                        ? 'bg-stone-900 text-white'
                        : 'bg-white text-stone-700 border border-stone-200'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <IconComp className="w-4 h-4 text-orange-600" />
                      <span>{item.label}</span>
                    </span>
                    <ChevronRight className="w-4 h-4 opacity-60" />
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => goToCustomerTab('order')}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-orange-50 text-orange-800 border border-orange-200"
              >
                <span className="flex items-center gap-2.5">
                  <ShoppingBag className="w-4 h-4 text-orange-600" />
                  <span>Go to Checkout</span>
                </span>
                <ChevronRight className="w-4 h-4 opacity-60" />
              </button>
            </nav>
          )}

          {/* Authenticated Staff Workspace Bar (Only visible when signed in) */}
          {session && (
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-stone-200">
              <span className="text-[11px] font-bold uppercase tracking-wider text-orange-700 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-orange-600" />
                <span>Staff Workspace:</span>
              </span>

              <div className="flex flex-wrap items-center gap-2">
                <div
                  role="tablist"
                  aria-label="Staff Workspace Switcher"
                  className="inline-flex p-0.5 rounded-xl bg-stone-200/80 border border-stone-300/70 gap-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={roleView === 'customer'}
                    onClick={() => setRoleView('customer')}
                    className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-lg text-[11px] sm:text-xs font-bold transition-all ${
                      roleView === 'customer'
                        ? 'bg-[#18181B] text-white shadow-sm'
                        : 'text-stone-600 hover:text-stone-950'
                    }`}
                  >
                    <Store className="w-3.5 h-3.5 shrink-0" />
                    <span>Customer Site</span>
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={roleView === 'kitchen'}
                    onClick={() => setRoleView('kitchen')}
                    className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-lg text-[11px] sm:text-xs font-bold transition-all ${
                      roleView === 'kitchen'
                        ? 'bg-[#18181B] text-white shadow-sm'
                        : 'text-stone-600 hover:text-stone-950'
                    }`}
                  >
                    <ChefHat className="w-3.5 h-3.5 shrink-0" />
                    <span>Kitchen Queue</span>
                    {ownerMetrics.activeKitchenCount > 0 && (
                      <span className="px-1.5 py-0.2 rounded-full text-[10px] font-extrabold bg-orange-600 text-white">
                        {ownerMetrics.activeKitchenCount}
                      </span>
                    )}
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={roleView === 'owner'}
                    onClick={() => setRoleView('owner')}
                    className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-lg text-[11px] sm:text-xs font-bold transition-all ${
                      roleView === 'owner'
                        ? 'bg-[#18181B] text-white shadow-sm'
                        : 'text-stone-600 hover:text-stone-950'
                    }`}
                  >
                    <BarChart3 className="w-3.5 h-3.5 shrink-0" />
                    <span>Owner Dashboard</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleStaffLogout}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-[11px] font-bold bg-white border border-stone-300 text-stone-700 hover:text-rose-700 hover:border-rose-300"
                >
                  <LogOut className="w-3 h-3" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      {toast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 max-w-sm bg-[#18181B] text-white px-4 py-3 rounded-xl shadow-xl flex items-center gap-3"
        >
          <Flame className="w-5 h-5 text-orange-400 shrink-0" />
          <p className="text-xs sm:text-sm font-medium">{toast}</p>
        </div>
      )}

      {/* STAFF SIGN-IN VIEW */}
      {isStaffView && !authLoading && !session && (
        <main className="flex-1 max-w-md w-full mx-auto px-4 py-12 flex items-center">
          <form
            onSubmit={handleStaffLogin}
            className="w-full rounded-2xl bg-white border border-stone-200 p-6 sm:p-7 space-y-4 shadow-lg"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-stone-100 border border-stone-200 text-stone-900 flex items-center justify-center">
                  <Lock className="w-5 h-5" />
                </div>
                <div>
                  <h1 className="font-serif text-xl font-bold text-stone-900">
                    Staff Sign In
                  </h1>
                  <p className="text-xs text-stone-500">
                    Kitchen Queue &amp; Owner Dashboard access.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => goToCustomerTab('home')}
                className="text-xs font-bold text-stone-500 hover:text-stone-900"
              >
                Back to Site
              </button>
            </div>

            {loginError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">
                Staff Email
              </label>
              <input
                type="email"
                required
                value={loginForm.email}
                onChange={(e) =>
                  setLoginForm({ ...loginForm, email: e.target.value })
                }
                placeholder="owner@704eatery.co.za"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F6F1] border border-stone-300 text-sm text-stone-900 outline-none focus:border-stone-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">
                Password
              </label>
              <input
                type="password"
                required
                value={loginForm.password}
                onChange={(e) =>
                  setLoginForm({ ...loginForm, password: e.target.value })
                }
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F6F1] border border-stone-300 text-sm text-stone-900 outline-none focus:border-stone-900"
              />
            </div>

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full py-3 rounded-xl text-sm font-bold bg-[#18181B] text-white hover:bg-stone-800 disabled:opacity-60"
            >
              {loggingIn ? 'Signing In...' : 'Sign In'}
            </button>
          </form>
        </main>
      )}

      {/* SCROLLABLE EDITORIAL CUSTOMER STOREFRONT */}
      {roleView === 'customer' && (
        <div className="flex-1 pb-24">
          {/* EDITORIAL LANDING HERO SECTION */}
          <section ref={homeSectionRef} className="space-y-12">

            {/* Full-Bleed Editorial Hero Banner */}
            <div className="relative w-full h-[460px] sm:h-[540px] lg:h-[600px] overflow-hidden bg-stone-900 border-y border-stone-200">
              <SmartImage
                src={EATERY_IMAGES.containerYard}
                alt="704 Eatery Yard — Bruntville"
                darkOverlay
                className="w-full h-full object-cover"
              />

              {/* Subtle Editorial Gradient Overlay for Legibility */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/15"
              />

              {/* Floating Quick Scroll / Action Pill (Left) */}
              <button
                type="button"
                onClick={() => goToCustomerTab('menu')}
                aria-label="Scroll to Menu"
                className="absolute top-6 left-4 sm:left-8 w-10 h-10 rounded-full bg-[#18181B]/85 text-white border border-white/20 flex items-center justify-center hover:bg-black transition-colors"
              >
                <ArrowDown className="w-4 h-4" />
              </button>

              {/* Bottom-Left Editorial Title & Italic Subtitle */}
              <div className="absolute inset-x-0 bottom-0">
                <div className="max-w-7xl mx-auto px-4 sm:px-8 pb-8 sm:pb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                  <div className="max-w-2xl space-y-2.5">
                    <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-amber-200/95">
                      {EATERY_CONFIG.heroEyebrow}
                    </p>
                    <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.03]">
                      {EATERY_CONFIG.heroHeadline}
                    </h1>
                    <p className="font-serif italic text-base sm:text-xl text-stone-200/95 leading-relaxed pt-1">
                      {EATERY_CONFIG.heroSubheadline}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => goToCustomerTab('order')}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-xs sm:text-sm font-bold bg-white text-stone-950 hover:bg-stone-100 shadow-lg transition-all"
                    >
                      <ShoppingBag className="w-4 h-4 text-orange-700" />
                      <span>Order Now</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => goToCustomerTab('menu')}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-xs sm:text-sm font-bold bg-black/55 backdrop-blur-md text-white border border-white/30 hover:bg-black/75 transition-all"
                    >
                      <span>Browse Menu</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Key Facts Strip & Signature Dishes */}
            <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-5 rounded-2xl bg-white border border-stone-200/90 shadow-sm">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-orange-700">
                    Street Classics
                  </p>
                  <p className="font-serif text-lg font-bold text-stone-900 mt-1">
                    BBL Kota R45 • Wings &amp; Chips R60
                  </p>
                  <p className="text-xs text-stone-500 mt-1">
                    Fish &amp; Chips R55 • Fresh Igwinya R5 • Wors Roll R30
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-stone-200/90 shadow-sm">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-orange-700">
                    Iplates &amp; Shisanyama
                  </p>
                  <p className="font-serif text-lg font-bold text-stone-900 mt-1">
                    Curries from R50 • Meats by Weight
                  </p>
                  <p className="text-xs text-stone-500 mt-1">
                    Chuck, Short Rib, Brisket &amp; Wors seared over live coals
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-stone-200/90 shadow-sm">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-700">
                    Open {EATERY_CONFIG.hoursSummary}
                  </p>
                  <p className="font-serif text-lg font-bold text-stone-900 mt-1">
                    Bruntville Black Container
                  </p>
                  <p className="text-xs text-stone-500 mt-1">
                    {EATERY_CONFIG.address}
                  </p>
                </div>
              </div>

              {/* Signature Favorites */}
              <div>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-orange-700">
                      Straight Off The Grill &amp; Fryer
                    </span>
                    <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
                      704 Bruntville Favorites
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => goToCustomerTab('menu')}
                    className="self-start sm:self-auto inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-stone-700 hover:text-orange-700"
                  >
                    <span>Explore Full Menu ({menuItems.length} items)</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {menuItems
                    .filter((item) => item.featured)
                    .map((item) => {
                      const variant = resolveMenuVariant(item);
                      return (
                        <article
                          key={item.id}
                          className="rounded-2xl bg-white border border-stone-200/90 hover:border-stone-400 overflow-hidden flex flex-col justify-between transition-all shadow-sm"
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
                                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-[#18181B] text-white">
                                  {item.badge}
                                </span>
                              )}
                              <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md text-xs font-extrabold bg-white/95 text-stone-900 border border-stone-200 shadow-sm">
                                {item.pricingType === 'weight'
                                  ? 'Sold by Weight'
                                  : `R${variant.unitPrice}`}
                              </span>
                            </div>

                            <div className="p-5">
                              <div className="flex items-center justify-between text-[11px] font-bold text-orange-700 uppercase tracking-wider">
                                <span>{item.category}</span>
                                <span className="text-stone-500">{item.tagText}</span>
                              </div>
                              <h3 className="font-serif text-xl font-bold text-stone-900 mt-1">
                                {item.name}
                              </h3>
                              <p className="text-xs sm:text-sm text-stone-600 mt-2 leading-relaxed">
                                {item.description}
                              </p>
                            </div>
                          </div>

                          <div className="px-5 pb-5">
                            <button
                              type="button"
                              disabled={!item.inStock}
                              onClick={() => addToCart(item)}
                              className={`w-full py-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-all ${
                                item.inStock
                                  ? 'bg-[#18181B] text-white hover:bg-stone-800'
                                  : 'bg-stone-200 text-stone-400 cursor-not-allowed'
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
              </div>
            </div>
          </section>

          {/* FULL MENU SECTION */}
          <section
            ref={menuSectionRef}
            className="max-w-7xl mx-auto px-4 sm:px-8 pt-14 mt-14 border-t border-stone-200"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-orange-700">
                  Open {EATERY_CONFIG.hoursSummary} • Bruntville
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mt-1">
                  704 Eatery Yard Menu
                </h2>
                <p className="text-sm text-stone-600 mt-1">
                  Choose chip sizes (R15 / R20 / R30), Shisanyama weight cuts, Iplates, and
                  fresh sides.
                </p>
              </div>

              {cartCount > 0 && (
                <button
                  type="button"
                  onClick={() => goToCustomerTab('order')}
                  className="self-start sm:self-auto px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-[#18181B] text-white hover:bg-stone-800 inline-flex items-center gap-2 shadow-sm"
                >
                  <ShoppingBag className="w-4 h-4 text-orange-400" />
                  <span>
                    View Order ({cartCount} • R{cartSubtotal})
                  </span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 mb-7">
              {menuCategories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedMenuCategory(category)}
                  className={`px-4 py-2 rounded-full text-xs font-bold border transition-all ${
                    selectedMenuCategory === category
                      ? 'bg-[#18181B] text-white border-[#18181B]'
                      : 'bg-white text-stone-700 border-stone-200 hover:border-stone-400'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMenu.map((item) => {
                const variant = resolveMenuVariant(item);
                const inCartItem = cart.find((c) => c.id === variant.cartId);

                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl bg-white border overflow-hidden flex flex-col justify-between transition-all shadow-sm ${
                      item.inStock
                        ? 'border-stone-200/90 hover:border-stone-400'
                        : 'border-rose-200 opacity-75'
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
                          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-rose-600 text-white">
                            Sold Out
                          </span>
                        ) : (
                          item.badge && (
                            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-[#18181B] text-white">
                              {item.badge}
                            </span>
                          )
                        )}
                        <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md text-xs font-extrabold bg-white/95 text-stone-900 border border-stone-200">
                          {item.pricingType === 'sizes'
                            ? 'R15 / R20 / R30'
                            : item.pricingType === 'weight'
                            ? `Sold by Weight • R${variant.unitPrice}`
                            : `R${item.price}`}
                        </span>
                      </div>

                      <div className="p-5">
                        <div className="flex items-center justify-between text-[11px] font-bold text-orange-700">
                          <span>{item.category}</span>
                          <span className="inline-flex items-center gap-1 text-stone-500">
                            <Clock className="w-3 h-3 text-stone-400" />
                            {item.prepMins}m
                          </span>
                        </div>
                        <h3 className="font-serif text-lg font-bold text-stone-900 mt-1">
                          {item.name}
                        </h3>
                        <p className="text-xs sm:text-sm text-stone-600 mt-2 leading-relaxed">
                          {item.description}
                        </p>

                        {item.pricingType === 'sizes' && item.sizeOptions && (
                          <div className="mt-3.5">
                            <span className="block text-[11px] font-bold text-stone-700 mb-1.5">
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
                                    className={`py-1.5 px-2 rounded-lg text-[11px] font-bold border transition-all ${
                                      active
                                        ? 'bg-[#18181B] text-white border-[#18181B]'
                                        : 'bg-[#F8F6F1] text-stone-700 border-stone-200 hover:border-stone-400'
                                    }`}
                                  >
                                    {opt.label} • R{opt.price}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}

                        {item.pricingType === 'weight' && item.weightOptions && (
                          <div className="mt-3.5">
                            <span className="block text-[11px] font-bold text-stone-700 mb-1.5">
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
                                    className={`py-1.5 px-2 rounded-lg text-[11px] font-bold border transition-all ${
                                      active
                                        ? 'bg-[#18181B] text-white border-[#18181B]'
                                        : 'bg-[#F8F6F1] text-stone-700 border-stone-200 hover:border-stone-400'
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

                    <div className="px-5 pb-5 pt-3 border-t border-stone-100 flex items-center justify-between gap-3">
                      <span className="text-xs font-semibold text-stone-500">
                        {item.tagText}
                      </span>

                      {!item.inStock ? (
                        <span className="px-3.5 py-2 rounded-xl text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200">
                          Unavailable
                        </span>
                      ) : inCartItem ? (
                        <div className="inline-flex items-center gap-2 bg-[#F8F6F1] border border-stone-300 rounded-xl p-1">
                          <button
                            type="button"
                            onClick={() => updateCartQty(variant.cartId, -1)}
                            aria-label="Decrease quantity"
                            className="w-7 h-7 rounded-lg bg-white text-stone-800 hover:bg-stone-200 flex items-center justify-center border border-stone-200"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-xs font-extrabold px-1.5 text-stone-900">
                            {inCartItem.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQty(variant.cartId, 1)}
                            aria-label="Increase quantity"
                            className="w-7 h-7 rounded-lg bg-[#18181B] text-white font-bold flex items-center justify-center"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => addToCart(item)}
                          className="px-4 py-2 rounded-xl text-xs font-bold bg-[#18181B] text-white hover:bg-stone-800 inline-flex items-center gap-1"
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
          </section>

          {/* GALLERY SECTION */}
          <section
            ref={gallerySectionRef}
            className="max-w-7xl mx-auto px-4 sm:px-8 pt-14 mt-14 border-t border-stone-200"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-orange-700">
                  Visual Walk-Through • Bruntville
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mt-1">
                  704 Food &amp; Container Yard Gallery
                </h2>
                <p className="text-sm text-stone-600 mt-1">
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
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all ${
                      galleryCategory === cat
                        ? 'bg-[#18181B] text-white border-[#18181B]'
                        : 'bg-white text-stone-700 border-stone-200 hover:border-stone-400'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredGallery.map((gal) => {
                const linkedDish = menuItems.find((m) => m.id === gal.menuId);
                return (
                  <div
                    key={gal.id}
                    className="group rounded-2xl bg-white border border-stone-200/90 hover:border-stone-400 overflow-hidden flex flex-col justify-between transition-all shadow-sm"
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
                        <span className="text-[10px] font-bold uppercase tracking-wider text-orange-700">
                          {gal.category} • {gal.priceLabel}
                        </span>
                        <h3 className="font-serif text-base font-bold text-stone-900 truncate mt-0.5">
                          {gal.title}
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          if (linkedDish) addToCart(linkedDish);
                          goToCustomerTab('order');
                        }}
                        className="px-3 py-1.5 rounded-lg text-xs font-bold bg-[#18181B] text-white hover:bg-stone-800 transition-colors shrink-0"
                      >
                        Order Dish
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {lightboxItem && (
              <div
                className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
                onClick={() => setLightboxItem(null)}
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-lg rounded-2xl bg-white border border-stone-200 overflow-hidden shadow-2xl"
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
                      className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 text-stone-900 border border-stone-200 flex items-center justify-center hover:bg-stone-100"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="p-5 flex items-center justify-between gap-4">
                    <div>
                      <span className="text-xs font-bold uppercase text-orange-700">
                        {lightboxItem.category} • {lightboxItem.priceLabel}
                      </span>
                      <h3 className="font-serif text-xl font-bold text-stone-900">
                        {lightboxItem.title}
                      </h3>
                      <p className="text-xs text-stone-600 mt-1">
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
                        goToCustomerTab('order');
                      }}
                      className="px-4 py-2.5 rounded-xl text-xs font-bold bg-[#18181B] text-white shrink-0"
                    >
                      Order This Dish
                    </button>
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* PRIVATE ORDER TRACKER & RECEIPT DOWNLOAD */}
          <section
            ref={trackSectionRef}
            className="max-w-7xl mx-auto px-4 sm:px-8 pt-14 mt-14 border-t border-stone-200 space-y-6"
          >
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-orange-700">
                Private Order Lookup
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mt-1">
                Track Your 704 Order
              </h2>
              <p className="text-sm text-stone-600 mt-1">
                Enter either your Order Number or your Phone Number (entering both is optional) to
                view your order status and download your receipt.
              </p>
            </div>

            <form
              onSubmit={handleLookupOrder}
              className="rounded-2xl bg-white border border-stone-200 p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-end shadow-sm"
            >
              <div className="sm:col-span-5">
                <label className="block text-xs font-bold text-stone-700 mb-1.5">
                  Order Number (Optional)
                </label>
                <div className="relative">
                  <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={trackTicket}
                    onChange={(e) => setTrackTicket(e.target.value)}
                    placeholder="e.g. 704-12"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F8F6F1] border border-stone-300 text-sm text-stone-900 outline-none focus:border-stone-900"
                  />
                </div>
              </div>

              <div className="sm:col-span-4">
                <label className="block text-xs font-bold text-stone-700 mb-1.5">
                  Phone Number (Optional)
                </label>
                <input
                  type="tel"
                  value={trackPhone}
                  onChange={(e) => setTrackPhone(e.target.value)}
                  placeholder="e.g. 072 881 4029"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F6F1] border border-stone-300 text-sm text-stone-900 outline-none focus:border-stone-900"
                />
              </div>

              <div className="sm:col-span-3">
                <button
                  type="submit"
                  disabled={trackingLoading}
                  className="w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold bg-[#18181B] text-white hover:bg-stone-800 disabled:opacity-60"
                >
                  {trackingLoading ? 'Checking...' : 'Find My Order'}
                </button>
              </div>
            </form>

            {trackError && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{trackError}</span>
              </div>
            )}

            {myTrackedOrders.length > 0 && (
              <div className="space-y-4">
                {myTrackedOrders.map((order) => (
                  <div
                    key={order.rawId || order.id}
                    className="rounded-2xl bg-white border border-stone-200 p-5 sm:p-6 space-y-4 shadow-sm"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <span className="text-xs font-mono font-bold text-orange-700">
                          Order #{order.id} • {order.placedAt}
                        </span>
                        <h3 className="font-serif text-xl font-bold text-stone-900 mt-0.5">
                          {order.customerName}
                        </h3>
                        <p className="text-xs text-stone-500">
                          {order.fulfillment} • {order.customerPhone}
                        </p>
                      </div>

                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold border ${getOrderStatusBadge(
                          order.status
                        )}`}
                      >
                        {order.status}
                      </span>
                    </div>

                    <div className="rounded-xl bg-[#F8F6F1] border border-stone-200/80 p-3.5 space-y-1.5">
                      {order.items.map((line, idx) => (
                        <div
                          key={`${line.id}-${idx}`}
                          className="flex items-center justify-between text-xs sm:text-sm"
                        >
                          <span className="text-stone-800 font-semibold">
                            {line.qty}× {line.name}
                          </span>
                          <span className="font-bold text-stone-900">
                            R{line.qty * line.price}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3">
                      <span className="text-base font-extrabold text-stone-900">
                        Total: R{order.total}
                      </span>

                      <button
                        type="button"
                        onClick={() => downloadOrderReceipt(order)}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-[#18181B] text-white hover:bg-stone-800"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download Receipt</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* ORDER CHECKOUT SECTION */}
          <section
            ref={orderSectionRef}
            className="max-w-7xl mx-auto px-4 sm:px-8 pt-14 mt-14 border-t border-stone-200 space-y-6"
          >
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-orange-700">
                Online Ordering
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mt-1">
                704 Order Checkout
              </h2>
              <p className="text-sm text-stone-600 mt-1">
                Place your order online and download your receipt right after confirmation.
              </p>
            </div>

            {confirmedOrder ? (
              <div className="rounded-3xl bg-white border border-stone-200 overflow-hidden shadow-lg">
                <div className="p-6 sm:p-8 text-center max-w-xl mx-auto">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <span className="text-xs font-mono font-bold uppercase tracking-widest text-orange-700">
                    Order Ticket #{confirmedOrder.id}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
                    Order Received!
                  </h3>
                  <p className="text-sm text-stone-600 mt-2">
                    Track your order anytime using Ticket #{confirmedOrder.id} or your phone
                    number.
                  </p>

                  <div className="mt-6 rounded-2xl bg-[#F8F6F1] border border-stone-200 p-5 text-left space-y-3 text-sm">
                    <div className="flex justify-between pb-2 border-b border-stone-200">
                      <span className="text-stone-500">Customer</span>
                      <span className="font-bold text-stone-900">
                        {confirmedOrder.customerName} ({confirmedOrder.customerPhone})
                      </span>
                    </div>
                    <div className="flex justify-between pb-2 border-b border-stone-200">
                      <span className="text-stone-500">Fulfillment</span>
                      <span className="font-bold text-orange-700">
                        {confirmedOrder.fulfillment}
                      </span>
                    </div>
                    <div className="space-y-1.5 pb-2 border-b border-stone-200">
                      {confirmedOrder.items.map((line) => (
                        <div key={line.id} className="flex justify-between text-xs">
                          <span className="text-stone-700">
                            {line.qty}x {line.name}
                          </span>
                          <span className="font-bold text-stone-900">
                            R{line.qty * line.price}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="flex justify-between text-base font-extrabold">
                      <span className="text-stone-900">Order Total</span>
                      <span className="text-orange-700">R{confirmedOrder.total}</span>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => downloadOrderReceipt(confirmedOrder)}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold bg-[#18181B] text-white hover:bg-stone-800"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download Receipt</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => goToCustomerTab('track')}
                      className="px-5 py-3 rounded-xl text-xs sm:text-sm font-bold bg-[#F8F6F1] text-stone-900 border border-stone-300 hover:border-stone-500"
                    >
                      Track Order
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setConfirmedOrder(null);
                        goToCustomerTab('menu');
                      }}
                      className="px-5 py-3 rounded-xl text-xs sm:text-sm font-bold bg-white text-stone-700 border border-stone-200 hover:border-stone-400"
                    >
                      Order More
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-6 rounded-2xl bg-white border border-stone-200 p-5 sm:p-6 space-y-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-xl font-bold text-stone-900">
                      1. Your Order Tray
                    </h3>
                    <button
                      type="button"
                      onClick={() => goToCustomerTab('menu')}
                      className="text-xs font-bold text-orange-700 hover:underline"
                    >
                      + Add More Dishes
                    </button>
                  </div>

                  {cart.length === 0 ? (
                    <div className="py-10 text-center rounded-2xl bg-[#F8F6F1] border border-dashed border-stone-300 p-4">
                      <Utensils className="w-8 h-8 text-stone-400 mx-auto mb-2" />
                      <p className="text-sm font-bold text-stone-700">
                        Your order tray is empty
                      </p>
                      <button
                        type="button"
                        onClick={() => goToCustomerTab('menu')}
                        className="mt-4 px-4 py-2 rounded-xl text-xs font-bold bg-[#18181B] text-white"
                      >
                        Browse Menu
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {cart.map((item) => (
                        <div
                          key={item.id}
                          className="p-3.5 rounded-xl bg-[#F8F6F1] border border-stone-200 flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <p className="font-bold text-sm text-stone-900 truncate">
                              {item.name}
                            </p>
                            <p className="text-xs text-orange-700 font-bold mt-0.5">
                              R{item.price} each
                            </p>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => updateCartQty(item.id, -1)}
                              aria-label="Decrease quantity"
                              className="w-7 h-7 rounded-lg bg-white border border-stone-300 text-stone-800 flex items-center justify-center"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="text-xs font-extrabold w-5 text-center text-stone-900">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateCartQty(item.id, 1)}
                              aria-label="Increase quantity"
                              className="w-7 h-7 rounded-lg bg-[#18181B] text-white font-bold flex items-center justify-center"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.id)}
                              aria-label="Remove item"
                              className="p-1.5 text-stone-400 hover:text-rose-600 ml-1"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}

                      <div className="pt-3 border-t border-stone-200 flex items-center justify-between">
                        <span className="text-sm font-bold text-stone-600">
                          Order Total
                        </span>
                        <span className="font-serif text-2xl font-bold text-stone-900">
                          R{cartSubtotal}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                <form
                  onSubmit={handlePlaceOrder}
                  noValidate
                  className="lg:col-span-6 rounded-2xl bg-white border border-stone-200 p-5 sm:p-6 space-y-4 shadow-sm"
                >
                  <h3 className="font-serif text-xl font-bold text-stone-900">
                    2. Collection &amp; Checkout Details
                  </h3>

                  {checkoutError && (
                    <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{checkoutError}</span>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1.5">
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
                                ? 'bg-[#18181B] border-[#18181B] text-white font-bold'
                                : 'bg-[#F8F6F1] border-stone-200 text-stone-600 hover:border-stone-400'
                            }`}
                          >
                            <IconOpt
                              className={`w-4 h-4 ${
                                active ? 'text-orange-400' : 'text-stone-500'
                              }`}
                            />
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
                      <label className="block text-xs font-bold text-stone-700 mb-1">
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
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F6F1] border border-stone-300 text-sm text-stone-900 outline-none focus:border-stone-900"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-stone-700 mb-1">
                        Phone Number *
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
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F6F1] border border-stone-300 text-sm text-stone-900 outline-none focus:border-stone-900"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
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
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F6F1] border border-stone-300 text-sm text-stone-900 outline-none focus:border-stone-900"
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
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      Grill, Weight &amp; Side Notes (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Well-done chuck, extra archer, add steamed bread"
                      value={checkoutForm.notes}
                      onChange={(e) =>
                        setCheckoutForm({ ...checkoutForm, notes: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F6F1] border border-stone-300 text-sm text-stone-900 outline-none focus:border-stone-900"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submittingOrder}
                    className="w-full py-3.5 rounded-xl text-sm font-bold bg-[#18181B] text-white hover:bg-stone-800 disabled:opacity-60 shadow-sm flex items-center justify-center gap-2"
                  >
                    <Flame className="w-4 h-4 text-orange-400" />
                    <span>
                      {submittingOrder
                        ? 'Sending Order...'
                        : `Place Order (R${cartSubtotal})`}
                    </span>
                  </button>
                </form>
              </div>
            )}
          </section>
        </div>
      )}

      {/* KITCHEN QUEUE (AUTHENTICATED STAFF) */}
      {roleView === 'kitchen' && session && (
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-8 sm:py-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-orange-700">
                <ChefHat className="w-4 h-4" />
                <span>Live Grill &amp; Kota Prep Tickets</span>
              </div>
              <h1 className="font-serif text-3xl font-bold text-stone-900 mt-1">
                704 Kitchen Queue (KDS)
              </h1>
            </div>

            <div className="flex items-center gap-3 text-xs font-bold">
              <span className="px-3 py-1.5 rounded-xl bg-orange-50 text-orange-700 border border-orange-200">
                New: {orders.filter((o) => o.status === 'New Order').length}
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-amber-50 text-amber-800 border border-amber-300">
                On Grill: {orders.filter((o) => o.status === 'On The Grill').length}
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200">
                Ready: {orders.filter((o) => o.status === 'Ready for Pickup').length}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {orders.map((order) => (
              <div
                key={order.rawId || order.id}
                className="rounded-2xl bg-white border border-stone-200 p-5 flex flex-col justify-between gap-4 shadow-sm"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-xs font-mono font-bold text-orange-700">
                        #{order.id} • {order.placedAt}
                      </span>
                      <h2 className="font-serif text-lg font-bold text-stone-900 mt-0.5">
                        {order.customerName}
                      </h2>
                      <p className="text-xs text-stone-500">
                        {order.fulfillment} • {order.customerPhone}
                      </p>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold border shrink-0 ${getOrderStatusBadge(
                        order.status
                      )}`}
                    >
                      {order.status}
                    </span>
                  </div>

                  <div className="rounded-xl bg-[#F8F6F1] border border-stone-200/80 p-3.5 space-y-2">
                    {order.items.map((line, idx) => (
                      <div
                        key={`${line.id}-${idx}`}
                        className="flex items-center justify-between text-xs sm:text-sm"
                      >
                        <span className="font-semibold text-stone-900">
                          <span className="text-orange-700 font-extrabold mr-1.5">
                            {line.qty}×
                          </span>
                          {line.name}
                        </span>
                        <span className="text-stone-600 font-semibold">
                          R{line.qty * line.price}
                        </span>
                      </div>
                    ))}
                  </div>

                  {order.notes && (
                    <p className="text-xs text-amber-900 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                      Note: {order.notes}
                    </p>
                  )}
                </div>

                <div className="pt-3 border-t border-stone-200 flex items-center justify-between gap-2">
                  <span className="text-sm font-extrabold text-stone-900">
                    R{order.total}
                  </span>

                  <div className="flex items-center gap-1.5">
                    {order.status === 'New Order' && (
                      <button
                        type="button"
                        onClick={() => advanceOrderStatus(order, 'On The Grill')}
                        className="px-3.5 py-2 rounded-xl text-xs font-bold bg-[#18181B] text-white hover:bg-stone-800"
                      >
                        Start On Grill →
                      </button>
                    )}
                    {order.status === 'On The Grill' && (
                      <button
                        type="button"
                        onClick={() => advanceOrderStatus(order, 'Ready for Pickup')}
                        className="px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700"
                      >
                        Mark Ready ✓
                      </button>
                    )}
                    {order.status === 'Ready for Pickup' && (
                      <button
                        type="button"
                        onClick={() => advanceOrderStatus(order, 'Completed')}
                        className="px-3.5 py-2 rounded-xl text-xs font-bold bg-[#F8F6F1] border border-stone-300 text-stone-800 hover:border-stone-500"
                      >
                        Handed Over
                      </button>
                    )}
                    {order.status === 'Completed' && (
                      <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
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

      {/* OWNER DASHBOARD (AUTHENTICATED STAFF) */}
      {roleView === 'owner' && session && (
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-8 sm:py-10 space-y-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-orange-700">
              <BarChart3 className="w-4 h-4" />
              <span>Real-Time Stall Revenue &amp; Inventory Control</span>
            </div>
            <h1 className="font-serif text-3xl font-bold text-stone-900 mt-1">
              704 Owner Dashboard
            </h1>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-2xl bg-white border border-stone-200 p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-stone-500">Recorded Sales</span>
                <div className="p-2 rounded-lg bg-orange-50 text-orange-700">
                  <DollarSign className="w-4 h-4" />
                </div>
              </div>
              <p className="font-serif text-3xl font-bold text-stone-900 mt-3">
                R{ownerMetrics.totalRevenue}
              </p>
              <p className="text-xs text-emerald-700 font-semibold mt-1 flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" />
                Live order totals
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-stone-200 p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-stone-500">Total Orders</span>
                <div className="p-2 rounded-lg bg-orange-50 text-orange-700">
                  <ShoppingBag className="w-4 h-4" />
                </div>
              </div>
              <p className="font-serif text-3xl font-bold text-stone-900 mt-3">
                {ownerMetrics.totalOrders}
              </p>
              <p className="text-xs text-stone-500 mt-1">
                {ownerMetrics.activeKitchenCount} active on grill
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-stone-200 p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-stone-500">Avg Basket Size</span>
                <div className="p-2 rounded-lg bg-amber-50 text-amber-800">
                  <Award className="w-4 h-4" />
                </div>
              </div>
              <p className="font-serif text-3xl font-bold text-stone-900 mt-3">
                R{ownerMetrics.avgBasket}
              </p>
              <p className="text-xs text-stone-500 mt-1">Peak window: 13:00 – 19:30</p>
            </div>

            <div className="rounded-2xl bg-white border border-stone-200 p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-stone-500">In-Stock Dishes</span>
                <div className="p-2 rounded-lg bg-emerald-50 text-emerald-700">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
              </div>
              <p className="font-serif text-3xl font-bold text-stone-900 mt-3">
                {ownerMetrics.inStockCount} / {menuItems.length}
              </p>
              <p className="text-xs text-stone-500 mt-1">Live menu availability</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 rounded-2xl bg-white border border-stone-200 p-5 sm:p-6 space-y-4 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-serif text-lg font-bold text-stone-900">
                    Top-Selling Dishes
                  </h2>
                  <p className="text-xs text-stone-500">Ranked by ZAR revenue</p>
                </div>
                <Flame className="w-5 h-5 text-orange-700" />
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
                        <span className="font-bold text-stone-900 truncate pr-2">
                          {dish.name}{' '}
                          <span className="text-stone-500 font-normal">
                            ({dish.qty} sold)
                          </span>
                        </span>
                        <span className="font-extrabold text-orange-700 shrink-0">
                          R{dish.revenue}
                        </span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-stone-100 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#18181B]"
                          style={{ width: `${Math.max(pct, 8)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl bg-white border border-stone-200 p-5 sm:p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="font-serif text-lg font-bold text-stone-900">
                    Live Menu Availability Control
                  </h2>
                  <p className="text-xs text-stone-500">
                    Toggle any item Sold Out—updates live on the Customer Menu.
                  </p>
                </div>
                <SlidersHorizontal className="w-5 h-5 text-orange-700" />
              </div>

              <div className="divide-y divide-stone-200">
                {menuItems.map((item) => (
                  <div
                    key={item.id}
                    className="py-3 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-stone-900 truncate">
                        {item.name}
                      </p>
                      <p className="text-xs text-stone-500">
                        {item.category} •{' '}
                        <span className="text-orange-700 font-bold">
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
                      onClick={() => toggleItemStock(item)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all shrink-0 ${
                        item.inStock
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                          : 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100'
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

      {/* CLEAN EDITORIAL FOOTER WITH LOCATION & DISCREET STAFF ACCESS */}
      <footer className="border-t border-stone-200 bg-[#F2EFE8] py-5 px-4 sm:px-8 text-xs text-stone-600">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <p className="inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-orange-700 shrink-0" />
            <span>
              <strong className="text-stone-900">{EATERY_CONFIG.name}</strong> •{' '}
              {EATERY_CONFIG.address} • {EATERY_CONFIG.hoursSummary}
            </span>
          </p>

          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1 text-[11px] text-stone-600">
              <Phone className="w-3 h-3" />
              {EATERY_CONFIG.contacts[0].display} • {EATERY_CONFIG.contacts[1].display}
            </span>
            <button
              type="button"
              onClick={() => openStaffArea(session ? 'kitchen' : 'staff_login')}
              className="text-[11px] font-semibold text-stone-500 hover:text-stone-900 transition-colors"
            >
              {session ? 'Staff Workspace' : 'Staff Login'}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}