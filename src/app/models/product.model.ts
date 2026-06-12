export interface Product {
  id: number;
  name: string;
  cat: string;
  emoji: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  badge: string;
  desc: string;
}

export interface CartItem extends Product {
  qty: number;
}

export interface Testimonial {
  name: string;
  role: string;
  rating: number;
  text: string;
  initials: string;
}
