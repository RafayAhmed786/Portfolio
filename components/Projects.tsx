'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Button } from '@/components/ui/button';
import { ExternalLink, Github } from 'lucide-react';

export default function Projects() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description:
      'Full-stack MERN e-commerce application with authentication, cart, and product management.',
    image: 'linear-gradient(135deg, #a855f7 0%, #0ea5e9 100%)',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    link: '#',
    github: '#',
  },
  {
    id: 2,
    title: 'Portfolio Website',
    description:
      'Modern portfolio with animations, responsive design, and contact form.',
    image: 'linear-gradient(135deg, #06b6d4 0%, #a855f7 100%)',
    tech: ['React', 'Tailwind', 'Framer Motion'],
    link: '#',
    github: '#',
  },
  {
    id: 3,
    title: 'Task Management App',
    description:
      'Task management system with CRUD operations and user-based data handling.',
    image: 'linear-gradient(135deg, #0ea5e9 0%, #06b6d4 100%)',
    tech: ['React', 'Node.js', 'MongoDB'],
    link: '#',
    github: '#',
  },
  {
    id: 4,
    title: 'Blog Platform',
    description:
      'Blog application with authentication and content management features.',
    image: 'linear-gradient(135deg, #ec4899 0%, #a855f7 100%)',
    tech: ['MERN Stack'],
    link: '#',
    github: '#',
  },
  {
    id: 5,
    title: 'Chat Application',
    description:
      'Real-time chat application with basic messaging functionality.',
    image: 'linear-gradient(135deg, #f59e0b 0%, #ec4899 100%)',
    tech: ['React', 'Node.js', 'Socket.io'],
    link: '#',
    github: '#',
  },
  {
    id: 6,
    title: 'Admin Dashboard',
    description:
      'Dashboard for managing users, data, and analytics with clean UI.',
    image: 'linear-gradient(135deg, #a855f7 0%, #06b6d4 100%)',
    tech: ['React', 'Express', 'MongoDB'],
    link: '#',
    github: '#',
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
          Featured Projects
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              whileHover={{
                y: -10,
                scale: 1.02,
              }}
              className="glass rounded-2xl overflow-hidden group cursor-pointer glow-purple"
            >
              <div
                className="h-48 w-full relative overflow-hidden"
                style={{ background: project.image }}
              >
                <motion.div
                  className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"
                  initial={{ opacity: 0.4 }}
                  whileHover={{ opacity: 0.2 }}
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, idx) => (
                    <span
                      key={idx}
                      className="text-xs bg-purple-400/10 text-purple-300 px-3 py-1 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <Button
                    size="sm"
                    className="flex-1 bg-cyan-600 hover:bg-cyan-700 text-white gap-2"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Visit
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-gray-600 text-gray-300 hover:bg-gray-800 gap-2"
                  >
                    <Github className="w-4 h-4" />
                    Code
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
