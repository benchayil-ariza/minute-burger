/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  MapPin, 
  Phone, 
  Instagram, 
  Facebook, 
  Twitter, 
  ChevronRight, 
  Star, 
  Clock, 
  ArrowRight,
  Menu as MenuIcon,
  X,
  Plus,
  Minus,
  Trash2
} from 'lucide-react';
import { MENU_ITEMS, MenuItem } from './data/menu';

// Types
interface CartItem extends MenuItem {
  quantity: number;
}

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('Best Sellers');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(i => i.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(i => {
      if (i.id === id) {
        const newQty = Math.max(1, i.quantity + delta);
        return { ...i, quantity: newQty };
      }
      return i;
    }));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const categories = ['Best Sellers', 'Buy 1 Take 1', 'Premium Burgers', 'Add-ons & Drinks'];

  return (
    <div className="min-h-screen bg-cream selection:bg-primary selection:text-white">
      {/* Sticky Header */}
      <nav 
        id="navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-accent py-3 shadow-xl' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <a href="#" className="font-display text-2xl md:text-3xl font-bold text-secondary uppercase tracking-tighter flex items-center gap-2">
              <span className="bg-primary text-white p-1 rounded-sm rotate-2">MINUTE</span>
              <span className="text-white">BURGER</span>
            </a>
            
            <div className="hidden md:flex items-center gap-6 text-white/90 font-medium tracking-tight">
              <a href="#menu" className="hover:text-secondary transition-colors">Menu</a>
              <a href="#promos" className="hover:text-secondary transition-colors">Promos</a>
              <a href="#branches" className="hover:text-secondary transition-colors">Branches</a>
              <a href="#about" className="hover:text-secondary transition-colors">About Us</a>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-white hover:text-secondary transition-colors"
            >
              <ShoppingBag size={24} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-accent">
                  {cartCount}
                </span>
              )}
            </button>
            <button className="hidden md:block bg-secondary text-accent px-6 py-2 rounded-full font-bold hover:scale-105 transition-transform active:scale-95">
              Order Now
            </button>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-white"
            >
              {isMenuOpen ? <X size={28} /> : <MenuIcon size={28} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-accent pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6 text-white text-2xl font-display uppercase italic">
              <a href="#menu" onClick={() => setIsMenuOpen(false)}>Menu</a>
              <a href="#promos" onClick={() => setIsMenuOpen(false)}>Promos</a>
              <a href="#branches" onClick={() => setIsMenuOpen(false)}>Branches</a>
              <a href="#about" onClick={() => setIsMenuOpen(false)}>About Us</a>
              <button className="bg-secondary text-accent py-4 rounded-xl font-bold mt-4">Order Now</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* Hero Section */}
        <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-accent">
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary to-transparent" />
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
              className="absolute -right-24 -top-24 w-96 h-96 border-4 border-dashed border-secondary/30 rounded-full"
            />
          </div>

          <div className="max-w-7xl mx-auto px-4 md:px-8 w-full grid md:grid-cols-2 gap-12 items-center relative z-10">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block bg-primary/20 text-primary border border-primary/30 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-widest mb-6">
                🔥 Hot & Fresh Out of the Grill
              </span>
              <h1 className="font-display text-6xl md:text-8xl font-black text-white leading-none uppercase mb-6 italic">
                SULIT BURGERS <br />
                <span className="text-secondary">ANYTIME!</span>
              </h1>
              <p className="text-xl text-white/80 mb-8 max-w-lg leading-relaxed">
                Experience the authentic street-style flavor that Filipinos love. Delicious, affordable, and always "Buy 1 Take 1".
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="#menu" className="bg-primary text-white text-center px-10 py-5 rounded-full font-bold text-lg hover:scale-105 transition-all shadow-lg hover:shadow-primary/40 flex items-center justify-center gap-2">
                  Order Now <ArrowRight size={20} />
                </a>
                <a href="#menu" className="bg-white/10 text-white text-center px-10 py-5 rounded-full font-bold text-lg border border-white/20 hover:bg-white/20 transition-all backdrop-blur-sm">
                  View Menu
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative z-10">
                <img 
                  src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=1200" 
                  alt="Huge Burger" 
                  className="w-full h-auto drop-shadow-[0_35px_35px_rgba(227,24,55,0.4)]"
                  referrerPolicy="no-referrer"
                />
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1, duration: 0.5 }}
                  className="absolute -right-4 top-1/4 bg-secondary text-accent p-4 rounded-2xl shadow-xl rotate-12 border-4 border-accent font-black text-center leading-tight"
                >
                  BUY 1 <br /> TAKE 1
                </motion.div>
                <div className="absolute -left-8 bottom-1/4 bg-white p-4 rounded-2xl shadow-xl -rotate-6 border-4 border-accent hidden md:block">
                  <div className="flex items-center gap-1 text-primary mb-1">
                    {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="currentColor" />)}
                  </div>
                  <p className="text-accent font-bold text-sm">"Pinaka-sulit na burger!"</p>
                </div>
              </div>
              
              {/* Background Glow */}
              <div className="absolute inset-0 bg-primary/20 blur-[120px] rounded-full scale-150 pointer-events-none" />
            </motion.div>
          </div>
        </section>

        {/* Promo Section */}
        <section id="promos" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="text-center mb-16">
              <h2 className="font-display text-5xl md:text-6xl font-black italic uppercase text-accent mb-4">
                BIG DEALS, <span className="text-primary">BIGGER FLAVOR</span>
              </h2>
              <p className="text-gray-500 font-medium">Limited time offers you can't miss</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <motion.div 
                whileHover={{ y: -10 }}
                className="bg-accent rounded-[2rem] p-8 md:p-12 text-white relative overflow-hidden group shadow-2xl"
              >
                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div>
                    <span className="bg-primary text-white px-4 py-1.2 rounded-full text-sm font-black uppercase tracking-wider">Most Popular</span>
                    <h3 className="text-4xl md:text-5xl font-black mt-6 mb-4 font-display italic">DOUBLE UP <br /> WEDNESDAYS</h3>
                    <p className="text-white/70 text-lg mb-8 max-w-sm">Enjoy Buy 1 Take 1 on ALL Premium Burgers every Wednesday.</p>
                  </div>
                  <button className="bg-secondary text-accent w-fit px-8 py-4 rounded-full font-bold flex items-center gap-2 group-hover:scale-105 transition-transform">
                    Claim Deal <ArrowRight size={20} />
                  </button>
                </div>
                <div className="absolute top-1/2 -right-20 -translate-y-1/2 w-80 h-80 opacity-40 group-hover:rotate-12 transition-transform duration-500">
                   <img 
                    src="https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&q=80&w=600" 
                    alt="Promo" 
                    className="w-full h-full object-contain"
                    referrerPolicy="no-referrer"
                   />
                </div>
              </motion.div>

              <motion.div 
                whileHover={{ y: -10 }}
                className="bg-primary rounded-[2rem] p-8 md:p-12 text-white relative overflow-hidden group shadow-2xl"
              >
                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div>
                    <span className="bg-white/20 text-white border border-white/30 px-4 py-1.2 rounded-full text-sm font-black uppercase tracking-wider">Lunch Special</span>
                    <h3 className="text-4xl md:text-5xl font-black mt-6 mb-4 font-display italic">SULIT MEAL <br /> BUNDLES</h3>
                    <p className="text-white/90 text-lg mb-8 max-w-sm">Get a Burger, Fries, and Soda starting at only P99.</p>
                  </div>
                  <button className="bg-accent text-white w-fit px-8 py-4 rounded-full font-bold flex items-center gap-2 group-hover:scale-105 transition-transform">
                    Order Combo <ArrowRight size={20} />
                  </button>
                </div>
                <div className="absolute bottom-[-10%] -right-10 w-72 h-72 opacity-50 group-hover:-translate-y-4 transition-transform duration-500">
                   <img 
                    src="https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=600" 
                    alt="Promo" 
                    className="w-full h-full object-contain"
                    referrerPolicy="no-referrer"
                   />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section id="features" className="py-24 bg-cream">
           <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { icon: <Clock size={32} />, label: "Fast Service", desc: "Ready in 5 mins" },
                { icon: <MapPin size={32} />, label: "Wide Reach", desc: "600+ Branches" },
                { icon: <Star size={32} />, label: "Sulit Deals", desc: "Best value food" },
                { icon: <Phone size={32} />, label: "Easy Order", desc: "Via App or Site" }
              ].map((feature, i) => (
                <div key={i} className="text-center group">
                  <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center mx-auto mb-6 text-primary shadow-lg group-hover:bg-primary group-hover:text-white transition-all duration-300 transform group-hover:-rotate-6">
                    {feature.icon}
                  </div>
                  <h4 className="font-display font-black text-xl uppercase italic mb-2">{feature.label}</h4>
                  <p className="text-gray-500 text-sm">{feature.desc}</p>
                </div>
              ))}
           </div>
        </section>

        {/* Menu Section */}
        <section id="menu" className="py-24 bg-white relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
              <div>
                <h2 className="font-display text-5xl md:text-6xl font-black italic uppercase text-accent leading-tight">
                  OUR FULL <span className="text-primary tracking-tighter">LINEUP</span>
                </h2>
                <p className="text-gray-500 mt-2 font-medium">Grab your favorites or try something new today.</p>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-6 py-2.5 rounded-full font-bold whitespace-nowrap transition-all ${
                      activeCategory === cat 
                        ? 'bg-primary text-white shadow-lg shadow-primary/20 scale-105' 
                        : 'bg-cream text-accent/60 hover:bg-cream/80'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {MENU_ITEMS.filter(item => item.category === activeCategory).map((item) => (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-[2.5rem] p-6 shadow-xl hover:shadow-2xl transition-shadow border border-gray-100 group flex flex-col h-full"
                >
                  <div className="relative mb-6 overflow-hidden rounded-[2rem] aspect-square">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    {item.isPromo && (
                      <div className="absolute top-4 left-4 bg-secondary text-accent font-black text-[10px] uppercase px-3 py-1 rounded-full shadow-lg italic">
                        Buy 1 Take 1
                      </div>
                    )}
                  </div>
                  <div className="flex-1 flex flex-col">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-display font-black text-xl leading-tight uppercase italic">{item.name}</h3>
                      <p className="font-black text-primary text-xl">₱{item.price}</p>
                    </div>
                    <p className="text-gray-500 text-sm mb-6 flex-1">{item.description}</p>
                    <button 
                      onClick={() => addToCart(item)}
                      className="w-full bg-accent text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-primary transition-colors active:scale-95"
                    >
                      <Plus size={18} /> Add to Cart
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
            
            {/* View All Button (Decorative) */}
            <div className="mt-16 text-center">
              <button className="bg-cream text-accent px-12 py-5 rounded-full font-bold hover:bg-accent hover:text-white transition-all shadow-md">
                Load More Items
              </button>
            </div>
          </div>
          
          {/* Decorative background elements */}
          <div className="absolute top-1/4 -left-20 w-80 h-80 bg-secondary/10 blur-[100px] rounded-full" />
          <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-primary/10 blur-[100px] rounded-full" />
        </section>

        {/* Store Locator Design */}
        <section id="branches" className="py-24 bg-accent relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="font-display text-5xl md:text-6xl font-black italic uppercase text-white leading-tight mb-6">
                  FIND US <span className="text-secondary tracking-tighter">NEAR YOU</span>
                </h2>
                <p className="text-white/60 mb-10 text-lg">
                  With over 600 stores nationwide, we're probably just a few minutes a way from your cravings.
                </p>
                <div className="space-y-4 max-w-sm">
                  <div className="bg-white/10 p-4 rounded-2xl border border-white/20 flex items-center gap-4">
                    <MapPin className="text-secondary" />
                    <input 
                      type="text" 
                      placeholder="Enter your location..." 
                      className="bg-transparent border-none outline-none text-white w-full placeholder:text-white/30"
                    />
                  </div>
                  <button className="w-full bg-secondary text-accent py-5 rounded-2xl font-black uppercase italic text-lg shadow-xl hover:scale-[1.02] transition-transform">
                    Find Nearest Branch
                  </button>
                </div>
              </div>
              
              <div className="relative aspect-square md:aspect-video rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white/10">
                <img 
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1200" 
                  alt="City Map Placeholder" 
                  className="w-full h-full object-cover grayscale opacity-50"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    <div className="absolute -inset-8 bg-primary/40 blur-2xl rounded-full animate-pulse" />
                    <div className="bg-primary text-white p-4 rounded-full relative z-10 shadow-2xl">
                      <MapPin size={48} fill="currentColor" />
                    </div>
                  </div>
                </div>
                <div className="absolute bottom-6 left-6 right-6 bg-white/10 backdrop-blur-md p-6 rounded-[2rem] border border-white/20">
                  <p className="text-white/50 text-xs uppercase font-bold tracking-widest mb-1">Found Nearby</p>
                  <p className="text-white font-bold text-lg">Minute Burger - QC Circle Branch</p>
                  <p className="text-white/70 text-sm">Open 24 Hours • 1.2km away</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
             <h2 className="font-display text-4xl md:text-5xl font-black italic uppercase text-accent mb-16">
              WHY OUR <span className="text-primary">FANS LOVE US</span>
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { name: "Miguel Rivera", text: "Best value for money. Walang tatalo sa Buy 1 Take 1 ng MB! Lalo na yung Black Pepper burger.", rating: 5 },
                { name: "Sarah Santos", text: "Favorite midnight snack! Always fresh and juicy. The cheese burger is a classic.", rating: 5 },
                { name: "John Dave", text: "Sulit na sulit sa bulsa, lalo na kaming mga estudyante. Mabilis pa ang service.", rating: 4 }
              ].map((rev, i) => (
                <div key={i} className="bg-cream/40 p-10 rounded-[2.5rem] text-left border border-cream hover:bg-white hover:shadow-xl transition-all duration-300">
                  <div className="flex gap-1 text-secondary mb-6">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star key={j} size={18} fill={j < rev.rating ? "currentColor" : "none"} />
                    ))}
                  </div>
                  <p className="text-accent/80 text-lg mb-8 leading-relaxed italic">"{rev.text}"</p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center font-bold text-accent">
                      {rev.name[0]}
                    </div>
                    <div>
                      <p className="font-black italic uppercase text-sm">{rev.name}</p>
                      <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest">Verified Customer</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="py-12 md:py-24">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="bg-primary rounded-[3rem] p-10 md:p-20 text-center text-white relative overflow-hidden group shadow-2xl shadow-primary/30">
               <div className="relative z-10 flex flex-col items-center">
                  <h2 className="font-display text-5xl md:text-7xl font-black italic uppercase mb-8 leading-none">
                    CRAVING NA? <br />
                    <span className="text-secondary tracking-tighter">ORDER NA!</span>
                  </h2>
                  <button className="bg-accent text-white px-12 py-6 rounded-full font-black text-xl uppercase italic hover:scale-105 transition-all shadow-2xl hover:shadow-accent/40 group-hover:rotate-1">
                    Get My Burgers Now
                  </button>
               </div>
               
               {/* Pattern overlay */}
               <div className="absolute inset-0 opacity-10 pointer-events-none mix-blend-overlay">
                  <div className="grid grid-cols-12 gap-4 h-full">
                    {Array.from({ length: 24 }).map((_, i) => (
                      <div key={i} className="h-full border-r border-white" />
                    ))}
                  </div>
               </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-accent text-white py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 pb-16 border-b border-white/10">
            <div className="col-span-2 md:col-span-1">
              <a href="#" className="font-display text-3xl font-bold text-secondary uppercase tracking-tighter flex items-center gap-2 mb-8">
                <span className="bg-primary text-white p-1 rounded-sm rotate-2">MINUTE</span>
                <span>BURGER</span>
              </a>
              <p className="text-white/60 mb-8 max-w-xs">
                Savoring the authentic street-style Filipino flavor since 1982.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                  <Facebook size={20} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                  <Instagram size={20} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                  <Twitter size={20} />
                </a>
              </div>
            </div>
            
            <div>
              <h5 className="font-display font-black uppercase text-xl italic mb-6">Quick Links</h5>
              <ul className="space-y-3 text-white/60">
                <li><a href="#" className="hover:text-primary transition-colors">Home</a></li>
                <li><a href="#menu" className="hover:text-primary transition-colors">Our Menu</a></li>
                <li><a href="#branches" className="hover:text-primary transition-colors">Branches</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Franchising</a></li>
              </ul>
            </div>

            <div>
              <h5 className="font-display font-black uppercase text-xl italic mb-6">Support</h5>
              <ul className="space-y-3 text-white/60">
                <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">F.A.Q</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">App Support</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              </ul>
            </div>

            <div>
              <h5 className="font-display font-black uppercase text-xl italic mb-6">Contact</h5>
              <div className="space-y-4 text-white/60">
                <div className="flex gap-3">
                  <Phone size={18} className="text-primary shrink-0" />
                  <p>+63 (2) 8-MY-BURGER</p>
                </div>
                <div className="flex gap-3">
                  <MapPin size={18} className="text-primary shrink-0" />
                  <p>123 Burger St, Metro Manila, Philippines</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-white/40 text-sm">
            <p>© 2026 Minute Burger PH. All rights reserved.</p>
            <p>Designed with ❤️ for Sulit Lovers.</p>
          </div>
        </div>
      </footer>

      {/* Cart Sidebar */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-accent/60 backdrop-blur-sm z-[60]"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white z-[70] shadow-2xl flex flex-col"
            >
              <div className="p-6 bg-accent text-white flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <ShoppingBag className="text-secondary" />
                  <h2 className="font-display text-2xl font-black uppercase italic">Your Order</h2>
                </div>
                <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-white/10 rounded-full">
                  <X />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                    <ShoppingBag size={80} strokeWidth={1} className="mb-4" />
                    <p className="text-xl font-bold italic uppercase font-display">Your cart is empty</p>
                    <p className="text-sm">Start adding some Sulit burgers!</p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {cart.map(item => (
                      <div key={item.id} className="flex gap-4 group">
                        <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0 border border-gray-100">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between items-start">
                            <h3 className="font-bold text-accent italic leading-tight uppercase font-display">{item.name}</h3>
                            <button onClick={() => removeFromCart(item.id)} className="text-gray-300 hover:text-primary p-1">
                              <Trash2 size={16} />
                            </button>
                          </div>
                          <p className="text-primary font-bold mb-3">₱{item.price}</p>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center bg-cream rounded-full p-1 border border-cream shadow-inner">
                              <button 
                                onClick={() => updateQuantity(item.id, -1)}
                                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white text-accent transition-colors"
                              >
                                <Minus size={14} />
                              </button>
                              <span className="w-8 text-center font-bold">{item.quantity}</span>
                              <button 
                                onClick={() => updateQuantity(item.id, 1)}
                                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white text-accent transition-colors"
                              >
                                <Plus size={14} />
                              </button>
                            </div>
                            <p className="font-bold text-accent ml-auto">₱{item.price * item.quantity}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-6 bg-cream border-t border-gray-200">
                  <div className="space-y-2 mb-6">
                    <div className="flex justify-between text-gray-500">
                      <span>Subtotal</span>
                      <span>₱{cartTotal}</span>
                    </div>
                    <div className="flex justify-between text-gray-500">
                      <span>Service Fee</span>
                      <span>₱15</span>
                    </div>
                    <div className="flex justify-between text-2xl font-black font-display italic uppercase pt-2 border-t border-gray-200 text-accent">
                      <span>Total</span>
                      <span>₱{cartTotal + 15}</span>
                    </div>
                  </div>
                  <button className="w-full bg-primary text-white py-5 rounded-[2rem] font-black text-xl italic uppercase shadow-xl shadow-primary/30 hover:scale-[1.02] active:scale-95 transition-all">
                    Checkout Now
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
