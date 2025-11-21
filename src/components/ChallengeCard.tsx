import { motion } from 'framer-motion';
import { useState } from 'react';

interface ChallengeCardProps {
  id: number;
  title: string;
  category: string;
  prize: number;
  participants: number;
  image: string;
  difficulty: 'Facile' | 'Moyen' | 'Difficile';
}

const ChallengeCard = ({ id, title, category, prize, participants, image, difficulty }: ChallengeCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  const difficultyColors = {
    Facile: 'bg-green-500',
    Moyen: 'bg-yellow-500',
    Difficile: 'bg-red-500',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: id * 0.1 }}
      whileHover={{ y: -8, scale: 1.02 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer"
    >
      <div className="relative h-48 overflow-hidden">
        <motion.img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
          animate={{ scale: isHovered ? 1.1 : 1 }}
          transition={{ duration: 0.3 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute top-3 right-3">
          <span className={`${difficultyColors[difficulty]} text-white text-xs font-semibold px-3 py-1 rounded-full`}>
            {difficulty}
          </span>
        </div>
        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="text-white font-bold text-lg mb-1">{title}</h3>
          <p className="text-white/80 text-sm">{category}</p>
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">💰</span>
            <span className="font-bold text-lg text-[#007BFF]">€{prize}</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-gray-500 text-sm">👥 {participants}</span>
          </div>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white font-semibold py-3 rounded-xl shadow-lg hover:shadow-xl transition-all"
        >
          Participer
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ChallengeCard;
