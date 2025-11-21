import { motion } from 'framer-motion';

interface HistoryItem {
  id: number;
  title: string;
  date: string;
  result: 'Gagné' | 'Perdu' | 'En cours';
  amount: number;
}

const HistorySection = () => {
  const historyItems: HistoryItem[] = [
    { id: 1, title: 'Défi Football - Finale', date: '15 Jan 2024', result: 'Gagné', amount: 150 },
    { id: 2, title: 'Match Tennis - Quart', date: '12 Jan 2024', result: 'Gagné', amount: 80 },
    { id: 3, title: 'Défi Basketball', date: '10 Jan 2024', result: 'Perdu', amount: -50 },
    { id: 4, title: 'Match eSport', date: '08 Jan 2024', result: 'Gagné', amount: 200 },
    { id: 5, title: 'Défi Course', date: '05 Jan 2024', result: 'En cours', amount: 0 },
  ];

  const getResultColor = (result: string) => {
    switch (result) {
      case 'Gagné':
        return 'text-green-500 bg-green-50';
      case 'Perdu':
        return 'text-red-500 bg-red-50';
      default:
        return 'text-blue-500 bg-blue-50';
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.5 }}
      className="container mx-auto px-4 py-6"
    >
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Historique</h2>
      <div className="space-y-3">
        {historyItems.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 + index * 0.1 }}
            whileHover={{ x: 5, scale: 1.02 }}
            className="bg-white rounded-xl p-4 shadow-md flex items-center justify-between"
          >
            <div className="flex-1">
              <div className="font-semibold text-gray-800 mb-1">{item.title}</div>
              <div className="text-sm text-gray-500">{item.date}</div>
            </div>
            <div className="flex items-center space-x-3">
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getResultColor(item.result)}`}>
                {item.result}
              </span>
              {item.amount !== 0 && (
                <span className={`font-bold ${item.amount > 0 ? 'text-green-500' : 'text-red-500'}`}>
                  {item.amount > 0 ? '+' : ''}€{item.amount}
                </span>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default HistorySection;
