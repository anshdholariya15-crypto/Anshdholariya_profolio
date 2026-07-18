import React from "react";
import { motion } from "motion/react";
import { Code2, BookOpen, Users, Lightbulb } from "lucide-react";

export function About() {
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
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="about" className="py-24 relative z-10">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">About <span className="text-gradient">Me</span></h2>
          <div className="h-1 w-20 bg-gradient-to-r from-purple-500 to-indigo-500 mx-auto rounded-full" />
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-12 gap-8"
        >
          <motion.div variants={itemVariants} className="md:col-span-5 flex flex-col justify-center">
            <div className="relative w-full aspect-square max-w-sm mx-auto">
              {/* Decorative rings behind image */}
              <div className="absolute inset-0 rounded-full border border-purple-500/30 scale-[1.15] animate-spin-slow" style={{ animationDuration: '15s' }} />
              <div className="absolute inset-0 rounded-full border border-indigo-500/20 scale-[1.3] animate-spin-slow" style={{ animationDuration: '20s', animationDirection: 'reverse' }} />
              
              {/* Profile image placeholder */}
              <div className="relative w-full h-full rounded-full overflow-hidden glass-card p-2 border-purple-500/50 shadow-[0_0_40px_-10px_rgba(168,85,247,0.4)]">
                <div className="w-full h-full rounded-full overflow-hidden bg-gradient-to-br from-purple-900/40 to-indigo-900/40 flex items-center justify-center">
                  <span className="text-4xl text-white/50 font-bold">AD</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="md:col-span-7 flex flex-col justify-center space-y-6">
            <div className="glass-card p-8 lg:p-10 text-lg text-gray-300 leading-relaxed">
              <p className="mb-4">
                Hello! I'm Ansh Dholariya, a passionate <strong className="text-purple-300">BE-2 (2nd Year) Computer Science Engineering student</strong> at The Maharaja Sayajirao University of Baroda (MSU Baroda).
              </p>
              <p className="mb-4">
                I specialize in full-stack web development and have a deep interest in problem-solving and algorithms. I love building scalable, impactful applications that solve real-world problems.
              </p>
              <p>
                Beyond coding, I am dedicated to fostering a strong tech community. As the Club President at Dev Infinity and a Web Team Member at Code Vimarsh, I actively mentor peers, organize hackathons, and contribute to collaborative projects.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <InfoCard icon={<Code2 className="text-purple-400" size={24} />} title="Full-Stack Dev" />
              <InfoCard icon={<Users className="text-indigo-400" size={24} />} title="Community Leader" />
              <InfoCard icon={<BookOpen className="text-fuchsia-400" size={24} />} title="Lifelong Learner" />
              <InfoCard icon={<Lightbulb className="text-blue-400" size={24} />} title="Problem Solver" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function InfoCard({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <div className="glass-card p-4 flex items-center gap-4 hover:bg-white/10 transition-colors cursor-default">
      <div className="p-2 rounded-lg bg-white/5 border border-white/10">
        {icon}
      </div>
      <span className="font-medium text-gray-200">{title}</span>
    </div>
  );
}
