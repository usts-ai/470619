import { motion } from 'framer-motion';

const ProfileSection = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="container mx-auto px-4 py-6"
    >
      <div className="bg-gradient-to-br from-[#007BFF] via-[#7B1FA2] to-[#40E0D0] rounded-3xl p-6 shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10 backdrop-blur-sm" />
        <div className="relative z-10">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.4, type: 'spring', stiffness: 200 }}
            className="flex items-center space-x-4 mb-4"
          >
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
                alt="Profil"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <motion.h2
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-2xl font-bold text-white mb-1"
              >
                Alex Martin
              </motion.h2>
              <motion.p
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-white/80 text-sm"
              >
                Niveau Expert
              </motion.p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="grid grid-cols-3 gap-4 mt-6"
          >
            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4 text-center">
              <div className="text-2xl font-bold text-white">12</div>
              <div className="text-white/80 text-xs mt-1">Victoires</div>
            </div>
            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4 text-center">
              <div className="text-2xl font-bold text-white">€1,250</div>
              <div className="text-white/80 text-xs mt-1">Gains</div>
            </div>
            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4 text-center">
              <div className="text-2xl font-bold text-white">8</div>
              <div className="text-white/80 text-xs mt-1">En cours</div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default ProfileSection;
