import { motion } from "motion/react";
import { CIcon } from "./icons/CIcon";

const SKILL_CATEGORIES = [
  {
    title: "Languages",
    skills: ["C", "C++", "Java", "Python", "JavaScript", "TypeScript"],
  },
  {
    title: "Frameworks & Libraries",
    skills: ["React.js", "Node.js", "Express.js", "Tailwind CSS", "Bootstrap", "Next.js"],
  },
  {
    title: "Tools & Version Control",
    skills: ["Git", "GitHub", "VS Code", "Postman", "Figma", "Docker"],
  },
  {
    title: "Databases",
    skills: ["MongoDB", "PostgreSQL", "MySQL", "Firebase"],
  }
];

export function Skills() {
  return (
    <section id="skills" className="py-24 relative z-10">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">Technical <span className="text-gradient">Skills</span></h2>
          <div className="h-1 w-20 bg-gradient-to-r from-purple-500 to-indigo-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {SKILL_CATEGORIES.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-8"
            >
              <h3 className="text-xl font-semibold mb-6 text-purple-200 border-b border-white/10 pb-4">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <motion.div
                    key={skill}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="glass-button px-4 py-2 rounded-lg flex items-center gap-2 cursor-default group"
                  >
                    {skill === "C" ? (
                      <CIcon className="w-4 h-4" />
                    ) : (
                      <span className="w-2 h-2 rounded-full bg-gradient-to-r from-purple-400 to-indigo-400 group-hover:shadow-[0_0_10px_rgba(168,85,247,0.8)] transition-all" />
                    )}
                    <span className="text-gray-200 font-medium text-sm">{skill}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
