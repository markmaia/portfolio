import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, ArrowUpRight, Star, ChevronLeft, ChevronRight } from 'lucide-react';

const Projects = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);

  const projects = [
    {
      title: "E-Commerce Platform",
      description: "Full-featured e-commerce solution with real-time inventory, payment processing, and admin dashboard.",
      tags: ["React", "Node.js", "MongoDB", "Stripe"],
      github: "https://github.com",
      live: "https://demo.com",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80",
      featured: true
    },
    {
      title: "Task Management App",
      description: "Collaborative task management with drag & drop, real-time updates, and team collaboration.",
      tags: ["Next.js", "TypeScript", "Socket.io", "Tailwind"],
      github: "https://github.com",
      live: "https://demo.com",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Weather Dashboard",
      description: "Beautiful weather application with 7-day forecasts, location-based updates, and interactive maps.",
      tags: ["React", "Chart.js", "Mapbox", "Weather API"],
      github: "https://github.com",
      live: "https://demo.com",
      image: "https://images.unsplash.com/photo-1592210454359-9043f067919b?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Fitness Tracker",
      description: "Comprehensive fitness tracking application with workout plans, progress analytics, and social features.",
      tags: ["React Native", "Firebase", "Redux", "Chart.js"],
      github: "https://github.com",
      live: "https://demo.com",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Recipe Sharing Platform",
      description: "Social platform for sharing recipes with advanced search, user ratings, and meal planning.",
      tags: ["Next.js", "PostgreSQL", "Prisma", "AWS S3"],
      github: "https://github.com",
      live: "https://demo.com",
      image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Portfolio Builder",
      description: "Drag-and-drop portfolio builder for creatives to showcase their work without coding.",
      tags: ["React", "DND Kit", "Firebase", "Tailwind"],
      github: "https://github.com",
      live: "https://demo.com",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80"
    }
  ];

  // Calculate how many projects to show based on screen size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setVisibleCount(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCount(2);
      } else {
        setVisibleCount(3);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const nextSlide = () => {
    if (currentIndex + visibleCount < projects.length) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  // Get the projects to display
  const displayedProjects = projects.slice(currentIndex, currentIndex + visibleCount);

  return (
    <section className="py-24 md:py-32 px-6 bg-gray-900/30">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-sm font-medium text-purple-400 bg-purple-500/10 px-4 py-2 rounded-full mb-4">
            <Star size={14} />
            <span>PORTFOLIO</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Featured{' '}
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            A selection of my recent work showcasing design and development expertise.
          </p>
        </div>

        {/* Projects Section with Visible Arrows */}
        <div className="relative">
          {/* Left Arrow - ALWAYS VISIBLE (just disabled) */}
          <button
            onClick={prevSlide}
            disabled={currentIndex === 0}
            className={`
              absolute left-0 top-1/2 -translate-y-1/2 -ml-4 md:-ml-8 
              z-50 flex items-center justify-center 
              w-12 h-12 rounded-full 
              border-2 transition-all duration-300 
              shadow-xl backdrop-blur-sm
              ${currentIndex === 0 
                ? 'bg-gray-900/80 border-gray-700 text-gray-500 cursor-not-allowed' 
                : 'bg-gray-900 border-blue-500/50 text-blue-400 hover:bg-gray-800 hover:border-blue-500 hover:scale-110'
              }
            `}
            aria-label="Previous projects"
          >
            <ChevronLeft size={28} />
          </button>

          {/* Projects Grid */}
          <div className="flex justify-center">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl">
              {displayedProjects.map((project, idx) => (
                <motion.div
                  key={currentIndex + idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="group relative rounded-2xl overflow-hidden border border-gray-800 hover:border-blue-500/30 transition-all duration-500 hover:scale-[1.02] bg-gray-900/50 backdrop-blur-sm h-full"
                >
                  {project.featured && (
                    <div className="absolute top-4 left-4 z-10">
                      <span className="px-3 py-1 text-xs font-medium bg-gradient-to-r from-blue-500 to-purple-600 rounded-full">
                        Featured
                      </span>
                    </div>
                  )}

                  {/* Project Image */}
                  <div className="overflow-hidden h-48 md:h-56">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>

                  {/* Project Content */}
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                        {project.title}
                      </h3>
                      <ArrowUpRight size={20} className="text-gray-400 group-hover:text-blue-400 transition-colors" />
                    </div>
                    
                    <p className="text-gray-400 mb-4 text-sm leading-relaxed">
                      {project.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-gray-800/50 rounded-full text-xs text-gray-300 border border-gray-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="flex gap-4">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm"
                      >
                        <Github size={16} />
                        Code
                      </a>
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-gray-400 hover:text-blue-400 transition-colors text-sm"
                      >
                        <ExternalLink size={16} />
                        Live Demo
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Arrow - ALWAYS VISIBLE (just disabled) */}
          <button
            onClick={nextSlide}
            disabled={currentIndex + visibleCount >= projects.length}
            className={`
              absolute right-0 top-1/2 -translate-y-1/2 -mr-4 md:-mr-8 
              z-50 flex items-center justify-center 
              w-12 h-12 rounded-full 
              border-2 transition-all duration-300 
              shadow-xl backdrop-blur-sm
              ${currentIndex + visibleCount >= projects.length
                ? 'bg-gray-900/80 border-gray-700 text-gray-500 cursor-not-allowed' 
                : 'bg-gray-900 border-blue-500/50 text-blue-400 hover:bg-gray-800 hover:border-blue-500 hover:scale-110'
              }
            `}
            aria-label="Next projects"
          >
            <ChevronRight size={28} />
          </button>
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center items-center gap-6 mt-12">
          <div className="flex gap-3">
            {Array.from({ length: Math.max(1, projects.length - visibleCount + 1) }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-4 h-4 rounded-full transition-all duration-300 ${
                  currentIndex === idx
                    ? 'bg-blue-500 scale-125'
                    : 'bg-gray-700 hover:bg-gray-600'
                }`}
                aria-label={`Go to project set ${idx + 1}`}
              />
            ))}
          </div>
          
          <div className="text-gray-400 text-sm">
            <span className="text-blue-400 font-bold">{currentIndex + 1}-{Math.min(currentIndex + visibleCount, projects.length)}</span>
            <span className="mx-2">of</span>
            <span>{projects.length}</span>
          </div>
        </div>

        {/* View All Button */}
        <div className="text-center mt-16">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 border border-gray-700 rounded-lg hover:border-blue-500 hover:text-blue-400 transition-colors text-white group"
          >
            <span>View All Projects on GitHub</span>
            <ExternalLink size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>

    
        
      
    </section>
  );
};

export default Projects;