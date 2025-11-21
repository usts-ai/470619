import { motion } from 'framer-motion';

const PaymentSection = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="container mx-auto px-4 py-6"
    >
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Paiements & Gains</h2>
      <div className="grid grid-cols-2 gap-4">
        <motion.div
          whileHover={{ scale: 1.05, y: -5 }}
          className="bg-gradient-to-br from-[#00C9FF] to-[#92FE9D] rounded-2xl p-6 shadow-lg"
        >
          <div className="text-white">
            <div className="text-sm opacity-90 mb-2">Solde disponible</div>
            <div className="text-3xl font-bold">€1,250</div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-4 bg-white text-[#007BFF] font-semibold py-2 px-4 rounded-lg w-full"
            >
              Retirer
            </motion.button>
          </div>
        </motion.div>
        <motion.div
          whileHover={{ scale: 1.05, y: -5 }}
          className="bg-gradient-to-br from-[#7B1FA2] to-[#40E0D0] rounded-2xl p-6 shadow-lg"
        >
          <div className="text-white">
            <div className="text-sm opacity-90 mb-2">Total gagné</div>
            <div className="text-3xl font-bold">€3,450</div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-4 bg-white text-[#7B1FA2] font-semibold py-2 px-4 rounded-lg w-full"
            >
              Historique
            </motion.button>
          </div>
        </motion.div>
      </div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-4 bg-white rounded-2xl p-4 shadow-lg"
      >
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-gray-500">Dernier paiement</div>
            <div className="font-semibold text-gray-800">€150 - Défi Football</div>
          </div>
          <div className="text-green-500 font-bold">+€150</div>
        </div>
      </motion.div>
    </motion.section>
  );
};

export default PaymentSection;
