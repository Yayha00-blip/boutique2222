"use client";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowLeft, Minus, Plus } from "lucide-react";
import { useRef } from "react";

const JEANS_COLLECTION = [
  { id: 1, name: "Denim Raw Indigo", price: "89€", category: "Selvedge Japonais", img: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=800" },
  { id: 2, name: "Noir Anthracite Cut", price: "75€", category: "Coton Organique", img: "https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=800" },
  { id: 3, name: "Gris Sidéral Slim", price: "95€", category: "Toile Italienne", img: "https://images.unsplash.com/photo-1582552938357-32b906df40cb?q=80&w=800" },
  { id: 4, name: "Blue Stone Vintage", price: "110€", category: "Archive Délavée", img: "https://images.unsplash.com/photo-1475178626620-a4d074967452?q=80&w=800" },
];

export default function JeansLuxePage() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <main className="min-h-screen bg-[#050505] text-[#D4AF37] selection:bg-[#D4AF37] selection:text-black font-light">
      
      {/* 1. PROGRESSION D'OR */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[1px] bg-[#D4AF37] z-[100] origin-left" 
        style={{ scaleX: smoothProgress }} 
      />

      {/* 2. NAVIGATION ÉPURÉE */}
      <nav className="fixed w-full flex justify-between items-center px-10 py-12 z-50">
        <button onClick={() => window.history.back()} className="group flex items-center gap-4">
          <div className="relative overflow-hidden w-4 h-4">
            <ArrowLeft size={16} className="absolute inset-0 group-hover:-translate-x-full transition-transform duration-500 ease-in-out" />
            <ArrowLeft size={16} className="absolute inset-0 translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-in-out text-white" />
          </div>
          <span className="text-[10px] tracking-[0.6em] uppercase text-white/50 group-hover:text-[#D4AF37] transition-colors">Denim Archive</span>
        </button>
        <div className="text-[11px] tracking-[1.2em] uppercase font-serif text-white italic">L'Atelier</div>
      </nav>

      {/* 3. HERO - L'OBJET UNIQUE STYLE */}
      <header className="h-[80vh] flex flex-col justify-center items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5 }}
        >
          <span className="text-[9px] tracking-[2em] uppercase text-[#D4AF37]/40 mb-10 block">Matières Brutes</span>
          <h1 className="text-7xl md:text-[10vw] font-serif italic text-white leading-none tracking-tighter">
            Jeans<span className="text-[#D4AF37] not-italic font-extralight opacity-80">.Raw</span>
          </h1>
          <div className="h-20 w-[px] bg-gradient-to-b from-[#D4AF37]/50 to-transparent mx-auto mt-12" />
        </motion.div>
      </header>

      {/* 4. EXHIBITION SECTION (Parallax & Focus) */}
      <section className="px-6 md:px-[15vw] pb-60">
        {JEANS_COLLECTION.map((product, idx) => (
          <JeansExhibitionRow key={product.id} product={product} index={idx} />
        ))}
      </section>

      {/* 5. FOOTER SIGNATURE */}
      <footer className="py-40 border-t border-white/5 flex flex-col items-center">
        <p className="text-[10px] tracking-[1.5em] uppercase text-white/20 mb-10">Confectionné à la main</p>
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="text-[9px] tracking-[0.5em] uppercase text-[#D4AF37] hover:text-white transition-all underline underline-offset-8 decoration-white/10"
        >
          Revenir au sommet
        </button>
      </footer>
    </main>
  );
}

function JeansExhibitionRow({ product, index }) {
  const rowRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -150]);

  return (
    <div ref={rowRef} className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-20 md:gap-40 mb-[40vh]`}>
      
      {/* IMAGE AVEC EFFET DE PROFONDEUR */}
      <div className="relative w-full md:w-1/2 aspect-[3/4] overflow-hidden bg-[#0A0A0A] border border-white/5 group">
        <motion.img 
          style={{ y }}
          src={product.img} 
          alt={product.name}
          className="w-full h-[130%] object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-[2s] ease-out"
        />
        
        {/* Cadre de luxe interne */}
        <div className="absolute inset-0 border-[30px] border-transparent group-hover:border-[#050505]/70 transition-all duration-1000" />
        
        {/* ID Numérique discret */}
        <div className="absolute bottom-8 right-8 text-[12px] font-serif italic text-white/10 group-hover:text-[#D4AF37]/30 transition-colors">
          Ref. 00{product.id}
        </div>
      </div>

      {/* TEXTE DESCRIPTIF */}
      <motion.div 
        initial={{ opacity: 0, x: index % 2 === 0 ? 30 : -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.2 }}
        className={`w-full md:w-1/3 space-y-10 ${index % 2 === 0 ? 'text-left' : 'text-right'}`}
      >
        <div className="space-y-4">
          <div className={`flex items-center gap-4 ${index % 2 === 0 ? '' : 'flex-row-reverse'}`}>
            <Minus className="w-8 text-[#D4AF37]" />
            <span className="text-[10px] tracking-[0.6em] uppercase text-[#D4AF37] font-bold">{product.category}</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-serif italic text-white tracking-tighter leading-tight">
            {product.name}
          </h2>
        </div>

        <p className="text-[11px] leading-[2.4] text-white/40 italic font-light tracking-widest border-y border-white/5 py-8">
          "Un denim brut sélectionné pour sa capacité à se patiner avec le temps. Chaque couture est renforcée, chaque détail est une signature."
        </p>

        <div className={`pt-6 flex flex-col ${index % 2 === 0 ? 'items-start' : 'items-end'} gap-6`}>
          <span className="text-3xl font-serif italic font-bold text-white/90">{product.price}</span>
          
          <button className="group relative text-[10px] tracking-[0.8em] uppercase text-white pb-2">
            Acquérir la pièce
            <Plus size={14} className="inline-block ml-4 text-[#D4AF37] group-hover:rotate-90 transition-transform duration-500" />
            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-[#D4AF37] origin-right scale-x-0 group-hover:scale-x-100 group-hover:origin-left transition-transform duration-700" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}