"use client";

import React from "react";
import Link from "next/link";
import { Search, ShoppingBag, User, ArrowRight, Minus } from "lucide-react";
import { motion } from "framer-motion";

const categories = [
  { name: "Nouveautés", href: "/nouveautes" },
  { name: "Vêtements", href: "/vetements" },
  { name: "Jeans", href: "/jeans" },
  { name: "Chemise", href: "/chemise" },
  { name: "Accessoires", href: "/accessoires" },
];

const PRODUCTS = [
  { id: 1, name: "Veste Denim Heavy", price: "89€", color: "Noir Anthracite", img: "https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { id: 2, name: "Pantalon Cargo Slim", price: "59€", color: "Gris Sidéral", img: "https://images.pexels.com/photos/297933/pexels-photo-297933.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { id: 3, name: "Chemise Oxford Raw", price: "45€", color: "Blanc Pur", img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=800" },
  { id: 4, name: "T-shirt Heavy Cotton", price: "29€", color: "Beige Sable", img: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800" },
];

export default function MarketPage() {
  return (
    <div className="min-h-screen bg-[#0D0D0D] text-[#E5E5E5] selection:bg-[#C5A028] selection:text-black font-sans">
      
      {/* 1. GOLD MARQUEE BAR */}
      <div className="bg-gradient-to-r from-[#B8860B] via-[#F1D592] to-[#B8860B] py-2 shadow-lg overflow-hidden relative z-[60]">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          className="flex gap-20 whitespace-nowrap text-[9px] font-black uppercase tracking-[0.5em] text-black italic"
        >
          <span>Livraison offerte dès 80€ — Retours 30 jours — Maison de Luxe 2026 — Exclusivité Gold Atelier</span>
          <span>Livraison offerte dès 80€ — Retours 30 jours — Maison de Luxe 2026 — Exclusivité Gold Atelier</span>
        </motion.div>
      </div>

      {/* 2. STICKY HEADER (NAV + CATEGORIES) */}
      <header className="sticky top-0 z-50 shadow-2xl">
        {/* TOP NAV */}
        <nav className="bg-[#0D0D0D]/95 backdrop-blur-xl border-b border-[#C5A028]/10 px-6 md:px-16 py-6 flex items-center justify-between">
          <div className="flex items-center gap-4 cursor-pointer group">
            <div className="h-6 w-[1px] bg-[#C5A028] rotate-[25deg] group-hover:rotate-0 transition-transform duration-500" />
            <div className="text-2xl font-serif italic tracking-tighter text-[#F1D592]">
              Ma<span className="text-white">Boutique</span>
            </div>
          </div>

          <div className="flex items-center gap-8">
            <User size={18} className="text-white/40 hover:text-[#F1D592] cursor-pointer transition" />
            <div className="relative group cursor-pointer">
              <ShoppingBag size={20} className="text-[#C5A028] hover:scale-110 transition-transform" />
              <span className="absolute -top-2 -right-2 text-[9px] font-black text-[#F1D592] bg-black/50 px-1 rounded-full">02</span>
            </div>
          </div>
        </nav>

        {/* CATEGORY BAR (FIXED VERSION) */}
        <div className="bg-[#0A0A0A] border-b border-[#C5A028]/10 px-4 py-4">
          <div className="flex flex-wrap items-center justify-center gap-x-6 md:gap-x-12 gap-y-3">
            {categories.map((cat) => (
              <Link key={cat.name} href={cat.href} className="group relative">
                <span className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] text-white/40 group-hover:text-[#F1D592] transition-colors italic">
                  {cat.name}
                </span>
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#F1D592] transition-all duration-500 group-hover:w-full shadow-[0_0_10px_#F1D592]" />
              </Link>
            ))}
          </div>
        </div>
      </header>

      {/* 3. HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden border-b border-[#C5A028]/5 bg-[#0D0D0D]">
        <div className="container mx-auto px-8 md:px-16 z-10 grid lg:grid-cols-2 gap-16 items-center py-20">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="flex items-center gap-4 mb-8">
              <Minus className="text-[#C5A028]" />
              <span className="text-[10px] font-bold tracking-[0.7em] text-[#C5A028] uppercase text-glow-gold">Atelier de Prestige</span>
            </div>
            
            <h1 className="text-6xl md:text-[7.5vw] font-serif italic leading-[0.9] mb-10 text-white">
              Éclat <br />
              <span className="text-[#F1D592] not-italic font-light opacity-90">Solaire.</span>
            </h1>
            
            <p className="text-[11px] font-light tracking-[0.2em] text-white/40 max-w-xs mb-12 leading-loose italic">
              Redéfinissez votre silhouette avec des pièces d'exception, où chaque couture raconte une histoire de luxe.
            </p>

            <button className="relative group overflow-hidden border border-[#C5A028]/30 px-14 py-6 transition-all duration-700">
              <span className="relative z-10 text-[10px] font-black tracking-[0.5em] text-[#F1D592] group-hover:text-black transition-colors">
                SHOP THE COLLECTION
              </span>
              <div className="absolute inset-0 bg-[#F1D592] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
            </button>
          </motion.div>

          <div className="relative h-[60vh] md:h-[75vh] group">
            <div className="absolute inset-0 border-[0.5px] border-[#C5A028]/20 m-6 z-20 pointer-events-none group-hover:m-2 transition-all duration-1000" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-transparent z-10" />
            <img 
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200" 
              className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition duration-[2s] ease-in-out"
              alt="Luxury Fashion"
            />
          </div>
        </div>
      </section>

      {/* 4. PRODUCTS GRID */}
      <section className="py-32 px-6 md:px-16 bg-[#0A0A0A]">
        <div className="flex flex-col items-center mb-24 text-center">
          <h2 className="text-xs font-bold tracking-[0.8em] text-[#C5A028] mb-6 uppercase">La Sélection Privée</h2>
          <div className="h-[1px] w-32 bg-gradient-to-r from-transparent via-[#C5A028]/40 to-transparent" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-20">
          {PRODUCTS.map((p) => (
            <motion.div 
              key={p.id}
              whileHover={{ y: -10 }}
              className="group"
            >
              <div className="relative aspect-[3/4] mb-8 overflow-hidden bg-[#121212] border border-white/5">
                <img 
                  src={p.img} 
                  className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-110 transition duration-[1.5s] ease-out" 
                  alt={p.name}
                />
                
                {/* Floating Price Tag */}
                <div className="absolute top-0 right-0 bg-[#C5A028] text-black px-4 py-2 font-serif italic text-sm font-bold">
                  {p.price}
                </div>

                <div className="absolute bottom-0 left-0 w-full p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-black/80 backdrop-blur-md border-t border-[#C5A028]/20">
                  <button className="w-full py-4 text-[9px] font-black tracking-[0.3em] uppercase text-[#F1D592] hover:text-white transition-colors">
                    AJOUTER AU PANIER +
                  </button>
                </div>
              </div>
              
              <div className="space-y-2">
                <h3 className="text-[11px] font-bold tracking-[0.3em] uppercase text-white/90">{p.name}</h3>
                <div className="flex items-center gap-3">
                  <div className="h-[1px] w-6 bg-[#C5A028]/30" />
                  <p className="text-[9px] font-serif italic text-white/30 tracking-widest uppercase">{p.color}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. LUXURY FOOTER */}
      <footer className="border-t border-[#C5A028]/10 bg-[#0D0D0D] px-8 md:px-16 py-28">
        <div className="grid md:grid-cols-4 gap-16">
          
          <div className="col-span-1 md:col-span-2 space-y-8">
            <div className="text-4xl font-serif italic text-[#F1D592]">MaBoutique</div>
            <p className="text-[10px] leading-relaxed tracking-[0.2em] text-white/30 max-w-sm italic font-light">
              L'excellence du prêt-à-porter masculin. Design contemporain et finitions artisanales depuis 2026.
            </p>
          </div>

          <div className="space-y-6">
            <h4 className="text-[10px] font-bold tracking-[0.4em] text-[#C5A028] uppercase">Explore</h4>
            <ul className="space-y-3 text-[10px] text-white/40 tracking-[0.2em] font-medium uppercase">
              <li className="hover:text-[#F1D592] cursor-pointer transition">Collections</li>
              <li className="hover:text-[#F1D592] cursor-pointer transition">L'Atelier</li>
              <li className="hover:text-[#F1D592] cursor-pointer transition">Contact</li>
            </ul>
          </div>

          <div className="space-y-8">
            <h4 className="text-[10px] font-bold tracking-[0.4em] text-[#C5A028] uppercase">Newsletter</h4>
            <div className="flex items-center border-b border-[#C5A028]/20 pb-3 group">
              <input 
                type="email" 
                placeholder="VOTRE ADRESSE EMAIL" 
                className="bg-transparent outline-none text-[9px] w-full placeholder:text-white/20 tracking-widest text-white" 
              />
              <ArrowRight size={14} className="text-[#C5A028] group-hover:translate-x-2 transition-transform" />
            </div>
          </div>

        </div>
        
        <div className="mt-28 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[8px] font-medium tracking-[0.5em] text-white/20 uppercase">
          <span>© 2026 MaBoutique — Crafted for Excellence</span>
          <div className="flex gap-12">
            <a href="#" className="hover:text-white transition">Instagram</a>
            <a href="#" className="hover:text-white transition">Facebook</a>
          </div>
        </div>
      </footer>

    </div>
  );
}