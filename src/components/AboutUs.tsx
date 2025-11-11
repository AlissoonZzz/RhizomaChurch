'use client';

import { motion, Transition } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.3, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 100 } as Transition },
};

const itemVariantsRight = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 100 } as Transition },
};

const AboutUs = () => {
  return (
    <section id="sobre" className="bg-white text-gray-800 py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl font-bold text-rhizoma-green mb-4">Sobre a Rhizoma</h2>
          <p className="text-lg text-gray-600 mb-8">
            Conheça um pouco mais sobre nossa comunidade, nossa fé e nossos valores.
          </p>
        </motion.div>
        <motion.div 
          className="grid md:grid-cols-2 gap-12 items-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
        >
          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-semibold text-rhizoma-green mb-3">Nossa Missão</h3>
            <p className="text-gray-700 leading-relaxed">
              Propagar o Evangelho do Reino, formando discípulos enraizados na Palavra e capacitando-os a manifestar o Reino de Deus na sociedade.
            </p>
          </motion.div>
          <motion.div variants={itemVariantsRight}>
            <h3 className="text-2xl font-semibold text-rhizoma-green mb-3">Nossa Visão</h3>
            <p className="text-gray-700 leading-relaxed">
              Expandir o impacto do Reino do Evangelho para além do local, influenciando culturas, fortalecendo famílias, promovendo justiça social e estabelecendo o Reino de Deus de maneira sustentável.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutUs;
