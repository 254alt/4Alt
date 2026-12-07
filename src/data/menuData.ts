export type DishCategory = 'Mains' | 'Fast food' | 'Sides' | 'Drinks';

export type TransportMode = 'Motorbike' | 'Car';

export type PaymentMethod = 'mpesa' | 'paypal' | 'cash';

export interface DishItem {
  name: string;
  cat: DishCategory;
  img: string;
  desc: string;
  price: number;
  tag: string;
  isCold?: boolean;
}

export interface CartEntry {
  price: number;
  qty: number;
}

export type CartMap = Record<string, CartEntry>;

export const SHOP = {
  appName: '4LT',
  name: 'Altitude Kitchen',
  address: 'Kisii Town, Kisii County, Kenya',
  lat: -0.71578,
  lng: 34.78204,
  whatsapp: '254143811707',
  mpesa: '0143811707',
  paypal: 'jackbine790@gmail.com',
  instagram: 'https://www.instagram.com/gokublock_254?jplx=MTd0NWk2NHpuYjRtdA==',
  tiktok: 'https://www.tiktok.com/@jackbine0?_r=1&_t=ZS-9ByrJxUp5BR',
  deliveryFee: 150,
  hours: 'Open daily, 10am to 10pm',
  heroImage: '/assets/dishes/hero.jpg',
  motorbikeImage: '/assets/dishes/ride_motorbike.jpg',
  carImage: '/assets/dishes/ride_car.jpg',
} as const;

export const MENU_CATEGORIES: DishCategory[] = ['Mains', 'Fast food', 'Sides', 'Drinks'];

export const MENU_ITEMS: DishItem[] = [
  // Mains
  {
    cat: 'Mains',
    name: 'Grilled chicken & ugali',
    img: '/assets/dishes/grilled_chicken_ugali.jpg',
    desc: 'Quarter chicken, ugali, kachumbari',
    price: 650,
    tag: 'Popular',
  },
  {
    cat: 'Mains',
    name: 'Beef stew & rice',
    img: '/assets/dishes/beef_stew_rice.jpg',
    desc: 'Slow-cooked beef, steamed rice',
    price: 600,
    tag: 'Best Value',
  },
  {
    cat: 'Mains',
    name: 'Tilapia fry',
    img: '/assets/dishes/tilapia_fry.jpg',
    desc: 'Whole fish, ugali, greens',
    price: 900,
    tag: "Chef's Pick",
  },
  {
    cat: 'Mains',
    name: 'Nyama choma plate',
    img: '/assets/dishes/nyama_choma.jpg',
    desc: 'Goat ribs, kachumbari, ugali',
    price: 1100,
    tag: 'Grill Favorite',
  },
  // Fast food
  {
    cat: 'Fast food',
    name: 'Cheese burger',
    img: '/assets/dishes/cheese_burger.jpg',
    desc: 'Beef patty, cheddar, fries',
    price: 750,
    tag: 'Popular',
  },
  {
    cat: 'Fast food',
    name: 'Chips & sausage',
    img: '/assets/dishes/chips_sausage.jpg',
    desc: 'Crispy chips, two sausages',
    price: 400,
    tag: 'Best Value',
  },
  {
    cat: 'Fast food',
    name: 'Chicken wrap',
    img: '/assets/dishes/chicken_wrap.jpg',
    desc: 'Grilled chicken, slaw, sauce',
    price: 550,
    tag: '',
  },
  {
    cat: 'Fast food',
    name: 'Margherita pizza',
    img: '/assets/dishes/margherita_pizza.jpg',
    desc: 'Mozzarella, basil, tomato',
    price: 1000,
    tag: 'Fresh Baked',
  },
  // Sides
  {
    cat: 'Sides',
    name: 'Chapati (2)',
    img: '/assets/dishes/chapati.jpg',
    desc: 'Soft, freshly made',
    price: 100,
    tag: 'Best Value',
  },
  {
    cat: 'Sides',
    name: 'Garden salad',
    img: '/assets/dishes/garden_salad.jpg',
    desc: 'Greens, tomato, avocado',
    price: 350,
    tag: 'Fresh',
    isCold: true,
  },
  {
    cat: 'Sides',
    name: 'Sukuma wiki',
    img: '/assets/dishes/sukuma_wiki.jpg',
    desc: 'Sautéed with onions',
    price: 150,
    tag: '',
  },
  // Drinks
  {
    cat: 'Drinks',
    name: 'Fresh passion juice',
    img: '/assets/dishes/passion_juice.jpg',
    desc: '500ml, no added sugar',
    price: 250,
    tag: 'Fresh Pressed',
    isCold: true,
  },
  {
    cat: 'Drinks',
    name: 'Kenyan tea',
    img: '/assets/dishes/kenyan_tea.jpg',
    desc: 'Masala or plain',
    price: 120,
    tag: 'Hot & Spiced',
  },
  {
    cat: 'Drinks',
    name: 'Soda',
    img: '/assets/dishes/soda.jpg',
    desc: 'Coke, Fanta or Sprite',
    price: 100,
    tag: 'Chilled',
    isCold: true,
  },
  {
    cat: 'Drinks',
    name: 'House red wine',
    img: '/assets/dishes/red_wine.jpg',
    desc: 'Glass of red',
    price: 600,
    tag: '',
    isCold: true,
  },
];

export function formatKes(amount: number): string {
  return `KES ${amount.toLocaleString('en-KE')}`;
}

export function deliveryFeeFor(mode: TransportMode): number {
  return mode === 'Car' ? Math.round(SHOP.deliveryFee * 1.1) : SHOP.deliveryFee;
}

export function mapsSearchUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function mapsDirectionsUrl(query: string): string {
  return `https://google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`;
}
