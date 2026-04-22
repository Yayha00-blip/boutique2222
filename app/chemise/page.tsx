"use client";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowLeft, Minus, Plus, ShoppingBag } from "lucide-react";
import { useRef } from "react";

const CHEMISES = [
  { id: 1, name: "Chemise Oxford Raw", price: "45€", oldPrice: "80€", category: "Coton Égyptien", img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=800" },
  { id: 2, name: "Chemise Lin Minimal", price: "55€", oldPrice: "95€", category: "Lin Bio Naturel", img: "https://images.unsplash.com/photo-1598033129183-c4f50c7176c8?q=80&w=800" },
  { id: 3, name: "Chemise Slim Black", price: "49€", oldPrice: "90€", category: "Popeline de Soie", img: "https://images.unsplash.com/photo-1554568218-0f1715e72254?q=80&w=800" },
  { id: 4, name: "Chemise Oversize Grey", price: "60€", oldPrice: "110€", category: "Flanelle Légère", img: "https://images.unsplash.com/photo-1594932224016-1033486c359d?q=80&w=800" },
];

export default function ChemisesLuxePage() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <main className="min-h-screen bg-[#050505] text-[#D4AF37] selection:bg-[#D4AF37] selection:text-black font-light">
      
      {/* 1. LIGNE DE CHARGEMENT ÉTHÉRÉE */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[1px] bg-[#D4AF37] z-[100] origin-left" 
        style={{ scaleX: smoothProgress }} 
      />

      {/* 2. NAVIGATION DISCRÈTE */}
      <nav className="fixed w-full flex justify-between items-center px-8 md:px-12 py-10 z-50 mix-blend-difference">
        <button onClick={() => window.history.back()} className="group flex items-center gap-4">
          <div className="relative w-5 h-5 flex items-center justify-center">
             <ArrowLeft size={16} className="absolute group-hover:-translate-x-2 transition-transform duration-500" />
          </div>
          <span className="text-[9px] tracking-[0.6em] uppercase text-white/50 group-hover:text-[#D4AF37] transition-colors">Archive</span>
        </button>
        <ShoppingBag size={18} className="text-white/80 hover:text-[#D4AF37] cursor-pointer transition-colors" />
      </nav>

      {/* 3. HERO TITRE - STYLE "OBJET UNIQUE" */}
      <header className="h-[85vh] flex flex-col justify-center items-center text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: [0.19, 1, 0.22, 1] }}
        >
          <span className="text-[9px] tracking-[1.8em] uppercase text-[#D4AF37]/50 block mb-10">L'Art de la Coupe</span>
          <h1 className="text-6xl md:text-[11vw] font-serif italic text-white leading-none tracking-tighter">
            Chemises<span className="text-[#D4AF37] not-italic font-extralight opacity-80">.Série</span>
          </h1>
          <div className="h-[80px] w-[1px] bg-gradient-to-b from-[#D4AF37] to-transparent mx-auto mt-16 opacity-30" />
        </motion.div>
      </header>

      {/* 4. EXHIBITION SECTION - PARALLAX & FOCUS */}
      <section className="px-6 md:px-[12vw] pb-60">
        {CHEMISES.map((item, idx) => (
          <ChemiseExhibitionRow key={item.id} product={item} index={idx} />
        ))}
      </section>

      {/* 5. FOOTER FINAL */}
      <footer className="py-40 border-t border-white/5 bg-[#030303] flex flex-col items-center">
        <div className="mb-12 opacity-10">
            <div className="w-16 h-16 border border-[#D4AF37] rotate-45 flex items-center justify-center">
                <div className="w-10 h-10 border border-[#D4AF37]" />
            </div>
        </div>
        <h3 className="text-2xl font-serif italic text-white/90 mb-4 tracking-widest">Atelier de Prestige</h3>
        <p className="text-[9px] tracking-[1.2em] uppercase text-[#D4AF37]/40 mb-20">Rabat • Paris • Milan</p>
        
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="group text-[10px] tracking-[0.5em] uppercase text-white/30 hover:text-white transition-all flex flex-col items-center gap-4"
        >
          <span>Retour au sommet</span>
          <div className="w-[1px] h-0 group-hover:h-12 bg-[#D4AF37] transition-all duration-700" />
        </button>
      </footer>

    </main>
  );
}

function ChemiseExhibitionRow({ product, index }) {
  const rowRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"]
  });

  // Parallax smooth sur l'image interne
  const y = useTransform(scrollYProgress, [0, 1], [0, -150]);

  return (
    <div ref={rowRef} className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-20 md:gap-40 mb-[45vh]`}>
      
      {/* CADRE IMAGE AVEC PROFONDEUR */}
      <div className="relative w-full md:w-[55%] aspect-[4/5] overflow-hidden bg-[#0A0A0A] border border-white/5 group">
        <motion.img 
          style={{ y }}
          src={product.img} 
          alt={product.name}
          className="w-full h-[135%] object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-[2.5s] ease-out scale-110 group-hover:scale-100"
        />
        
        {/* Overlay Signature */}
        <div className="absolute inset-0 border-[40px] border-transparent group-hover:border-[#050505]/80 transition-all duration-1000 pointer-events-none" />
        
        {/* Tag Inventaire */}
        <div className="absolute top-10 left-10 overflow-hidden">
          <motion.span className="block text-[8px] tracking-[1em] uppercase text-white/20 font-black">
            INV_{product.id * 100}
          </motion.span>
        </div>
      </div>

      {/* TEXTE DESCRIPTIF */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        className={`w-full md:w-[35%] space-y-10 ${index % 2 === 0 ? 'text-left' : 'text-right'}`}
      >
        <div className="space-y-4">
          <div className={`flex items-center gap-4 ${index % 2 === 0 ? '' : 'flex-row-reverse'}`}>
            <Minus className="w-6 text-[#D4AF37]" />
            <span className="text-[10px] tracking-[0.6em] uppercase text-[#D4AF37] font-bold">{product.category}</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-serif italic text-white tracking-tighter leading-none">
            {product.name}
          </h2>
        </div>

        <p className={`text-[11px] leading-[2.5] text-white/30 italic font-light tracking-widest ${index % 2 === 0 ? 'border-l pl-8' : 'border-r pr-8'} border-white/10`}>
          "Une pièce d'exception où chaque fibre de coton a été traitée avec le plus grand soin. Une silhouette intemporelle pour celui qui exige la perfection."
        </p>

        <div className={`pt-6 flex flex-col ${index % 2 === 0 ? 'items-start' : 'items-end'} gap-4`}>
          <div className="flex gap-4 items-baseline">
            <span className="text-xs text-white/20 line-through tracking-widest">{product.oldPrice}</span>
            <span className="text-3xl font-serif italic text-[#D4AF37] font-bold">{product.price}</span>
          </div>
          
          <button className="group relative text-[10px] tracking-[0.8em] uppercase text-white py-4 px-10 border border-[#D4AF37]/20 overflow-hidden transition-all duration-700 hover:border-[#D4AF37]">
            <span className="relative z-10 group-hover:text-black transition-colors duration-500">Ajouter</span>
            <Plus size={14} className="relative z-10 inline-block ml-4 group-hover:rotate-90 group-hover:text-black transition-all duration-500" />
            <div className="absolute inset-0 bg-[#D4AF37] translate-y-full group-hover:translate-y-0 transition-transform duration-[0.6s] ease-[0.19, 1, 0.22, 1]" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}