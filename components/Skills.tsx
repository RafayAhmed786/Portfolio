'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  Code2,
  Database,
  Layout,
  Zap,
  Cloud,
  GitBranch,
} from 'lucide-react';

export default function Skills() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

const skillCategories = [
  {
    category: 'Frontend',
    icon: Layout,
    skills: ['React', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS'],
    color: 'purple',
  },
  {
    category: 'Backend',
    icon: Code2,
    skills: ['Node.js', 'Express.js', 'REST APIs'],
    color: 'blue',
  },
  {
    category: 'Database',
    icon: Database,
    skills: ['MongoDB', 'Mongoose'],
    color: 'cyan',
  },
  {
    category: 'Tools',
    icon: Cloud,
    skills: ['Git', 'GitHub', 'Vercel', 'Postman'],
    color: 'purple',
  },
  {
    category: 'Core Skills',
    icon: Zap,
    skills: ['Problem Solving', 'Debugging', 'Responsive Design'],
    color: 'blue',
  },
];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section ref={ref} className="py-20 px-6 max-w-6xl mx-auto">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        <motion.h2
          variants={itemVariants}
          className="text-5xl md:text-6xl font-bold mb-16 gradient-text text-center"
        >
          Skills & Expertise
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            const colorClass = {
              purple: 'glow-purple',
              blue: 'glow-blue',
              cyan: 'glow-cyan',
            }[category.color];

            const textColor = {
              purple: 'text-purple-400',
              blue: 'text-blue-400',
              cyan: 'text-cyan-400',
            }[category.color];

            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{
                  scale: 1.05,
                  y: -8,
                }}
                className={`glass rounded-2xl p-8 ${colorClass} transition-all cursor-pointer`}
              >
                <div className="flex items-center gap-4 mb-6">
                  <Icon className={`w-8 h-8 ${textColor}`} />
                  <h3 className={`text-2xl font-bold ${textColor}`}>
                    {category.category}
                  </h3>
                </div>
                <div className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skillIndex}
                      whileHover={{ x: 8 }}
                      className="flex items-center gap-3"
                    >
                      <span className="w-2 h-2 bg-gradient-to-r from-purple-400 to-cyan-400 rounded-full" />
                      <p className="text-gray-300 font-medium">{skill}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
