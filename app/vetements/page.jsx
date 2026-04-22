"use client";
import { motion } from "framer-motion";
import { Minus, ArrowUpRight, ArrowLeft } from "lucide-react";

export default function VetementsPage() {
  return (
    <main className="min-h-screen bg-[#0D0D0D] text-[#E5E5E5] px-8 md:px-16 pt-12 pb-32 selection:bg-[#C5A028] selection:text-black">
      
      {/* 1. BACK BUTTON - Royal Navigation (Added the animated arrow logic here) */}
      <div className="mb-16">
        <button 
          onClick={() => window.history.back()} 
          className="group flex items-center gap-4 text-[10px] font-black tracking-[0.5em] text-[#C5A028] hover:text-white transition-all duration-500"
        >
          <div className="relative overflow-hidden w-4 h-4">
            <ArrowLeft 
              size={16} 
              className="absolute inset-0 group-hover:-translate-x-full transition-transform duration-500 ease-in-out" 
            />
            <ArrowLeft 
              size={16} 
              className="absolute inset-0 translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-in-out text-white" 
            />
          </div>
          <span className="uppercase italic">RETOUR À L'ATELIER</span>
        </button>
      </div>

      {/* 2. HEADER SECTION */}
      <header className="mb-24 flex flex-col md:flex-row justify-between items-end gap-10">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-4"
        >
          <div className="flex items-center gap-4">
            <Minus className="text-[#C5A028] w-5" />
            <span className="text-[10px] font-bold tracking-[0.8em] text-[#C5A028] uppercase">
              La Collection
            </span>
          </div>
          <h1 className="text-7xl md:text-[9vw] font-serif italic tracking-tighter leading-none text-white">
            Vêtements<span className="text-[#F1D592] not-italic font-light opacity-80">.Atelier</span>
          </h1>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-[10px] font-medium tracking-[0.4em] text-white/30 uppercase italic max-w-xs md:text-right leading-loose"
        >
          L'essence du minimalisme moderne. Des pièces structurées pour une silhouette intemporelle.
        </motion.p>
      </header>

      {/* 3. PRODUCTS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
        {[1, 2, 3, 4, 5, 6].map((i, index) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group cursor-pointer"
          >
            {/* IMAGE CONTAINER */}
            <div className="relative aspect-[4/5] bg-[#121212] overflow-hidden border border-white/5 group-hover:border-[#C5A028]/30 transition-all duration-700">
              
              <div className="w-full h-full bg-[#1a1a1a] flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#C5A028]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <span className="text-[10px] font-serif italic text-white/10 group-hover:text-[#F1D592]/20 transition-colors duration-700">
                  IMAGE_STILL_PENDING_{i}
                </span>
                
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-700" />
              </div>

              {/* ACTION OVERLAY */}
              <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="bg-[#F1D592] text-black p-3 rounded-full shadow-[0_0_15px_rgba(241,213,146,0.3)]">
                  <ArrowUpRight size={16} />
                </div>
              </div>
              
              <div className="absolute bottom-0 w-full p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-black/80 backdrop-blur-md border-t border-[#C5A028]/10">
                <button className="w-full py-4 text-[9px] font-black tracking-[0.4em] uppercase text-[#F1D592] hover:text-white transition-colors">
                  AJOUTER AU PANIER
                </button>
              </div>
            </div>

            {/* PRODUCT INFO */}
            <div className="mt-8 flex justify-between items-start">
              <div className="space-y-2">
                <h3 className="text-[12px] font-bold uppercase tracking-[0.3em] text-white/90 group-hover:text-[#F1D592] transition-colors duration-300">
                  Produit Signature {i}
                </h3>
                <p className="text-[9px] font-serif italic text-white/20 tracking-widest uppercase">Édition Limitée</p>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-sm font-serif italic font-bold text-[#F1D592]">89€</span>
                <div className="h-[1px] w-8 bg-[#C5A028]/20 mt-1" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* 4. FOOTER CTA */}
      <section className="mt-40 py-20 border-t border-white/5 text-center">
        <p className="text-[10px] font-bold tracking-[0.8em] text-[#C5A028]/40 uppercase mb-8">End of Collection</p>
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="text-[11px] font-black tracking-[0.5em] text-white hover:text-[#F1D592] transition-colors uppercase border-b border-white/10 hover:border-[#F1D592] pb-2"
        >
          Retour en haut
        </button>
      </section>

    </main>
  );
}