"use client";
import { motion } from "framer-motion";
import { Minus, ArrowLeft } from "lucide-react";

export default function JeansPage() {
  const images = [
    { id: 1, name: "Denim Raw Indigo", price: "89€" },
    { id: 2, name: "Noir Anthracite Cut", price: "75€" },
    { id: 3, name: "Gris Sidéral Slim", price: "95€" },
    { id: 4, name: "Blue Stone Vintage", price: "110€" },
  ];

  return (
    <main className="min-h-screen bg-[#0D0D0D] text-[#E5E5E5] pt-12 pb-32 px-8 md:px-16 selection:bg-[#C5A028] selection:text-black">
      
      {/* 1. BACK BUTTON - Royal Navigation (Daba fiha l-fleche m-animya) */}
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
      <header className="mb-24">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-4"
        >
          <div className="flex items-center gap-4">
            <Minus className="text-[#C5A028] w-5" />
            <span className="text-[10px] font-bold tracking-[0.8em] text-[#C5A028] uppercase">
              Section // Denim
            </span>
          </div>
          <h1 className="text-7xl md:text-[10vw] font-serif italic tracking-tighter leading-none text-white">
            Jeans<span className="text-[#F1D592] not-italic font-light opacity-80">.Raw</span>
          </h1>
          <p className="text-[10px] font-medium tracking-[0.4em] text-white/30 uppercase italic max-w-sm">
            La robustesse du denim, le raffinement du luxe.
          </p>
        </motion.div>
      </header>

      {/* 3. PRODUCTS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12">
        {images.map((item, index) => (
          <motion.div 
            key={item.id} 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group cursor-pointer"
          >
            {/* IMAGE WRAPPER */}
            <div className="relative aspect-[3/4] bg-[#121212] overflow-hidden border border-white/5 group-hover:border-[#C5A028]/40 transition-all duration-700 shadow-xl">
              <img
                src={`/jeans/${item.id}.jpg`}
                alt={item.name}
                className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:scale-110 transition duration-[2s] ease-out"
              />
              
              <div className="absolute inset-0 border-[0.5px] border-[#C5A028]/0 group-hover:border-[#C5A028]/20 m-4 transition-all duration-700" />
              
              <div className="absolute bottom-0 w-full p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-black/60 backdrop-blur-sm">
                <p className="text-[9px] font-black tracking-widest text-[#F1D592] text-center uppercase">
                  Voir les détails
                </p>
              </div>
            </div>

            {/* INFO */}
            <div className="mt-6 space-y-2 group-hover:translate-x-2 transition-transform duration-500">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/90">
                {item.name}
              </h3>
              <div className="flex justify-between items-center">
                <span className="text-[9px] font-serif italic text-white/30 tracking-widest uppercase">Atelier S26</span>
                <span className="text-sm font-serif italic font-bold text-[#F1D592]">{item.price}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

    </main>
  );
}