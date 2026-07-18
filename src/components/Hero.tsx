import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ChevronDown, Github, Linkedin, Mail } from "lucide-react";

export function Hero() {
  const roles = ["Computer Science Student", "Full-Stack Developer", "Club President"];
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-center pt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 w-full flex flex-col items-center text-center z-10">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border-white/20 text-sm font-medium text-purple-200"
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Available for new opportunities
        </motion.div>

        <motion.h1 
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Hi, I'm <br className="md:hidden" />
          <span className="text-gradient">Ansh Dholariya</span>
        </motion.h1>

        <motion.div 
          className="h-12 md:h-16 mb-6 overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <motion.p
            key={currentRoleIndex}
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -40, opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xl md:text-3xl text-gray-400 font-medium"
          >
            {roles[currentRoleIndex]}
          </motion.p>
        </motion.div>

        <motion.p 
          className="max-w-2xl text-gray-400 text-lg md:text-xl mb-10 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          Crafting beautiful, accessible, and performant web experiences. 
          Passionate about problem-solving and building impactful tech communities.
        </motion.p>

        <motion.div 
          className="flex flex-col sm:flex-row items-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <a href="#projects" className="glass-button px-8 py-4 rounded-full text-white font-medium w-full sm:w-auto text-center">
            View Projects
          </a>
          <a href="#contact" className="glass-card bg-purple-600/20 hover:bg-purple-600/40 border-purple-500/30 px-8 py-4 rounded-full text-white font-medium transition-colors w-full sm:w-auto text-center shadow-[0_0_30px_-5px_rgba(147,51,234,0.3)]">
            Contact Me
          </a>
        </motion.div>

        <motion.div 
          className="flex gap-6 mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <SocialLink href="https://github.com" icon={<Github size={20} />} />
          <SocialLink href="https://linkedin.com" icon={<Linkedin size={20} />} />
          <SocialLink href="mailto:anshdholariya15@gmail.com" icon={<Mail size={20} />} />
        </motion.div>
      </div>

      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <a href="#about" className="text-gray-500 hover:text-white transition-colors flex flex-col items-center gap-2">
            <span className="text-sm font-medium tracking-widest uppercase">Scroll</span>
            <ChevronDown size={24} />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}

function SocialLink({ href, icon }: { href: string; icon: React.ReactNode }) {
  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer"
      className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-gray-400 hover:text-white hover:scale-110 hover:bg-white/10 transition-all duration-300"
    >
      {icon}
    </a>
  );
}
