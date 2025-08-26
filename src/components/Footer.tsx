'use client';

import { motion, Transition } from 'framer-motion';
import { FaInstagram, FaFacebook, FaYoutube } from 'react-icons/fa'; // Importando os ícones

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1, 
    transition: { type: 'spring', stiffness: 100 } as Transition
  },
};

const Footer = () => {
  return (
    <footer className="bg-rhizoma-green text-white py-8">
      <motion.div 
        className="container mx-auto px-4 text-center"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
      >
        <motion.p variants={itemVariants} className="text-lg font-semibold">Rhizoma</motion.p>
        <motion.div variants={itemVariants} className="flex justify-center gap-6 my-4">
          <motion.a href="https://www.instagram.com/lleticiagiovanna" target="_blank" rel="noopener noreferrer" className="hover:text-rhizoma-gold transition-colors" whileHover={{ scale: 1.1 }} transition={{ type: "spring", stiffness: 400, damping: 10 } as Transition}><FaInstagram size={24} /></motion.a>
          <motion.a href="https://www.facebook.com/rhizoma_igreja" target="_blank" rel="noopener noreferrer" className="hover:text-rhizoma-gold transition-colors" whileHover={{ scale: 1.1 }} transition={{ type: "spring", stiffness: 400, damping: 10 } as Transition}><FaFacebook size={24} /></motion.a>
          <motion.a href="https://www.youtube.com/rhizoma_igreja" target="_blank" rel="noopener noreferrer" className="hover:text-rhizoma-gold transition-colors" whileHover={{ scale: 1.1 }} transition={{ type: "spring", stiffness: 400, damping: 10 } as Transition}><FaYoutube size={24} /></motion.a>
        </motion.div>
        <motion.p variants={itemVariants} className="text-sm text-gray-400">
          © {new Date().getFullYear()} Rhizoma. Todos os direitos reservados.
        </motion.p>
      </motion.div>
    </footer>
  );
};

export default Footer;