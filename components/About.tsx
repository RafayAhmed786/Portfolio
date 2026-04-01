"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function About() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8 },
    },
  };

  const stats = [
    { label: "Projects", value: "6+" },
    { label: "Tech Stack", value: "MERN" },
    { label: "Experience", value: "6+ Months" },
    { label: "Role", value: "Instructor" },
  ];

  return (
    <section ref={ref} className="py-20 px-6 max-w-6xl mx-auto">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        <motion.h2
          variants={itemVariants}
          className="text-5xl md:text-6xl font-bold mb-12 gradient-text"
        >
          About Me
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div variants={itemVariants} className="glass rounded-2xl p-8">
            <p className="text-gray-300 leading-relaxed mb-6 text-lg">
              I&apos;m a self-driven MERN stack developer with hands-on
              experience in building real-world web applications, including an
              eCommerce project where I managed both development and core
              functionality.
            </p>

            <p className="text-gray-300 leading-relaxed text-lg">
              Currently working as a web development instructor, I focus on
              improving my skills in MongoDB, Express.js, React, and Node.js,
              and I am actively seeking internship or junior developer
              opportunities to grow in a professional environment.
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass rounded-xl p-6 text-center glow-purple hover:glow-purple transition-all"
              >
                <p className="text-4xl font-bold text-purple-400 mb-2">
                  {stat.value}
                </p>
                <p className="text-gray-400 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div variants={itemVariants} className="glass rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-cyan-400 mb-6">What I Do</h3>
          <ul className="space-y-4">
            {[
              "Build responsive web applications using React and Tailwind CSS",
              "Develop REST APIs and backend systems with Node.js and Express",
              "Work with MongoDB to design and manage databases",
              "Create modern UI with smooth animations and clean design",
              "Teach and mentor students in web development",
              "Continuously learn and improve MERN stack skills",
            ].map((item, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                className="flex items-center gap-3 text-gray-300"
              >
                <span className="w-2 h-2 bg-cyan-400 rounded-full" />
                {item}
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </motion.div>
    </section>
  );
}
