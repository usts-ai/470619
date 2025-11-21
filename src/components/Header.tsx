import { motion } from 'framer-motion';

const Header = () => {
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="sticky top-0 z-50 bg-gradient-to-r from-[#007BFF] via-[#7B1FA2] to-[#40E0D0] shadow-lg backdrop-blur-md"
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center space-x-3"
          >
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg">
              <span className="text-2xl font-bold bg-gradient-to-r from-[#007BFF] to-[#40E0D0] bg-clip-text text-transparent">
                🏆
              </span>
            </div>
            <h1 className="text-lg sm:text-xl font-bold text-white">Défis & Matchs</h1>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="relative"
          >
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm cursor-pointer">
              <span className="text-white text-lg">👤</span>
            </div>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-1 -right-1 w-4 h-4 bg-[#FF5252] rounded-full border-2 border-white"
            />
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
