import { motion } from "motion/react";
import { Trophy, Star, Award, Medal } from "lucide-react";

const ACHIEVEMENTS = [
  {
    title: "1st Place - National Hackathon",
    date: "March 2025",
    description: "Developed an AI-powered educational tool that won first place among 200+ competing teams.",
    icon: <Trophy className="text-yellow-400" size={24} />
  },
  {
    title: "AWS Certified Developer - Associate",
    date: "December 2024",
    description: "Achieved certification demonstrating proficiency in developing, deploying, and debugging cloud-based applications using AWS.",
    icon: <Award className="text-blue-400" size={24} />
  },
  {
    title: "Dean's Excellence List",
    date: "2023 - 2024",
    description: "Recognized for maintaining a top 5% academic standing in the Computer Science Engineering department.",
    icon: <Star className="text-purple-400" size={24} />
  },
  {
    title: "Open Source Contributor",
    date: "Hacktoberfest 2024",
    description: "Successfully merged 10+ pull requests to prominent open-source projects including React and freeCodeCamp.",
    icon: <Medal className="text-emerald-400" size={24} />
  }
];

export function Achievements() {
  return (
    <section id="achievements" className="py-24 relative z-10">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">Key <span className="text-gradient">Achievements</span></h2>
          <div className="h-1 w-20 bg-gradient-to-r from-purple-500 to-indigo-500 mx-auto rounded-full" />
        </motion.div>

        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-indigo-500/20 before:via-purple-500/50 before:to-transparent">
          {ACHIEVEMENTS.map((achievement, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
            >
              {/* Timeline icon */}
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/20 glass-card bg-[#050014] group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all duration-300 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 relative z-10">
                {achievement.icon}
              </div>

              {/* Card */}
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] glass-card p-6 md:p-8 hover:bg-white/10 transition-colors">
                <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wider text-indigo-300 uppercase bg-indigo-500/10 border border-indigo-500/20 rounded-full">
                  {achievement.date}
                </span>
                <h3 className="text-xl font-bold text-white mb-3">{achievement.title}</h3>
                <p className="text-gray-400 leading-relaxed text-sm md:text-base">
                  {achievement.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
