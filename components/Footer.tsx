'use client';
import { motion } from "framer-motion";
import { Github, Linkedin, Twitter, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: Github,
      label: "GitHub",
      href: "https://github.com/RafayAhmed786",
      color: "hover:text-gray-300",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/a445512a5-rafay-ahmed/",
      color: "hover:text-blue-400",
    },
    {
      icon: Twitter,
      label: "Twitter",
      href: "https://x.com/RafayAhmed37386",
      color: "hover:text-sky-400",
    },
    {
      icon: Mail,
      label: "Email",
      href: "mailto:rafayahmedrtech@gmail.com",
      color: "hover:text-purple-400",
    },
    {
      icon: Phone,
      label: "Phone",
      href: "tel:+919876543210",
      color: "hover:text-green-400",
    },
    {
      icon: MapPin,
      label: "Location",
      href: "https://www.google.com/maps/place/Lucknow",
      color: "hover:text-pink-400",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <footer className="border-t border-gray-800 bg-black/50">
      <motion.div
        className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-12"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {/* Brand */}
        <motion.div variants={itemVariants}>
          <h3 className="text-2xl font-bold gradient-text mb-4">Rafay Ahmed</h3>
          <p className="text-gray-400 leading-relaxed">
            MERN Stack Developer | Instructor | Building modern web experiences
          </p>
        </motion.div>

        {/* Quick Links */}
        <motion.div variants={itemVariants}>
          <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
          <ul className="space-y-2">
            {["About", "Projects", "Experience", "Contact"].map((link) => (
              <li key={link}>
                <a
                  href={`#${link.toLowerCase()}`}
                  className="text-gray-400 hover:text-purple-400 transition-colors"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Social Links */}
        <motion.div variants={itemVariants}>
          <h4 className="text-lg font-semibold text-white mb-4">Follow Me</h4>
          <div className="flex gap-4">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              const isContact =
                social.label === "Email" ||
                social.label === "Phone" ||
                social.label === "Location";

              return (
                <motion.div
                  key={social.label}
                  whileHover={{ scale: 1.2, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-10 h-10 rounded-lg bg-gray-900 flex items-center justify-center text-gray-400 ${social.color} cursor-pointer`}
                >
                  <a
                    href={social.href}
                    target={isContact ? "_self" : "_blank"}
                    rel={isContact ? undefined : "noopener noreferrer"}
                    className="w-full h-full flex items-center justify-center"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </motion.div>

      {/* Divider */}
      <div className="border-t border-gray-800 pt-8">
        <motion.p
          variants={itemVariants}
          className="text-center text-gray-500 text-sm"
        >
          &copy; {currentYear} Rafay Ahmed. All rights reserved.
        </motion.p>
      </div>
    </footer>
  );
}