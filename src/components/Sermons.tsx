'use client';

import SermonCard from './SermonCard';
import { motion, Transition } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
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

const Sermons = () => {
  return (
    <section id="sermoes" className="bg-white py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-rhizoma-green mb-4">Pregações Recentes</h2>
          <p className="text-lg text-gray-600">
            Assista nossas últimas mensagens e seja edificado durante a semana.
          </p>
        </motion.div>
        <motion.div 
          className="grid md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div variants={itemVariants}>
            <SermonCard 
              videoUrl="https://www.youtube.com/watch?v=DTZCAZNgXUY"
              thumbnailUrl="https://img.youtube.com/vi/DTZCAZNgXUY/maxresdefault.jpg"
              title="Só Quero Ver Você + Yeshua"
              preacher="Laura Souguellis"
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <SermonCard 
              videoUrl="https://www.youtube.com/watch?v=OyLU6jgxOUI"
              thumbnailUrl="https://img.youtube.com/vi/OyLU6jgxOUI/maxresdefault.jpg"
              title="YahWeh"
              preacher="Alessandro Vilas Boas"
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <SermonCard 
              videoUrl="https://www.youtube.com/watch?v=mCJusjZJYNc"
              thumbnailUrl="https://img.youtube.com/vi/mCJusjZJYNc/maxresdefault.jpg"
              title="Vai valer a pena"
              preacher="José JR + Juliano Son"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Sermons;