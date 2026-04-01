'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Briefcase, Calendar } from 'lucide-react';

export default function Experience() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

 const experiences = [
  {
    id: 1,
    title: 'Web Development Instructor',
    company: 'Aptech (Scheme 33)',
    period: 'Sep 2025 - Present',
    description:
      'Teaching web development concepts including HTML, CSS, JavaScript, and MERN stack basics. Mentoring students and helping them build practical projects.',
    achievements: [
      'Guided students in building real-world projects',
      'Improved students’ coding and problem-solving skills',
      'Delivered structured programming sessions',
    ],
  },
  {
    id: 2,
    title: 'eCommerce Project (Self-Started)',
    company: 'Personal Startup',
    period: '2024',
    description:
      'Built and managed an eCommerce project, handling development, product management, and basic operations. Gained hands-on experience in real-world application flow.',
    achievements: [
      'Developed core application features',
      'Managed product listings and workflow',
      'Learned practical problem-solving in real scenarios',
    ],
  },
  {
    id: 3,
    title: 'Sales Associate',
    company: 'Private Organization',
    period: '2024',
    description:
      'Worked in sales, improving communication, client handling, and understanding of user needs.',
    achievements: [
      'Developed strong communication skills',
      'Handled customer interactions',
      'Learned practical business communication',
    ],
  },
];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section ref={ref} className="py-20 px-6 max-w-4xl mx-auto">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        <motion.h2
          variants={itemVariants}
          className="text-5xl md:text-6xl font-bold mb-16 gradient-text text-center"
        >
          Experience
        </motion.h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-purple-600 to-cyan-600 transform md:-translate-x-1/2" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                variants={itemVariants}
                className={`relative md:flex ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-purple-600 rounded-full top-8 transform -translate-x-1.5 md:-translate-x-2 border-4 border-black" />

                {/* Content */}
                <div
                  className={`ml-12 md:ml-0 md:w-1/2 ${
                    index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'
                  }`}
                >
                  <motion.div
                    whileHover={{ scale: 1.02, y: -5 }}
                    className="glass rounded-xl p-6 glow-purple"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-2xl font-bold text-white">
                          {exp.title}
                        </h3>
                        <p className="text-purple-400 font-semibold">
                          {exp.company}
                        </p>
                      </div>
                      <Briefcase className="w-6 h-6 text-cyan-400" />
                    </div>

                    <div className="flex items-center gap-2 text-gray-400 mb-4">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">{exp.period}</span>
                    </div>

                    <p className="text-gray-300 mb-4 leading-relaxed">
                      {exp.description}
                    </p>

                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-gray-400 text-sm">
                          <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
