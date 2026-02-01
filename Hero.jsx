// src/sections/Hero.jsx
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center px-6 pt-20 pb-16 md:pt-0"
    >
      <div className="max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extrabold tracking-tight leading-tight">
            <span className="relative">
              {/* Main animated gradient text */}
              <span className="animated-gradient-text">
                Marko
              </span>
              {/* Shimmer overlay for extra effect */}
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent bg-[length:200%_100%] bg-clip-text text-transparent animate-shimmer-text opacity-70 pointer-events-none select-none">
                Marko
              </span>
            </span>
            <span className="block text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-gray-300 mt-4">
              Maina
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-6 text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto"
          >
            Full-Stack Developer &amp; UI/UX Enthusiast
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-4 text-lg md:text-xl text-gray-400 max-w-2xl mx-auto"
          >
            Building modern, performant and beautiful web experiences.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-10 flex flex-col sm:flex-row gap-5 justify-center"
          >
            <a
              href="#projects"
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold rounded-lg shadow-lg shadow-blue-900/30 transition-all duration-300 transform hover:scale-[1.03]"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="px-8 py-4 border border-gray-600 hover:border-gray-400 text-gray-200 hover:text-white font-semibold rounded-lg transition-all duration-300"
            >
              Get in Touch
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Optional subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-950/10 via-transparent to-transparent pointer-events-none" />
    </section>
  );
};

export default Hero;