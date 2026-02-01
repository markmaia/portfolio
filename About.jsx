import React from "react";
import { motion } from "framer-motion";
import { Check, Code, Palette, Users, Rocket } from "lucide-react";

const About = () => {
  const skills = [
    "React", "TypeScript", "Next.js", "Tailwind CSS",
    "Node.js", "Figma", "Git", "REST APIs", "GraphQL",
    "MongoDB", "Firebase", "AWS", "Jest", "Cypress"
  ];

  const features = [
    {
      icon: Code,
      title: "Clean Code",
      description: "Writing maintainable and scalable code with best practices"
    },
    {
      icon: Palette,
      title: "Pixel Perfect",
      description: "Attention to detail in design implementation"
    },
    {
      icon: Users,
      title: "Team Player",
      description: "Collaborating effectively in team environments"
    },
    {
      icon: Rocket,
      title: "Fast Learner",
      description: "Quickly adapting to new technologies and challenges"
    }
  ];

  return (
    <div>
      {/* "Hi I'm Mark" Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white">
          Hi, I'm <span className="text-blue-400">Mark</span>
        </h1>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
          A passionate Full-Stack Developer specializing in creating modern, 
          performant web applications with cutting-edge technologies.
        </p>
      </motion.div>

      {/* Your existing content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
        <div>
          <motion.h2
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-6 text-white"
          >
            Crafting <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Digital Experiences</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-300 text-lg mb-6"
          >
            I specialize in building modern web applications with focus on performance, 
            accessibility, and user experience. With 3+ years of experience, I've worked 
            on projects ranging from small business websites to large-scale applications.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-300 text-lg"
          >
            My approach combines technical expertise with creative problem-solving 
            to deliver solutions that not only work flawlessly but also provide 
            exceptional user experiences.
          </motion.p>
        </div>

        <div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-gray-900/50 to-gray-900/30 rounded-2xl p-8 border border-gray-800/50"
          >
            <h3 className="text-2xl font-bold mb-6 text-white">What I Bring</h3>
            <div className="grid grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex flex-col items-center text-center p-4 rounded-xl bg-gray-900/30 hover:bg-gray-800/30 transition-colors duration-300"
                >
                  <feature.icon className="w-10 h-10 text-blue-400 mb-3" />
                  <h4 className="font-bold mb-2 text-white">{feature.title}</h4>
                  <p className="text-sm text-gray-400">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Skills Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h3 className="text-3xl font-bold text-center mb-10 text-white">Technologies I Work With</h3>
        <div className="flex flex-wrap justify-center gap-3">
          {skills.map((skill, index) => (
            <motion.span
              key={skill}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.03 }}
              className="px-5 py-2.5 bg-gray-900/50 hover:bg-gray-800/70 border border-gray-800 hover:border-blue-500/30 rounded-full text-gray-300 hover:text-white transition-all duration-300 cursor-default group"
            >
              <span className="flex items-center gap-2">
                <Check size={14} className="text-green-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                {skill}
              </span>
            </motion.span>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default About;