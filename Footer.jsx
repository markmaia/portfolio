import { Heart, ArrowUp } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="py-12 px-6 border-t border-gray-800 relative">
      <div className="container mx-auto">
        <div className="flex flex-col items-center">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Mark Maina
            </div>
            <div className="text-gray-400 text-sm text-center mt-2">Frontend Developer</div>
          </motion.div>

          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-gray-400 text-sm mb-8 text-center"
          >
            <p>© {currentYear} Mark Maina. All rights reserved.</p>
            <p className="mt-2 flex items-center justify-center">
              Made with
              <Heart size={14} className="mx-1 text-red-500 fill-red-500" />
              using React & Tailwind CSS
            </p>
          </motion.div>

          {/* Back to top */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-3 rounded-full bg-gray-900/50 border border-gray-800 hover:border-blue-500/30 transition-colors"
            aria-label="Back to top"
          >
            <ArrowUp size={20} className="text-gray-400" />
          </motion.button>

          {/* Links */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex gap-6 mt-8 text-sm text-gray-500"
          >
            <a href="#privacy" className="hover:text-gray-300 transition-colors">
              Privacy Policy
            </a>
            <a href="#terms" className="hover:text-gray-300 transition-colors">
              Terms of Service
            </a>
            <a href="#cookies" className="hover:text-gray-300 transition-colors">
              Cookies
            </a>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;