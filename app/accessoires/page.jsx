"use client";
import { motion } from "framer-motion";
// Zdna ArrowLeft hna
import { ArrowRight, Minus, ArrowLeft } from "lucide-react";

// Produits "Luxury Placeholders"
const CATEGORY_PRODUCTS = [
  { id: 101, name: "Veste Archive 01", price: "120€", color: "Or Noir", img: "https://images.pexels.com/photos/16170381/pexels-photo-16170381.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { id: 102, name: "Chemise Archive 02", price: "95€", color: "Gris Anthracite", img: "https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { id: 103, name: "Pantalon Archive 03", price: "150€", color: "Beige Royal", img: "https://images.pexels.com/photos/297933/pexels-photo-297933.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { id: 104, name: "Accessoire Archive 04", price: "80€", color: "Doré Mat", img: "https://images.pexels.com/photos/1205033/pexels-photo-1205033.jpeg?auto=compress&cs=tinysrgb&w=800" },
];

export default function CategoryPage() {
  return (
    <div className="min-h-screen bg-[#0D0D0D] text-[#E5E5E5] pt-12">
      
      {/* 1. BACK BUTTON - Zidnah foq l-Header */}
      <div className="px-8 md:px-16 mb-12">
        <button 
          onClick={() => window.history.back()} 
          className="group flex items-center gap-3 text-[10px] font-black tracking-[0.4em] text-[#C5A028] hover:text-white transition-all"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          <span>RETOUR À L'ACCUEIL</span>
        </button>
      </div>

      {/* 2. HEADER DIAL L-CATEGORY */}
      <header className="px-8 md:px-16 mb-24">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row justify-between items-end gap-10"
        >
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#C5A028]" />
              <span className="text-[10px] font-bold tracking-[0.6em] text-[#C5A028] uppercase text-glow-gold">
                Collection Privée
              </span>
            </div>
            <h1 className="text-7xl md:text-[10vw] font-serif italic tracking-tighter leading-[0.8] text-white">
              Shop<span className="text-[#F1D592] not-italic font-light opacity-80">.All</span>
            </h1>
          </div>
          
          <div className="text-[10px] font-medium text-white/30 max-w-[250px] uppercase tracking-[0.4em] md:text-right leading-loose italic">
            Une sélection rigoureuse pour l'homme moderne. <br />
            <span className="text-[#C5A028]/60">Éditions limitées & Matières nobles.</span>
          </div>
        </motion.div>
      </header>

      {/* 3. PRODUCTS GRID */}
      <section className="px-8 md:px-16 pb-40">
        <div className="flex justify-between items-center mb-12 border-b border-[#C5A028]/10 pb-6">
          <span className="text-[9px] font-bold tracking-[0.3em] text-white/40 uppercase italic">Affichage: 4 Produits</span>
          <span className="text-[9px] font-bold tracking-[0.3em] text-[#C5A028] uppercase cursor-pointer hover:text-white transition">Filtrer par +</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-20">
          {CATEGORY_PRODUCTS.map((p, index) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[3/4] bg-[#121212] overflow-hidden mb-8 border border-white/5 group-hover:border-[#C5A028]/30 transition-all duration-700">
                <img 
                  src={p.img} 
                  className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-110 transition duration-[1.5s] ease-out" 
                  alt={p.name} 
                />
                
                <div className="absolute top-0 left-0 bg-[#C5A028] text-black text-[8px] font-black px-4 py-2 uppercase tracking-widest shadow-lg">
                  Archive_SS26
                </div>

                <div className="absolute bottom-0 w-full translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                   <button className="w-full bg-[#F1D592] text-black py-5 text-[9px] font-black uppercase tracking-[0.3em] hover:bg-white transition-colors">
                     Quick Add +
                   </button>
                </div>
              </div>

              <div className="flex justify-between items-start px-1">
                <div className="space-y-1">
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-white group-hover:text-[#F1D592] transition-colors">
                    {p.name}
                  </h3>
                  <div className="flex items-center gap-2">
                    <div className="h-[1px] w-4 bg-[#C5A028]/40" />
                    <span className="text-[9px] font-serif italic text-white/30 uppercase tracking-widest">{p.color}</span>
                  </div>
                </div>
                <span className="text-[13px] font-serif italic font-bold text-[#F1D592]">{p.price}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

    </div>
  );
}