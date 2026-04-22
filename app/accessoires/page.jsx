"use client";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowLeft, Minus, Plus } from "lucide-react";
import { useRef } from "react";

const CATEGORY_PRODUCTS = [
  { id: 101, name: "Veste Archive 01", price: "1,250€", color: "Or Noir", category: "Laine Sculptée", img: "https://images.pexels.com/photos/16170381/pexels-photo-16170381.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { id: 102, name: "Chemise Archive 02", price: "480€", color: "Gris Anthracite", category: "Soie Organique", img: "https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { id: 103, name: "Pantalon Archive 03", price: "620€", color: "Beige Royal", category: "Coupe Droite", img: "https://images.pexels.com/photos/297933/pexels-photo-297933.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { id: 104, name: "Accessoire Archive 04", price: "350€", color: "Doré Mat", category: "Laiton Poli", img: "https://images.pexels.com/photos/1205033/pexels-photo-1205033.jpeg?auto=compress&cs=tinysrgb&w=800" },
];

export default function CategoryLuxePage() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <main className="min-h-screen bg-[#050505] text-[#D4AF37] selection:bg-[#D4AF37] selection:text-black font-light">
      
      {/* LIGNE DE PROGRESSION HAUTE COUTURE */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[1px] bg-[#D4AF37] z-[100] origin-left" 
        style={{ scaleX: smoothProgress }} 
      />

      {/* NAVIGATION MINIMALISTE */}
      <nav className="fixed w-full flex justify-between items-center px-10 py-12 z-50">
        <button onClick={() => window.history.back()} className="group flex items-center gap-4">
          <ArrowLeft size={16} className="text-[#D4AF37] group-hover:-translate-x-2 transition-transform duration-500" />
          <span className="text-[10px] tracking-[0.5em] uppercase text-white/50 group-hover:text-[#D4AF37] transition-colors">Explorer</span>
        </button>
        <div className="text-[11px] tracking-[1em] uppercase font-serif text-white italic">Maison Atelier</div>
      </nav>

      {/* HERO TITRE - L'OBJET UNIQUE STYLE */}
      <header className="h-[80vh] flex flex-col justify-center items-center text-center">
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[9px] tracking-[1.5em] uppercase text-[#D4AF37]/60 mb-8"
        >
          Série Limitée — Collection 01
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
          className="text-7xl md:text-[9vw] font-serif italic text-white leading-none tracking-tighter"
        >
          Archives <span className="text-[#D4AF37] not-italic font-extralight opacity-80">Sélection</span>
        </motion.h1>
      </header>

      {/* EXHIBITION SECTION (Parallax Rows) */}
      <section className="px-6 md:px-[15vw] pb-40">
        {CATEGORY_PRODUCTS.map((product, idx) => (
          <ProductExhibitionRow key={product.id} product={product} index={idx} />
        ))}
      </section>

      {/* FOOTER SIGNATURE */}
      <footer className="py-32 border-t border-white/5 flex flex-col items-center">
        <p className="text-[10px] tracking-[1em] uppercase text-white/20 mb-6 font-bold">Maison Atelier Signature</p>
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="text-[9px] tracking-[0.5em] uppercase text-[#D4AF37] hover:text-white transition-colors"
        >
          Remonter à la source
        </button>
      </footer>
    </main>
  );
}

function ProductExhibitionRow({ product, index }) {
  const rowRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"]
  });

  // Effet de parallaxe sur l'image
  const y = useTransform(scrollYProgress, [0, 1], [0, -120]);

  return (
    <div ref={rowRef} className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-16 md:gap-32 mb-[40vh]`}>
      
      {/* CADRE IMAGE AVEC MOUVEMENT */}
      <div className="relative w-full md:w-1/2 aspect-[3/4] overflow-hidden bg-[#0A0A0A] border border-white/5 group">
        <motion.img 
          style={{ y }}
          src={product.img} 
          alt={product.name}
          className="w-full h-[130%] object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-[2s] ease-out"
        />
        {/* Bordure intérieure de luxe qui apparaît au hover */}
        <div className="absolute inset-0 border-[30px] border-transparent group-hover:border-[#050505]/60 transition-all duration-1000 pointer-events-none" />
        
        {/* Badge discret */}
        <div className="absolute top-8 left-8 text-[10px] tracking-[0.8em] text-white/20 uppercase font-black vertical-text">
          N°{product.id}
        </div>
      </div>

      {/* CONTENU DESCRIPTIF */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
        className="w-full md:w-1/3 space-y-8"
      >
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <Minus className="w-6 text-[#D4AF37]" />
            <span className="text-[10px] tracking-[0.5em] uppercase text-[#D4AF37] font-bold">{product.category}</span>
          </div>
          <h2 className="text-5xl font-serif italic text-white tracking-tighter leading-tight">
            {product.name}
          </h2>
        </div>

        <p className="text-xs leading-[2.2] text-white/40 italic font-light tracking-wide">
          "Une étude rigoureuse de la silhouette {product.color}. Cette pièce archive incarne l'équilibre parfait entre tradition artisanale et vision contemporaine."
        </p>

        <div className="pt-10">
          <button className="group relative text-[11px] tracking-[0.6em] uppercase text-white pb-3 flex items-center gap-4">
            Acquérir — {product.price}
            <Plus size={14} className="text-[#D4AF37] group-hover:rotate-90 transition-transform duration-500" />
            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-[#D4AF37]/30 scale-x-100" />
            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-[#D4AF37] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}