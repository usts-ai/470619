import { motion } from 'framer-motion';

const Footer = () => {
  const socialLinks = [
    { icon: '📱', label: 'App' },
    { icon: '💬', label: 'Support' },
    { icon: '📧', label: 'Contact' },
    { icon: '⚙️', label: 'Paramètres' },
  ];

  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.7 }}
      className="bg-gradient-to-r from-gray-800 to-gray-900 text-white mt-8"
    >
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
          {socialLinks.map((link, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="text-center cursor-pointer"
            >
              <div className="text-3xl mb-2">{link.icon}</div>
              <div className="text-sm opacity-80">{link.label}</div>
            </motion.div>
          ))}
        </div>
        <div className="border-t border-white/20 pt-6 text-center">
          <p className="text-sm opacity-60 mb-2">
            © 2024 Défis & Matchs. Tous droits réservés.
          </p>
          <div className="flex justify-center space-x-4 text-xs opacity-60">
            <span className="hover:opacity-100 cursor-pointer transition-opacity">Mentions légales</span>
            <span className="hover:opacity-100 cursor-pointer transition-opacity">CGU</span>
            <span className="hover:opacity-100 cursor-pointer transition-opacity">Confidentialité</span>
          </div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
