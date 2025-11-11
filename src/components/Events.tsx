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
            Junte-se aos nossos encontros, Cultos e Eventos.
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
              description="Um tempo de louvor, adoração e exposição das Escrituras."
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <EventCard 
              date="Seg a Qui, 07h30 - 09h, 13h30 - 15h00, 19h30 - 21h00"
              title="Sala de Oração"
              description="Aprofunde seu conhecimento nas Escrituras em um ambiente de aprendizado e comunhão."
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <EventCard 
              date="Primeiro Sábado do Mês, 19h"
              title="Encontro de Jovens"
              description="Um encontro centralizado na busca pela revelação de Cristo."
            />
          </motion.div>
                    <motion.div variants={itemVariants}>
            <EventCard 
              date="Entre em contato para mais informações"
              title="Branches"
              description="Nossa Igreja nas casas, Comunhão, Discipulado e Ensino. Participe de um Branch próximo a você!"
            />
          </motion.div>
                    <motion.div variants={itemVariants}>
            <EventCard 
              date="Domingos, 09h e 17h"
              title="TADEL"
              description="Treinamento para lideres de Branch e ministérios. Capacitação e crescimento espiritual."
            />
          </motion.div>
                    <motion.div variants={itemVariants}>
            <EventCard 
              date="Segundo Sábado do Mês, 19h"
              title="Encontro de Adolescentes"
              description="Uma noite para construir a identidade em Cristo, amizade e muita adoração."
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <EventCard 
              date="Segundo Sábado do Mês, 9h30"
              title="Encontro C2B"
              description="Voltado a empresários, empreendedores e pessoas em busca de oportunidades de trabalho."
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <EventCard 
              date="Terceiro Sábado do Mês, 19"
              title="Culto de Homens"
              description=" liderança espiritual, familiar e social dos homens da igreja, desafiando-os a viver como sacerdotes em seus lares."
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <EventCard 
              date="Quarto Sábado do Mês, 19h"
              title="Culto de Mulheres"
              description="Um tempo de cencorajamento e ensino direcionado às especificidades da vida feminina."
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Events;