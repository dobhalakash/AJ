import { Injectable, signal, computed } from '@angular/core';
import { Product, CartItem, Testimonial } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  readonly products: Product[] = [
    { id:1,  name:'AJ Pro Elite Bat',      cat:'cricket',    emoji:'🏏', price:4999,  oldPrice:6999,  rating:5,   reviews:234, badge:'hot',  desc:'English willow, premium grade A+. Full profile blade with a pronounced spine for extra power. Used by state-level cricketers.' },
    { id:2,  name:'Thunder Strike Bat',     cat:'cricket',    emoji:'🏏', price:3499,  oldPrice:4500,  rating:4.5, reviews:187, badge:'sale', desc:'Kashmir willow with excellent grain structure. Light pickup with excellent balance. Great for leather ball cricket.' },
    { id:3,  name:'Champions Guard Helmet', cat:'protective', emoji:'⛑️', price:2299,  oldPrice:2999,  rating:4.8, reviews:156, badge:'new',  desc:'Titanium grill with extended side protection. Meets BIS standards. Comfortable foam padding inside.' },
    { id:4,  name:'Pro Batting Gloves',     cat:'protective', emoji:'🧤', price:999,   oldPrice:1499,  rating:4.7, reviews:312, badge:'',     desc:'Genuine leather palm with superior grip. Breathable mesh back. Sizes: S, M, L, XL.' },
    { id:5,  name:'FIFA Match Football',    cat:'football',   emoji:'⚽', price:1799,  oldPrice:2200,  rating:4.6, reviews:98,  badge:'new',  desc:'FIFA quality approved. Hand-stitched panels, PU material for all weather performance. Size 5.' },
    { id:6,  name:'Power Batting Pads',     cat:'protective', emoji:'🦺', price:1599,  oldPrice:2100,  rating:4.5, reviews:143, badge:'',     desc:'Lightweight PE foam with 3-strap velcro system. Full knee protection. Sizes: Youth, Senior.' },
    { id:7,  name:'Adjustable Dumbbell Set',cat:'fitness',    emoji:'🏋️', price:3999,  oldPrice:5500,  rating:4.9, reviews:67,  badge:'hot',  desc:'5kg to 25kg per dumbbell. Chrome knurled grip. Rubber hex end caps. Perfect for home gym.' },
    { id:8,  name:'Resistance Band Kit',    cat:'fitness',    emoji:'💪', price:599,   oldPrice:899,   rating:4.6, reviews:221, badge:'sale', desc:'5 resistance levels. Natural latex material. Includes carry bag and workout guide.' },
    { id:9,  name:'AJ Sponsor Kit Bag',     cat:'accessories',emoji:'🎒', price:2199,  oldPrice:2899,  rating:4.7, reviews:89,  badge:'new',  desc:'Full-size cricket kit bag. Separate bat pocket, shoe compartment. Waterproof base. Shoulder straps.' },
    { id:10, name:'Handball Match Ball',    cat:'football',   emoji:'🤾', price:1299,  oldPrice:1699,  rating:4.4, reviews:55,  badge:'',     desc:'IHF approved size and weight. Synthetic leather exterior. Ideal for indoor and outdoor handball.' },
    { id:11, name:'Spike Cricket Shoes',    cat:'accessories',emoji:'👟', price:2799,  oldPrice:3500,  rating:4.8, reviews:178, badge:'hot',  desc:'Full-spike rubber studs for grass surfaces. Mesh upper for breathability. Sizes 6–12.' },
    { id:12, name:'Batting Tee Set',        cat:'cricket',    emoji:'🎯', price:799,   oldPrice:1199,  rating:4.3, reviews:44,  badge:'',     desc:'Heavy rubber base with height-adjustable tee. Perfect for solo practice sessions.' },
    { id:13, name:'Yoga Mat Premium',       cat:'fitness',    emoji:'🧘', price:899,   oldPrice:1299,  rating:4.7, reviews:165, badge:'new',  desc:'6mm thick TPE material. Non-slip surface on both sides. 183x61cm. Includes carry strap.' },
    { id:14, name:'Jump Rope Pro',          cat:'fitness',    emoji:'🪃', price:349,   oldPrice:499,   rating:4.5, reviews:298, badge:'sale', desc:'Ball-bearing handles for smooth spin. PVC coated cable. Adjustable length. Counter built-in.' },
    { id:15, name:'Stumps & Bails Set',     cat:'cricket',    emoji:'🏟️', price:1199,  oldPrice:1799,  rating:4.4, reviews:72,  badge:'',     desc:'Tournament-grade PVC stumps. Fluorescent bails. Set of 6 stumps + 4 bails + carrying case.' },
    { id:16, name:'Football Shin Guards',   cat:'protective', emoji:'🦵', price:449,   oldPrice:699,   rating:4.3, reviews:88,  badge:'',     desc:'Hard shell EVA foam with compression sleeve. Adjustable straps. Junior and Senior sizes.' },
    { id:17, name:'Cricket Ball Leather',   cat:'accessories',emoji:'🏏', price:599,   oldPrice:799,   rating:4.9, reviews:412, badge:'hot',  desc:'Genuine alum-tanned leather. 5.5oz machine stitched. Red and White variants. Used in club matches.' },
    { id:18, name:'Sports Water Bottle',    cat:'accessories',emoji:'🧴', price:399,   oldPrice:599,   rating:4.6, reviews:334, badge:'new',  desc:'1-litre BPA-free Tritan material. Leak-proof flip cap. Fits standard bottle cages.' },
    { id:19, name:'Arm Guard Pro',          cat:'protective', emoji:'🦾', price:699,   oldPrice:999,   rating:4.5, reviews:61,  badge:'',     desc:'Hard shell forearm protection with velcro strap. Lightweight, ventilated design.' },
    { id:20, name:'Volleyball Net Set',     cat:'football',   emoji:'🏐', price:1499,  oldPrice:1999,  rating:4.4, reviews:39,  badge:'sale', desc:'Steel-cable border, 9.5m regulation width. Easy tension adjustment. Includes 2 poles and ground stakes.' },
  ];

  readonly testimonials: Testimonial[] = [
    { name:'Vikas Thakur',  role:'State-Level Cricketer', rating:5, text:'The AJ Pro Elite bat has been a game-changer for my batting. The pickup is perfect and the grain quality is unmatched. Definitely worth every rupee!', initials:'VT' },
    { name:'Priya Nair',    role:'Football Coach',         rating:5, text:"I order all my team's gear from AJ Sports. The FIFA balls are top quality and the service is excellent. Fast delivery too!", initials:'PN' },
    { name:'Arjun Mehta',   role:'Fitness Trainer',        rating:5, text:'The resistance band kit and dumbbell set from AJ Sports are used in my fitness studio daily. Premium build, excellent quality.', initials:'AM' },
    { name:'Rohit Pandey',  role:'School Cricket Coach',   rating:5, text:'Best sports shop in Nagpur! The helmets and batting pads are BIS certified and the kids love them. Affordable and high quality.', initials:'RP' },
    { name:'Sneha Kapoor',  role:'Club Cricketer',         rating:5, text:"Got my Kashmir willow bat here and it's absolutely brilliant. The staff knows their cricket. Highly recommend AJ Sports!", initials:'SK' },
    { name:'Devraj Singh',  role:'Gym Owner',              rating:5, text:'Ordered bulk fitness equipment for my gym. Best wholesale pricing in the region and the equipment quality is imported-grade.', initials:'DS' },
  ];

  get featuredProducts(): Product[] {
    return [1, 3, 7, 11, 5, 9].map(id => this.products.find(p => p.id === id)!);
  }

  getStars(rating: number): string {
    return '★'.repeat(Math.floor(rating)) + (rating % 1 ? '½' : '');
  }

  getDiscount(product: Product): number {
    return product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;
  }
}
