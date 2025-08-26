'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { useState } from 'react';

const Header = () => {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
  });

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-rhizoma-green shadow-md' : 'bg-transparent'
      }`}
    >
      <nav className="container mx-auto flex items-center justify-between p-4 text-white">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/Logo.svg"
            alt="Rhizoma Logo"
            width={80}
            height={80}
            className={`h-20 w-20 transition-all duration-300 ${scrolled ? 'brightness-0 invert' : ''}`}
          />
        </Link>
        <ul className="flex items-center gap-8">
          <motion.li whileHover={{ scale: 1.1, y: -2 }} transition={{ duration: 0.2 }}>
            <Link href="#sobre" className="hover:text-rhizoma-gold transition-colors">Sobre</Link>
          </motion.li>
          <motion.li whileHover={{ scale: 1.1, y: -2 }} transition={{ duration: 0.2 }}>
            <Link href="#eventos" className="hover:text-rhizoma-gold transition-colors">Eventos</Link>
          </motion.li>
          <motion.li whileHover={{ scale: 1.1, y: -2 }} transition={{ duration: 0.2 }}>
            <Link href="#contato" className="hover:text-rhizoma-gold transition-colors">Contato</Link>
          </motion.li>
        </ul>
      </nav>
    </motion.header>
  );
};

export default Header;
