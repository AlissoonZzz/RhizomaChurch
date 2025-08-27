'use client';

import EventCard from './EventCard';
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

const Events = () => {
  return (
    <section id="eventos" className="bg-gray-50 py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-rhizoma-green mb-4">Nossa Agenda</h2>
          <p className="text-lg text-gray-600">
            Participe de nossos encontros, cultos e eventos. Todos são bem-vindos.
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
            <EventCard 
              date="Domingos, 10h & 18h"
              title="Culto de Celebração"
              description="Um tempo de louvor, adoração e uma mensagem inspiradora para a sua semana."
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <EventCard 
              date="Seg a Sex, 07h30 - 09h30, 10h30 - 12h00, 13h30 - 15h00, 15h30 - 17h00, 19h30 - 21h00"
              title="Sala de Oração"
              description="Aprofunde seu conhecimento nas Escrituras em um ambiente de aprendizado e comunhão."
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <EventCard 
              date="Sábados, 19h"
              title="Encontro de Jovens"
              description="Uma noite de diversão, amizade e crescimento na fé para a juventude."
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Events;