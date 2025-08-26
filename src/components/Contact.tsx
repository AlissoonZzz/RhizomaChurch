'use client';

import { motion, Transition } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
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

const Contact = () => {
  return (
    <section id="contato" className="bg-gray-50 py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-rhizoma-green mb-4">Contato e Localização</h2>
          <p className="text-lg text-gray-600">
            Adoraríamos receber sua visita. Veja como nos encontrar.
          </p>
        </motion.div>
        <motion.div 
          className="grid md:grid-cols-2 gap-12 items-center bg-white p-8 rounded-lg shadow-lg"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
        >
          {/* Coluna de Informações */}
          <div className="space-y-6">
            <motion.div variants={itemVariants} whileHover={{ scale: 1.02 }} transition={{ type: "spring", stiffness: 400, damping: 10 } as Transition}>
              <h3 className="text-xl font-semibold text-rhizoma-green flex items-center gap-3">
                <span className="text-2xl">📍</span> Endereço
              </h3>
              <p className="text-gray-700 mt-1">Rua das Flores, 123<br/>Bairro Central, Cidade Exemplo, BR</p>
            </motion.div>
            <motion.div variants={itemVariants} whileHover={{ scale: 1.02 }} transition={{ type: "spring", stiffness: 400, damping: 10 } as Transition}>
              <h3 className="text-xl font-semibold text-rhizoma-green flex items-center gap-3">
                <span className="text-2xl">📧</span> E-mail
              </h3>
              <p className="text-gray-700 mt-1">contato@rhizoma.org</p>
            </motion.div>
            <motion.div variants={itemVariants} whileHover={{ scale: 1.02 }} transition={{ type: "spring", stiffness: 400, damping: 10 } as Transition}>
              <h3 className="text-xl font-semibold text-rhizoma-green flex items-center gap-3">
                <span className="text-2xl">📞</span> Telefone
              </h3>
              <p className="text-gray-700 mt-1">(11) 98765-4321</p>
            </motion.div>
            <motion.div variants={itemVariants} whileHover={{ scale: 1.02 }} transition={{ type: "spring", stiffness: 400, damping: 10 } as Transition}>
              <h3 className="text-xl font-semibold text-rhizoma-green flex items-center gap-3">
                <span className="text-2xl">⏰</span> Horários
              </h3>
              <p className="text-gray-700 mt-1">
                <strong>Cultos de Domingo:</strong> 10h e 18h<br/>
                <strong>Estudo Bíblico:</strong> Quartas-feiras às 19h30
              </p>
            </motion.div>
          </div>

          {/* Coluna do Mapa */}
          <motion.div variants={itemVariants} className="w-full h-80 bg-gray-200 rounded-lg flex items-center justify-center">
            <p className="text-gray-500">Carregando mapa...</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;