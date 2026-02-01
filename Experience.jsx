import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, ArrowRight } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      company: "Tech Solutions Inc.",
      position: "Senior Frontend Developer",
      period: "2022 - Present",
      location: "Nairobi,NBO",
      description: "Led development of multiple client projects using React and TypeScript. Improved application performance by 40% through code optimization and modern practices.",
      tags: ["React", "TypeScript", "Next.js", "GraphQL", "AWS"],
      current: true
    },
    {
      company: "Startup Co.",
      position: "Frontend Developer",
      period: "2020 - 2022",
      location: "Remote",
      description: "Built responsive web applications and collaborated with design teams to implement UI components. Contributed to architectural decisions and code reviews.",
      tags: ["React", "JavaScript", "SCSS", "REST APIs", "Jest"],
      current: false
    },
    {
      company: "Digital Agency",
      position: "Web Developer",
      period: "2019 - 2020",
      location: "kenya,",
      description: "Developed websites for various clients using modern web technologies. Worked closely with designers to ensure pixel-perfect implementations.",
      tags: ["HTML", "CSS", "JavaScript", "WordPress", "PHP"],
      current: false
    }
  ];

  return (
    <section className="py-20 px-6 relative">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block"
            >
              <span className="text-sm font-medium text-green-400 bg-green-500/10 px-4 py-2 rounded-full">
                EXPERIENCE
              </span>
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-bold mt-6 mb-4">
              Work{' '}
              <span className="bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
                Journey
              </span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              My professional path through the tech industry.
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-6 md:left-1/2 md:-translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-blue-500/20 via-purple-500/20 to-transparent"></div>

            {experiences.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className={`relative mb-12 ${idx % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}
              >
                {/* Timeline Dot */}
                <div className={`absolute left-6 md:left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full border-4 border-black z-10 ${
                  exp.current 
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 animate-pulse' 
                    : 'bg-gray-800'
                }`}>
                  {exp.current && (
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 animate-ping opacity-20"></div>
                  )}
                </div>

                {/* Content Card */}
                <div className={`md:w-1/2 ${idx % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'}`}>
                  <div className="ml-12 md:ml-0 bg-gray-900/50 p-6 rounded-2xl border border-gray-800 hover:border-blue-500/30 transition-colors duration-500 group">
                    {/* Current Badge */}
                    {exp.current && (
                      <div className="absolute -top-2 left-6 px-3 py-1 text-xs font-medium bg-gradient-to-r from-blue-500 to-purple-600 rounded-full">
                        Current Role
                      </div>
                    )}

                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Briefcase size={18} className="text-blue-400" />
                          <h3 className="text-xl font-bold">{exp.position}</h3>
                        </div>
                        <div className="text-blue-300 font-medium">{exp.company}</div>
                      </div>
                      <ArrowRight size={20} className="text-gray-400 group-hover:text-blue-400 transition-colors" />
                    </div>

                    {/* Meta Info */}
                    <div className="flex flex-wrap items-center gap-4 text-gray-400 mb-4 text-sm">
                      <div className="flex items-center">
                        <Calendar size={14} className="mr-2" />
                        {exp.period}
                      </div>
                      <div className="flex items-center">
                        <MapPin size={14} className="mr-2" />
                        {exp.location}
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-gray-300 mb-5 leading-relaxed">
                      {exp.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-gray-800/50 rounded-full text-xs text-gray-300 border border-gray-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Education Section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-20 p-8 rounded-2xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/20"
          >
            <h3 className="text-2xl font-bold mb-6">Education</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-4 rounded-xl bg-gray-900/50 border border-gray-800">
                <h4 className="font-bold text-lg mb-2">Software Engineering</h4>
                <p className="text-gray-400 text-sm mb-2">Zetech University</p>
                <p className="text-gray-500 text-sm">2021 - 2025</p>
              </div>
              <div className="p-4 rounded-xl bg-gray-900/50 border border-gray-800">
                <h4 className="font-bold text-lg mb-2">Frontend mastery</h4>
                <p className="text-gray-400 text-sm mb-2">Advanced React & TypeScript</p>
                <p className="text-gray-500 text-sm">2022 - 2023</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;