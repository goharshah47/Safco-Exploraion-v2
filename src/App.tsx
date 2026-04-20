/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Search, 
  ShoppingCart, 
  User, 
  ChevronDown, 
  Phone, 
  Truck, 
  ShieldCheck, 
  Clock, 
  ArrowRight,
  Filter,
  Star,
  Package,
  Zap,
  Info,
  CircleCheck,
  Stethoscope,
  Scissors,
  Droplets,
  Syringe,
  Ghost,
  Wind
} from 'lucide-react';
import { motion } from 'motion/react';
import { useState, useRef } from 'react';

// --- Types ---
interface Product {
  id: number;
  name: string;
  brand: string;
  price: number;
  oldPrice?: number;
  image: string;
  discount?: string;
  tag?: string;
}

// --- Mock Data ---
const BEST_SELLERS: Product[] = [
  { id: 1, name: 'Nitrilex Soothe Nitrile Gloves', brand: 'SAFCO', price: 12.99, oldPrice: 15.19, discount: '19% OFF', tag: 'Best Seller', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=800&auto=format&fit=crop' },
  { id: 2, name: 'DuraSoft™ Procedure Masks', brand: 'SAFCO', price: 5.49, oldPrice: 6.99, discount: '21% OFF', tag: 'Low Stock', image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800&auto=format&fit=crop' },
  { id: 3, name: 'Multi-Use Diamond Burs Kit', brand: 'KERR', price: 35.99, oldPrice: 42.50, discount: '15% OFF', tag: 'Trending', image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=800&auto=format&fit=crop' },
  { id: 4, name: 'Tetric EvoCeram Composite', brand: 'IVOCLAR', price: 79.00, oldPrice: 99.00, discount: '20% OFF', image: 'https://images.unsplash.com/photo-1576091160550-2173bdd99625?q=80&w=800&auto=format&fit=crop' },
  { id: 5, name: 'RelyX™ Luting Cement', brand: '3M', price: 29.99, oldPrice: 34.75, discount: '14% OFF', image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=800&auto=format&fit=crop' },
  { id: 6, name: 'Septocaine® Articaine HCl', brand: 'SEPTODONT', price: 54.99, oldPrice: 61.99, discount: '11% OFF', tag: 'Popular', image: 'https://images.unsplash.com/photo-1551601651-2a8555f1a136?q=80&w=800&auto=format&fit=crop' },
];

const ALL_PRODUCTS: Product[] = [
  ...BEST_SELLERS,
  { id: 7, name: 'Prophy Paste Cups Assorted', brand: 'YOUNG DENTAL', price: 6.99, oldPrice: 8.49, discount: '18% OFF', image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=800&auto=format&fit=crop' },
  { id: 8, name: 'Vinyl Exam Gloves (Box of 100)', brand: 'SAFCO', price: 8.99, oldPrice: 11.99, discount: '25% OFF', tag: 'Trending', image: 'https://images.unsplash.com/photo-1629679019933-2c2c902e19a4?q=80&w=800&auto=format&fit=crop' },
  { id: 9, name: 'Diamond Bur Assorted Kit FG', brand: 'DENTSPLY SIRONA', price: 35.99, oldPrice: 42.50, discount: '15% OFF', image: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?q=80&w=800&auto=format&fit=crop' },
  { id: 10, name: 'Level 3 Procedure Masks (50ct)', brand: 'CROSSTEX', price: 5.49, oldPrice: 6.99, image: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?q=80&w=800&auto=format&fit=crop' },
];

const CATEGORIES = [
  { label: 'Infection Control', icon: <ShieldCheck className="w-6 h-6" />, deals: '180+ deals' },
  { label: 'Restorative', icon: <Stethoscope className="w-6 h-6" />, deals: '240+ deals' },
  { label: 'Preventives', icon: <Droplets className="w-6 h-6" />, deals: '120+ deals' },
  { label: 'Instruments', icon: <Scissors className="w-6 h-6" />, deals: '95+ deals' },
  { label: 'Anesthetics', icon: <Syringe className="w-6 h-6" />, deals: '60+ deals' },
  { label: 'Office Supplies', icon: <Package className="w-6 h-6" />, deals: '310+ deals' },
  { label: 'Equipment', icon: <Wind className="w-6 h-6" />, deals: '85+ deals' },
  { label: 'Clearance', icon: <Zap className="w-6 h-6" />, deals: '50+ deals' },
];

// --- Logo Component ---
const SafcoLogo = () => (
  <div className="flex items-center gap-1 flex-shrink-0 group cursor-pointer">
    <div className="relative w-12 h-14 translate-y-1">
      {/* Hand-tuned dots arc to match official logo with high fidelity */}
      <div className="absolute rounded-full bg-[#2b4b8c]/20" style={{ top: '0px', left: '16px', width: '4px', height: '4px' }}></div>
      <div className="absolute rounded-full bg-[#2b4b8c]/30" style={{ top: '6px', left: '10px', width: '5px', height: '5px' }}></div>
      <div className="absolute rounded-full bg-[#2b4b8c]/40" style={{ top: '14px', left: '6px', width: '6.5px', height: '6.5px' }}></div>
      <div className="absolute rounded-full bg-[#2b4b8c]/50" style={{ top: '24px', left: '4px', width: '8px', height: '8px' }}></div>
      <div className="absolute rounded-full bg-[#2b4b8c]/60" style={{ top: '35px', left: '6px', width: '9px', height: '9px' }}></div>
      <div className="absolute rounded-full bg-[#2b4b8c]/70" style={{ top: '44px', left: '11px', width: '10px', height: '10px' }}></div>
      <div className="absolute rounded-full bg-[#2b4b8c]/85" style={{ top: '50px', left: '20px', width: '11px', height: '11px' }}></div>
      <div className="absolute rounded-full bg-[#2b4b8c]/95" style={{ top: '50px', left: '31px', width: '12.5px', height: '12.5px' }}></div>
      <div className="absolute rounded-full bg-[#2b4b8c]" style={{ top: '45px', left: '44px', width: '14px', height: '14px' }}></div>
    </div>
    <div className="flex flex-col -ml-4 translate-x-4">
      <span className="text-[#2b4b8c] font-bold text-[42px] tracking-tighter leading-none italic">safco</span>
      <span className="text-[10px] font-bold text-slate-900 tracking-tight leading-none self-end -mt-0.5 mr-2">Dental Supply</span>
    </div>
  </div>
);

const ProductCard = ({ product }: { product: Product; key?: any }) => (
  <div className="bg-white border border-slate-200 rounded-lg p-4 flex flex-col group relative hover:shadow-xl hover:border-brand/30 transition-all duration-300">
    {product.discount && (
      <span className="absolute top-3 left-3 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase z-10 transition-transform group-hover:scale-110">
        {product.discount}
      </span>
    )}
    {product.tag && (
      <span className="absolute top-3 right-3 bg-slate-100 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded uppercase border border-slate-200 z-10">
        {product.tag}
      </span>
    )}
    <div className="h-48 flex items-center justify-center mb-4 overflow-hidden rounded-md relative">
      <img 
        src={product.image} 
        alt={product.name} 
        className="object-contain w-full h-full group-hover:scale-105 transition-transform duration-500" 
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-brand/5 opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
    <div className="flex-1">
      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">{product.brand}</p>
      <h3 className="text-sm font-medium text-slate-800 line-clamp-2 leading-tight mb-2 group-hover:text-brand transition-colors">
        {product.name}
      </h3>
    </div>
    <div className="mt-4">
      <div className="flex items-baseline gap-2 mb-3">
        <span className="text-lg font-bold text-slate-900">${product.price.toFixed(2)}</span>
        {product.oldPrice && (
          <span className="text-xs text-slate-400 line-through">${product.oldPrice.toFixed(2)}</span>
        )}
      </div>
      <button className="w-full bg-brand hover:bg-brand/90 active:bg-brand-dark text-white font-bold py-2.5 px-4 rounded-md flex items-center justify-center gap-2 transition-all text-sm group/btn">
        <ShoppingCart className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
        Add to Cart
      </button>
    </div>
  </div>
);

export default function App() {
  const [activeTab, setActiveTab] = useState('Infection Control');
  const allDealsRef = useRef<HTMLDivElement>(null);

  const scrollToAllDeals = () => {
    const target = document.getElementById('all-deals');
    if (target) {
      const headerOffset = 100; // Offset for sticky header + spacing
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* --- Top Bar --- */}
      <div className="bg-[#f0f4f9] border-b border-slate-200 text-[#3b5998] text-xs py-2 px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex justify-center items-center gap-8 font-bold">
          <span className="flex items-center gap-1.5"><Phone className="w-4 h-4" /> (800) 621-2178</span>
          <span className="flex items-center gap-1.5"><Truck className="w-4 h-4" /> Free Shipping on orders over $250</span>
        </div>
      </div>

      {/* --- Main Header --- */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-3.5">
          <div className="flex items-center justify-between gap-12">
            {/* Logo */}
            <SafcoLogo />

            {/* Search */}
            <div className="flex-1 max-w-2xl relative">
              <div className="flex w-full ring-1 ring-brand rounded-md overflow-hidden">
                <input 
                  type="text" 
                  placeholder="Search by product name or item number" 
                  className="w-full pl-4 pr-12 py-2.5 text-slate-600 text-sm focus:outline-none"
                />
                <button className="bg-[#1b4e9b] px-6 text-white hover:bg-brand transition-colors">
                  <Search className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Account & Cart */}
            <div className="flex items-center gap-8 flex-shrink-0">
              <div className="flex items-center gap-2 group cursor-pointer">
                <div className="w-7 h-7 rounded bg-slate-100 flex items-center justify-center text-slate-500 font-bold text-[10px] uppercase">
                  SD
                </div>
                <span className="text-sm font-bold text-slate-700 leading-none flex items-center gap-1 group-hover:text-brand">
                  Safco Dental <ChevronDown className="w-4 h-4 text-slate-400" />
                </span>
              </div>
              <div className="relative group cursor-pointer flex items-center gap-2">
                <div className="relative">
                  <ShoppingCart className="w-7 h-7 text-slate-700" />
                  <span className="absolute -top-1.5 -right-1.5 bg-[#1b4e9b] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">3</span>
                </div>
                <span className="text-sm font-bold text-slate-700">Cart</span>
              </div>
            </div>
          </div>
        </div>

        {/* --- Navigation --- */}
        <nav className="border-t border-slate-100 bg-white">
          <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center h-12">
            <div className="flex items-center gap-8 h-full">
              <button className="flex items-center gap-2 text-sm font-bold text-slate-700 hover:text-brand h-9 px-4 bg-slate-50 rounded-md">
                All Products <ChevronDown className="w-4 h-4 text-slate-400" />
              </button>
              {[
                'Restorative & Preventives',
                'Services & Equipment',
                'Laboratory',
                'Endodontics',
              ].map(item => (
                <button key={item} className="flex items-center gap-1 text-sm font-bold text-slate-700 hover:text-brand h-full">
                  {item} <ChevronDown className="w-4 h-4 text-slate-400" />
                </button>
              ))}
              <div className="flex items-center gap-6 h-full">
                <span className="text-brand font-bold text-sm border border-brand/30 px-4 py-1.5 rounded-full flex items-center gap-2 hover:bg-brand-light transition-colors cursor-pointer">
                  <Scissors className="w-4 h-4" /> Personalized
                </span>
                <span className="text-sm font-bold text-slate-700 hover:text-brand cursor-pointer">Quick Order</span>
                <span className="text-sm font-bold text-slate-700 hover:text-brand cursor-pointer">Order History</span>
              </div>
            </div>
          </div>
        </nav>
      </header>

      {/* --- Hero --- */}
      <section className="relative bg-brand overflow-hidden py-16 md:py-24 px-4 md:px-8">
        {/* Background Mask Texture */}
        <div className="absolute inset-0 opacity-20 bg-[url('https://picsum.photos/seed/dental-mask/1920/1080')] bg-cover bg-center mix-blend-overlay" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand via-brand/80 to-transparent" />

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col items-start max-w-2xl"
          >
            <div className="flex gap-2 mb-6">
              <span className="bg-white/10 backdrop-blur-sm border border-white/20 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1">
                <Truck className="w-3 h-3" /> Free Shipping
              </span>
              <span className="bg-white/10 backdrop-blur-sm border border-white/20 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1">
                <Zap className="w-3 h-3" /> Buy More, Save More
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-white leading-[1.1] mb-6 tracking-tight">
              Save More on Everyday <br />
              <span className="text-blue-200">Dental Supplies</span>
            </h1>
            <p className="text-lg text-blue-100 mb-10 max-w-xl font-medium opacity-90">
              Bulk discounts, bundles & limited-time offers on 30,000+ products delivered straight to your clinic.
            </p>
            <button 
              onClick={scrollToAllDeals}
              className="bg-white hover:bg-slate-50 text-brand px-8 py-3.5 rounded-md font-black text-sm uppercase transition-all shadow-xl hover:shadow-2xl active:scale-95"
            >
              Shop Deals
            </button>
          </motion.div>
        </div>
      </section>

      {/* --- Floating Promo Bar & Banners --- */}
      <section className="bg-[#f0f4f9] border-b border-slate-200 py-6">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-xs font-bold text-slate-600 gap-4 mb-8">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 bg-brand rounded-full flex items-center justify-center text-white p-1">
                <ShieldCheck className="w-full h-full" />
              </div>
              Unlock exclusive pricing and bulk discounts for your clinic
            </div>
            <a href="#" className="text-brand flex items-center gap-1 hover:underline">
              Sign in / Create account <ArrowRight className="w-3 h-3" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: 'Bulk Discounts Available', category: 'Gloves & PPE', promo: 'SAVE 15-25%', color: 'bg-white', url: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=400&auto=format&fit=crop' },
              { label: 'Buy More, Save More', category: 'Infection Control', promo: 'MIX & MATCH', color: 'bg-white', url: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?q=80&w=400&auto=format&fit=crop' },
              { label: 'Up to 30% Off', category: 'Burs & Diamonds', promo: 'STOCK UP', color: 'bg-white', url: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=400&auto=format&fit=crop' },
              { label: 'Buy 3 Get 1 Free', category: 'Composites', promo: 'LIMITED TIME', color: 'bg-white', url: 'https://images.unsplash.com/photo-1576091160550-2173bdd99625?q=80&w=400&auto=format&fit=crop' },
            ].map((banner, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className={`${banner.color} rounded-xl p-4 flex items-center gap-4 border border-slate-200 shadow-sm hover:shadow-md transition-shadow group cursor-pointer`}
              >
                <div className="w-14 h-14 rounded-lg bg-slate-50 flex-shrink-0 overflow-hidden border border-slate-100 p-1">
                  <img 
                    src={banner.url} 
                    alt={banner.category} 
                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="block text-[9px] font-black text-brand uppercase tracking-widest mb-0.5">{banner.promo}</span>
                  <p className="text-xs font-black text-slate-800 truncate mb-0.5">{banner.label}</p>
                  <p className="text-[10px] text-slate-400 font-bold truncate mb-2">{banner.category}</p>
                  <span className="text-[10px] font-black text-brand flex items-center gap-1 group-hover:gap-2 transition-all">
                    Shop Now <ArrowRight className="w-2.5 h-2.5" />
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- REQ 3: Shop Deals by Category (Bubbles) --- */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-lg font-bold text-slate-800 mb-8 px-2 md:px-0">Shop Deals by Category</h2>
          <div className="grid grid-cols-4 md:grid-cols-8 gap-4 px-2 md:px-0">
            {CATEGORIES.map((cat, i) => (
              <motion.div 
                key={cat.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                viewport={{ once: true }}
                className="flex flex-col items-center group cursor-pointer"
              >
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border border-slate-100 bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-brand group-hover:text-white group-hover:shadow-md transition-all duration-300">
                  {cat.icon}
                </div>
                <span className="mt-3 text-[11px] md:text-sm font-bold text-slate-700 text-center leading-tight group-hover:text-brand transition-colors">
                  {cat.label}
                </span>
                <span className="text-[10px] text-slate-400 font-medium">{cat.deals}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Best Sellers --- */}
      <section className="py-12 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex justify-between items-end mb-6">
            <div>
              <h2 className="text-lg font-bold text-slate-800 tracking-tight">Best Sellers on Sale</h2>
              <p className="text-xs text-slate-400 font-medium">Top-rated products at unbeatable prices</p>
            </div>
            <a href="#" className="text-brand text-xs font-bold flex items-center gap-1 hover:underline">
              View All <ArrowRight className="w-3 h-3" />
            </a>
          </div>

          <div className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-none">
            {['Infection Control', 'Restorative', 'Office Supplies', 'Equipment'].map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                  activeTab === tab 
                    ? 'bg-brand text-white shadow-md' 
                    : 'bg-white text-slate-500 border border-slate-200 hover:border-brand/40'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {BEST_SELLERS.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* --- Featured Deals 2x2 --- */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-lg font-bold text-slate-800 mb-6">Featured Deals</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Gloves & PPE', promo: '25% OFF', desc: 'Stock up on essentials', color: 'bg-blue-50', url: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=400&auto=format&fit=crop' },
              { title: 'Composites', promo: 'Buy 3 Get 1 FREE', desc: 'Top brands included', color: 'bg-emerald-50', url: 'https://images.unsplash.com/photo-1576091160550-2173bdd99625?q=80&w=400&auto=format&fit=crop' },
              { title: 'Burs & Diamonds', promo: 'Up to 30% OFF', desc: 'Bulk pricing available', color: 'bg-amber-50', url: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=400&auto=format&fit=crop' },
              { title: 'Anesthetics', promo: 'Save $10', desc: 'On orders over $100', color: 'bg-purple-50', url: 'https://images.unsplash.com/photo-1551601651-2a8555f1a136?q=80&w=400&auto=format&fit=crop' },
            ].map((deal, i) => (
              <div key={i} className={`${deal.color} rounded-xl p-6 relative overflow-hidden group border border-slate-100 flex flex-col justify-between h-48`}>
                <div className="relative z-10 flex flex-col items-start">
                  <span className="bg-white/90 backdrop-blur-sm text-brand text-[10px] font-black px-2 py-0.5 rounded shadow-sm mb-2 border border-brand/10">
                    {deal.promo}
                  </span>
                  <h3 className="text-lg font-black text-slate-800 mb-1">{deal.title}</h3>
                  <p className="text-xs text-slate-500 font-medium mb-4">{deal.desc}</p>
                  <a href="#" className="text-brand text-xs font-black flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Shop Now <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
                <img 
                  src={deal.url} 
                  alt={deal.title} 
                  className="absolute -right-4 -bottom-4 w-32 h-32 opacity-80 group-hover:scale-110 transition-transform duration-500 object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Reward Banner --- */}
      <section className="bg-brand-light/40 py-6">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 py-4 px-6 md:px-10 bg-white shadow-sm border border-slate-100 rounded-2xl">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center text-brand">
                <Star className="w-6 h-6 fill-brand/20" />
              </div>
              <div>
                <h3 className="text-sm md:text-lg font-black text-slate-800">Earn Rewards on Every Order</h3>
                <p className="text-xs text-slate-400 font-medium">Save even more with our loyalty program — points on every purchase</p>
              </div>
            </div>
            <button className="bg-brand hover:bg-brand/90 text-white font-black px-10 py-2.5 rounded-lg text-sm uppercase transition-all whitespace-nowrap shadow-md">
              Join Now
            </button>
          </div>
        </div>
      </section>

      {/* --- REQ 2: Additional Promotional Banners (4 Banners) --- */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Infection Control', promo: 'Buy 5 Get 1 FREE', desc: 'Sanitizers & Disinfectants', color: 'from-blue-50 to-indigo-50', url: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?q=80&w=400&auto=format&fit=crop' },
              { title: 'Endodontics', promo: 'UP TO 20% OFF', desc: 'Files, Reamers & Seals', color: 'from-rose-50 to-orange-50', url: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=400&auto=format&fit=crop' },
              { title: 'Oral Care Bundles', promo: 'Save $50', desc: 'On orders over $500', color: 'from-teal-50 to-cyan-50', url: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=400&auto=format&fit=crop' },
              { title: 'Whitening Kits', promo: 'Special $29.99', desc: 'Professional strength', color: 'from-amber-50 to-yellow-50', url: 'https://images.unsplash.com/photo-1551601651-2a8555f1a136?q=80&w=400&auto=format&fit=crop' },
            ].map((banner, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className={`bg-gradient-to-br ${banner.color} rounded-2xl p-6 border border-slate-100 overflow-hidden group relative flex flex-col justify-between h-52`}
              >
                <div className="relative z-10">
                  <span className="text-[9px] font-black text-slate-400 mb-1 tracking-widest uppercase">{banner.desc}</span>
                  <h3 className="text-lg font-black text-slate-800 leading-tight mb-2">{banner.title}</h3>
                  <div className="bg-white/80 backdrop-blur-sm self-start inline-block px-2 py-1 rounded text-brand font-black text-xs mb-4">
                    {banner.promo}
                  </div>
                </div>
                <div className="flex items-center justify-between relative z-10">
                  <button className="text-xs font-black text-brand flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Shop Now <ArrowRight className="w-3 h-3" />
                  </button>
                  <img 
                    src={banner.url} 
                    alt={banner.title} 
                    className="absolute -right-6 -bottom-6 w-24 h-24 object-contain group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Nav Bar Action Links --- */}
      <div className="bg-white border-b border-slate-100 py-6">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none">
            {[
              { label: 'Bulk Deals', icon: <Package className="w-4 h-4" /> },
              { label: 'Clearance', icon: <Zap className="w-4 h-4" /> },
              { label: 'New Deals', icon: <CircleCheck className="w-4 h-4" /> },
              { label: 'Seasonal', icon: <Droplets className="w-4 h-4" /> },
              { label: 'Bundles', icon: <ChevronDown className="w-4 h-4" /> },
            ].map(item => (
              <button key={item.label} className="bg-white border border-slate-200 rounded-full px-5 py-2 flex items-center gap-2 text-xs font-bold text-slate-500 hover:border-brand hover:text-brand transition-all flex-shrink-0 shadow-sm active:scale-95">
                <span className="text-brand/60">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* --- REQ 1: All Deals Section (Landing for Hero CTA) --- */}
      <div id="scroll-target" className="relative -top-32" />
      <section ref={allDealsRef} id="all-deals" className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-black text-slate-800">All Deals</h2>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 text-slate-400 cursor-pointer">
                <Filter className="w-4 h-4" />
                <ArrowRight className="w-4 h-4 rotate-90" />
              </div>
              <select className="border border-slate-200 rounded-md text-xs font-bold py-1.5 px-3 focus:outline-none focus:ring-1 focus:ring-brand">
                <option>Best Deals</option>
                <option>Newest</option>
                <option>Price: Low to High</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-8">
            {/* Sidebar Filters */}
            <aside className="w-full md:w-64 space-y-8 flex-shrink-0">
              <div>
                <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest mb-4">Category</h4>
                <ul className="space-y-2.5">
                  {['All Deals', 'Infection Control', 'Restorative', 'Preventive', 'Equipment', 'Anesthetics', 'Office Supplies', 'Clearance'].map((cat, i) => (
                    <li key={cat} className={`text-xs font-medium cursor-pointer py-2 px-3 rounded-md transition-colors ${i === 0 ? 'bg-brand-light text-brand font-bold' : 'text-slate-500 hover:bg-slate-50 hover:text-brand'}`}>
                      {cat}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest mb-4">Price Range</h4>
                <div className="flex items-center gap-2">
                  <input type="text" placeholder="Min" className="w-full border border-slate-200 rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-brand outline-none" />
                  <span className="text-slate-300">—</span>
                  <input type="text" placeholder="Max" className="w-full border border-slate-200 rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-brand outline-none" />
                </div>
              </div>

              <div>
                <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest mb-4">Brand</h4>
                <div className="space-y-3">
                  {['3M', 'Safco', 'Kerr', 'Dentsply Sirona', 'Septodont', 'Ivoclar', 'GC America'].map(brand => (
                    <label key={brand} className="flex items-center gap-3 group cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 border-slate-300 rounded text-brand focus:ring-brand" />
                      <span className="text-xs font-medium text-slate-600 group-hover:text-brand transition-colors">{brand}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest mb-4">Discount</h4>
                <div className="space-y-3">
                  {['10% or more', '20% or more', '30% or more', 'Buy & Save', 'Bundle Deals'].map(disc => (
                    <label key={disc} className="flex items-center gap-3 group cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 border-slate-300 rounded text-brand focus:ring-brand" />
                      <span className="text-xs font-medium text-slate-600 group-hover:text-brand transition-colors">{disc}</span>
                    </label>
                  ))}
                </div>
              </div>
            </aside>

            {/* PLP Grid */}
            <div className="flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {ALL_PRODUCTS.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
              <div className="mt-12 flex flex-col items-center">
                <button className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-12 py-3 rounded-lg text-sm transition-colors border border-slate-200 shadow-sm active:scale-95">
                  Load More Deals
                </button>
                <p className="text-[10px] text-slate-400 font-medium mt-4">Showing 8 of 12 deals</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Footer Upgrade --- */}
      <footer className="border-t border-slate-200">
        {/* Newsletter Section */}
        <div className="bg-[#f8fafc] py-12 border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 md:px-8 text-center space-y-6">
            <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Sign up for Exclusive Savings!</h2>
            <div className="max-w-xl mx-auto flex shadow-sm rounded-lg overflow-hidden border border-slate-200">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 px-6 py-3.5 bg-white text-sm focus:outline-none"
              />
              <button className="bg-[#1b4e9b] hover:bg-brand text-white font-bold px-10 py-3.5 transition-colors text-sm">Subscribe</button>
            </div>
            <p className="text-xs text-slate-500 font-medium">Get exclusive offers, current specials, new product announcements and more!</p>
          </div>
        </div>

        {/* Flyer Row */}
        <div className="py-8 bg-white border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="flex flex-wrap justify-center gap-4">
              {[
                'Request a Catalog',
                'Q3 Sales Flyer',
                'Q3 ODA Sales Flyer',
                'Q3 Endo Sales Flyer',
                'August Sales Flyer',
                'August ODA Sales Flyer',
              ].map(item => (
                <button key={item} className="px-6 py-2.5 bg-white border border-slate-200 rounded-md text-xs font-bold text-slate-600 hover:border-brand hover:text-brand transition-all shadow-sm">
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 bg-white">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-12">
            {/* Brand Column */}
            <div className="md:col-span-1 space-y-6">
              <SafcoLogo />
              <div className="space-y-4">
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  More Products. More Savings.<br />Delivered.
                </p>
                <div className="flex items-center gap-4">
                  {[User, Star, Search, Phone].map((Icon, i) => (
                    <div key={i} className="w-8 h-8 rounded-full bg-slate-400 flex items-center justify-center text-white hover:bg-brand transition-colors cursor-pointer">
                      <Icon className="w-4 h-4" />
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-3 pt-4">
                <div className="flex items-center gap-3 text-xs font-bold text-slate-700">
                  <Phone className="w-4 h-4 text-slate-400" /> 800-621-2178
                </div>
                <div className="flex items-center gap-3 text-xs font-bold text-slate-700">
                  <span className="w-4 h-4 flex items-center justify-center"><Phone className="w-3 h-3 text-slate-400 rotate-90" /></span> 847-495-7494
                </div>
                <div className="flex items-center gap-3 text-xs font-bold text-slate-700">
                  <ShieldCheck className="w-4 h-4 text-slate-400" /> 800-899-9954
                </div>
                <div className="flex items-center gap-3 text-xs font-bold text-slate-700">
                  <Wind className="w-4 h-4 text-slate-400" /> customerservice@safcodental.com
                </div>
              </div>
            </div>

            {/* Link Columns */}
            {[
              { title: 'ABOUT US', links: ['About Safco', 'Safco History', 'Careers', 'Contact Us', 'Women in Dentistry'] },
              { title: 'MY ACCOUNT', links: ['Make a payment', 'Manage Payment Options', 'My Balance', 'Shopping Lists', 'Order History', 'Start a Return', 'Track Orders'] },
              { title: 'CUSTOMER SERVICE', links: ['Manufacturer Partners', 'Meet Customer Service', 'FAQs', 'Shipping Policy', 'Return Policy'] },
              { title: 'SERVICES & RESOURCES', links: ['In-office Repair & Service', 'Hand-piece Repair', 'Financial Services', 'Klas Solutions', 'Blog', 'Popular Dental Products', 'Webinars', 'Sitemap'] },
            ].map(section => (
              <div key={section.title}>
                <h4 className="text-[11px] font-black text-slate-800 uppercase tracking-widest mb-6">{section.title}</h4>
                <ul className="space-y-3">
                  {section.links.map(link => (
                    <li key={link} className="text-[11px] text-slate-500 hover:text-brand cursor-pointer font-medium transition-colors">{link}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Payment Icons */}
          <div className="mt-12 flex justify-end gap-3">
            <div className="px-3 py-1 rounded bg-white text-[#1a1f71] text-[10px] font-black border border-slate-200 flex items-center">VISA</div>
            <div className="px-3 py-1 rounded bg-[#eb001b] text-white text-[10px] font-black border border-slate-200 flex items-center">MasterCard</div>
            <div className="px-3 py-1 rounded bg-[#006fcf] text-white text-[10px] font-black border border-slate-200 flex items-center">AMEX</div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="bg-white border-t border-slate-100 py-6">
          <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-[11px] font-medium text-slate-500">
              <a href="#" className="hover:text-brand">Privacy Policy</a>
              <span className="text-slate-300">|</span>
              <a href="#" className="hover:text-brand text-slate-700 font-bold">Do Not Sell My Personal Information</a>
              <span className="text-slate-300">|</span>
              <a href="#" className="hover:text-brand">Terms of Sale</a>
              <span className="text-slate-300">|</span>
              <a href="#" className="hover:text-brand">Email Preferences</a>
            </div>
            <p className="text-[11px] text-slate-500 font-medium">© 2025 Safco Dental Supply LLC. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* --- Floating Elements --- */}
      <button className="fixed bottom-6 right-6 z-50 bg-[#2b4b8c] hover:bg-[#1b4e9b] text-white px-5 py-2.5 rounded-md shadow-2xl flex items-center gap-2 text-sm font-bold active:scale-95 transition-all">
        <Wind className="w-4 h-4 fill-white" /> Message <span className="opacity-30">•••</span>
      </button>
    </div>
  );
}
