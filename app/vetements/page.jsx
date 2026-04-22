"use client";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowLeft, Minus } from "lucide-react";
import { useRef } from "react";

const products = [
  {
    id: 1,
    title: "Manteau Sculptural",
    price: "1,250€",
    category: "Laine Vierge",
    img: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Chemise de Soie",
    price: "480€",
    category: "Soie Organique",
    img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Pantalon Tailleur",
    price: "620€",
    category: "Coupe Droite",
    img: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Veste Archive",
    price: "2,100€",
    category: "Édition Limitée",
    img: "https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?q=80&w=1000&auto=format&fit=crop",
  }
];

export default function LuxuryAtelier() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <main className="min-h-screen bg-[#050505] text-[#D4AF37] selection:bg-[#D4AF37] selection:text-black font-light">
      
      {/* BARRE DE PROGRESSION DISCRÈTE */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[1px] bg-[#D4AF37] z-[100] origin-left" 
        style={{ scaleX: smoothProgress }} 
      />

      {/* NAV */}
      <nav className="fixed w-full flex justify-between items-center px-10 py-12 z-50">
        <button onClick={() => window.history.back()} className="group flex items-center gap-4">
          <ArrowLeft size={16} className="group-hover:-translate-x-2 transition-transform duration-500" />
          <span className="text-[10px] tracking-[0.5em] uppercase text-white/50 group-hover:text-[#D4AF37] transition-colors">Retour</span>
        </button>
        <div className="text-[11px] tracking-[1em] uppercase font-serif text-white">Atelier</div>
      </nav>

      {/* HERO SECTION */}
      <header className="h-[90vh] flex flex-col justify-center items-center text-center">
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[9px] tracking-[1.5em] uppercase text-[#D4AF37]/60 mb-8"
        >
          Collection Automne-Hiver 2026
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
          className="text-7xl md:text-[10vw] font-serif italic text-white leading-none tracking-tighter"
        >
          L'Objet <span className="text-[#D4AF37] not-italic font-extralight opacity-80">Unique</span>
        </motion.h1>
      </header>

      {/* GALLERY SECTION */}
      <section className="px-6 md:px-[15vw] pb-40">
        {products.map((product, idx) => (
          <ProductRow key={product.id} product={product} index={idx} />
        ))}
      </section>

      {/* FOOTER */}
      <footer className="py-32 border-t border-white/5 flex flex-col items-center">
        <p className="text-[10px] tracking-[1em] uppercase text-white/20 mb-10">Maison Atelier • Rabat</p>
        <div className="flex gap-12">
          {["Instagram", "Archives", "Contact"].map((link) => (
            <a key={link} href="#" className="text-[10px] tracking-[0.3em] uppercase hover:text-white transition-colors">{link}</a>
          ))}
        </div>
      </footer>
    </main>
  );
}

function ProductRow({ product, index }) {
  const rowRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <div ref={rowRef} className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-16 md:gap-32 mb-[30vh]`}>
      
      {/* IMAGE AVEC PARALLAX */}
      <div className="relative w-full md:w-1/2 aspect-[3/4] overflow-hidden bg-[#0A0A0A] border border-white/5 group">
        <motion.img 
          style={{ y }}
          src={product.img} 
          alt={product.title}
          className="w-full h-[120%] object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-[1.5s] ease-out"
        />
        <div className="absolute inset-0 border-[20px] border-transparent group-hover:border-[#050505]/50 transition-all duration-700" />
      </div>

      {/* INFO */}
      <motion.div 
        initial={{ opacity: 0, x: index % 2 === 0 ? 20 : -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="w-full md:w-1/3 space-y-6"
      >
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <Minus className="w-4 text-[#D4AF37]" />
            <span className="text-[10px] tracking-[0.4em] uppercase text-[#D4AF37]">{product.category}</span>
          </div>
          <h2 className="text-4xl font-serif italic text-white">{product.title}</h2>
        </div>

        <p className="text-xs leading-loose text-white/40 italic font-light">
          Une pièce d'exception façonnée à la main dans notre atelier, utilisant les matériaux les plus nobles pour un tombé irréprochable.
        </p>

        <div className="pt-6">
          <button className="group relative text-[11px] tracking-[0.6em] uppercase text-white pb-2">
            Commander — {product.price}
            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-[#D4AF37] origin-right scale-x-0 group-hover:scale-x-100 group-hover:origin-left transition-transform duration-500" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}