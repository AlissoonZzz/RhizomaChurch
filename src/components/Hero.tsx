'use client';

import Link from 'next/link';
import { motion, Transition } from 'framer-motion';

// Variantes para a animação do container (stagger)
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.3, delayChildren: 0.2 },
  },
};

// Variantes para a animação dos itens filhos (fade in para cima)
const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1, 
    transition: { type: 'spring', stiffness: 100 } as Transition
  },
};

const Hero = () => {
  return (
    <section className="relative h-[calc(100vh-80px)] overflow-hidden text-white">
      {/* Background estático */}
      <div
        className="absolute inset-0 bg-hero-auditorio bg-cover bg-center scale-105 backdrop-blur-sm"
      ></div>
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-black opacity-50"></div>
      
      <motion.div 
        className="relative container mx-auto flex flex-col items-center justify-center h-full text-center p-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1 
          className="text-5xl md:text-6xl font-bold leading-tight mb-4"
          variants={itemVariants}
        >
          Bem-vindo à Igreja Rhizoma
        </motion.h1>
        <motion.p 
          className="text-lg md:text-xl text-rhizoma-gold mb-8 max-w-2xl"
          variants={itemVariants}
        >
          Um lugar de comunidade, fé e propósito, onde todos são bem-vindos para crescer e pertencer.
        </motion.p>
        <Link 
          href="#contato"
          className="bg-rhizoma-gold text-rhizoma-green font-bold py-3 px-8 rounded-full hover:bg-opacity-90 transition-colors text-lg shadow-lg hover:scale-105 active:scale-95"
        >
          Visite-nos
        </Link>
      </motion.div>
    </section>
  );
};

export default Hero;