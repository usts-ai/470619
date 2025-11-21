import { motion } from 'framer-motion';
import Header from '../components/Header';
import ProfileSection from '../components/ProfileSection';
import ChallengeCard from '../components/ChallengeCard';
import PaymentSection from '../components/PaymentSection';
import HistorySection from '../components/HistorySection';
import Footer from '../components/Footer';

interface Challenge {
  id: number;
  title: string;
  category: string;
  prize: number;
  participants: number;
  image: string;
  difficulty: 'Facile' | 'Moyen' | 'Difficile';
}

const MobileApp = () => {
  const challenges: Challenge[] = [
    {
      id: 1,
      title: 'Défi Football',
      category: 'Sport',
      prize: 500,
      participants: 24,
      image: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=800&h=600&fit=crop',
      difficulty: 'Moyen',
    },
    {
      id: 2,
      title: 'Match Tennis',
      category: 'Sport',
      prize: 300,
      participants: 16,
      image: 'https://images.unsplash.com/photo-1534158914592-062992fbe900?w=800&h=600&fit=crop',
      difficulty: 'Facile',
    },
    {
      id: 3,
      title: 'Défi eSport',
      category: 'Gaming',
      prize: 1000,
      participants: 48,
      image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&h=600&fit=crop',
      difficulty: 'Difficile',
    },
    {
      id: 4,
      title: 'Match Basketball',
      category: 'Sport',
      prize: 400,
      participants: 20,
      image: 'https://images.unsplash.com/photo-1519869325930-2811481507cc?w=800&h=600&fit=crop',
      difficulty: 'Moyen',
    },
    {
      id: 5,
      title: 'Défi Course',
      category: 'Fitness',
      prize: 250,
      participants: 32,
      image: 'https://images.unsplash.com/photo-1571008887538-b36bb32f4571?w=800&h=600&fit=crop',
      difficulty: 'Facile',
    },
    {
      id: 6,
      title: 'Match Volley',
      category: 'Sport',
      prize: 350,
      participants: 18,
      image: 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=800&h=600&fit=crop',
      difficulty: 'Moyen',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <Header />
      <main className="pb-8">
        <ProfileSection />
        <section className="container mx-auto px-4 py-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex items-center justify-between mb-4"
          >
            <h2 className="text-2xl font-bold text-gray-800">Défis disponibles</h2>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="text-[#007BFF] font-semibold text-sm"
            >
              Voir tout
            </motion.button>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {challenges.map((challenge) => (
              <ChallengeCard key={challenge.id} {...challenge} />
            ))}
          </div>
        </section>
        <PaymentSection />
        <HistorySection />
      </main>
      <Footer />
    </div>
  );
};

export default MobileApp;
