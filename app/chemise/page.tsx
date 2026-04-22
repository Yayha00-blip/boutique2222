"use client";
import { motion } from "framer-motion";
// ZDNA ArrowLeft f l-import hna
import { Plus, Minus, ArrowLeft } from "lucide-react";

const CHEMISES = [
  { id: 1, name: "Chemise Oxford Raw", price: "45€", img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=800" },
  { id: 2, name: "Chemise Lin Minimal", price: "55€", img: "https://images.unsplash.com/photo-1598033129183-c4f50c7176c8?q=80&w=800" },
  { id: 3, name: "Chemise Slim Black", price: "49€", img: "https://images.unsplash.com/photo-1554568218-0f1715e72254?q=80&w=800" },
  { id: 4, name: "Chemise Oversize Grey", price: "60€", img: "https://images.unsplash.com/photo-1594932224016-1033486c359d?q=80&w=800" },
  { id: 5, name: "Chemise Denim Dark", price: "65€", img: "https://images.unsplash.com/photo-1589310243389-96a5483213a8?q=80&w=800" },
  { id: 6, name: "Chemise Flanelle Steel", price: "52€", img: "https://images.unsplash.com/photo-1614612144521-171e1e6ef284?q=80&w=800" },
  { id: 7, name: "Chemise Soho White", price: "70€", img: "https://images.unsplash.com/photo-1621072156002-e2fcced0b170?q=80&w=800" },
];

export default function ChemisesPage() {
  return (
    <div className="min-h-screen bg-[#0D0D0D] text-[#E5E5E5] pt-12">
      
      {/* 1. BACK BUTTON - Fixed & Styled */}
      <div className="px-8 md:px-16 mb-4">
        <button 
          onClick={() => window.history.back()} 
          className="group flex items-center gap-3 text-[10px] font-black tracking-[0.4em] text-[#C5A028] hover:text-white transition-all"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          <span className="uppercase">Back to Archive</span>
        </button>
      </div>

      {/* 2. HEADER SECTION */}
      <header className="px-8 md:px-16 py-20 border-b border-[#C5A028]/10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl"
        >
          <div className="flex items-center gap-4 mb-6">
            <Minus className="text-[#C5A028] w-5" />
            <span className="text-[10px] font-bold tracking-[0.8em] text-[#C5A028] uppercase">
              Catégorie // L'Atelier
            </span>
          </div>
          <h1 className="text-7xl md:text-[9vw] font-serif italic tracking-tighter leading-[0.8] mb-10 text-white">
            Chemises<span className="text-[#F1D592] not-italic font-light opacity-70">.Atelier</span>
          </h1>
          <p className="text-white/40 text-[11px] font-medium tracking-[0.4em] uppercase max-w-lg leading-relaxed italic">
            Des coupes millimétrées. Des fibres de prestige. Le luxe du quotidien revisité avec une précision solaire.
          </p>
        </motion.div>
      </header>

      {/* 3. PRODUCTS GRID */}
      <section className="px-8 md:px-16 py-28">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-32">
          {CHEMISES.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[3/4] bg-[#121212] overflow-hidden mb-10 border border-white/5 group-hover:border-[#C5A028]/40 transition-all duration-700 shadow-2xl">
                <img 
                  src={item.img} 
                  alt={item.name}
                  className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:scale-110 transition duration-[2s] ease-out"
                />
                
                <div className="absolute top-0 right-0 bg-[#C5A028] text-black text-[8px] font-black px-4 py-2 uppercase tracking-widest">
                  Premium_Selection
                </div>

                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="bg-[#F1D592] text-black p-5 rounded-full scale-50 group-hover:scale-100 transition-transform duration-500 shadow-[0_0_20px_rgba(241,213,146,0.5)]">
                    <Plus size={24} strokeWidth={2.5} />
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-start border-l border-[#C5A028]/20 group-hover:border-[#F1D592] pl-6 transition-all duration-500">
                <div className="flex flex-col gap-2">
                  <h3 className="text-xl font-serif italic text-white group-hover:text-[#F1D592] transition-colors leading-none">
                    {item.name}
                  </h3>
                  <span className="text-[9px] font-bold text-white/30 uppercase tracking-[0.4em]">
                    Coton Égyptien // SS26
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-[#C5A028]/40 block line-through tracking-widest mb-1 italic">80€</span>
                  <span className="text-2xl font-serif italic font-bold text-[#F1D592] leading-none">{item.price}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. CTA SECTION */}
      <section className="bg-[#0A0A0A] py-40 border-t border-[#C5A028]/10 flex flex-col items-center text-center">
        <h2 className="text-4xl font-serif italic text-[#F1D592]/30 mb-12 tracking-tighter italic">L'Art de se vêtir</h2>
        <button className="relative group overflow-hidden border border-[#C5A028]/40 px-16 py-6 transition-all duration-700">
          <span className="relative z-10 text-[10px] font-black tracking-[0.5em] text-[#F1D592] group-hover:text-black transition-colors uppercase">
            Voir Toute la Maison
          </span>
          <div className="absolute inset-0 bg-[#F1D592] translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
        </button>
      </section>

    </div>
  );
}