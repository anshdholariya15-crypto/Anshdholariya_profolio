import { motion } from "motion/react";
import { Briefcase, Calendar } from "lucide-react";

const EXPERIENCES = [
  {
    role: "President",
    organization: "Dev Infinity Club",
    duration: "Aug 2024 - Present",
    description: [
      "Leading a community of 500+ student developers.",
      "Organizing hands-on workshops, hackathons, and coding bootcamps.",
      "Mentoring junior members in full-stack development and open-source contributions.",
      "Fostering a culture of innovation and collaborative problem-solving."
    ]
  },
  {
    role: "Web Team Member",
    organization: "Code Vimarsh Club",
    duration: "Jan 2024 - Present",
    description: [
      "Contributing to the development of the club's official website and event portals.",
      "Collaborating with UI/UX designers to implement pixel-perfect, responsive layouts.",
      "Optimizing web performance and ensuring cross-browser compatibility.",
      "Participating in weekly code reviews and tech discussions."
    ]
  }
];

export function Experience() {
  return (
    <section id="experience" className="py-24 relative z-10">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">My <span className="text-gradient">Experience</span></h2>
          <div className="h-1 w-20 bg-gradient-to-r from-purple-500 to-indigo-500 mx-auto rounded-full" />
        </motion.div>

        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-purple-500/20 before:via-purple-500/50 before:to-transparent">
          {EXPERIENCES.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
            >
              {/* Timeline dot */}
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/10 glass-card bg-purple-900/50 text-purple-400 group-hover:text-white group-hover:bg-purple-600 group-hover:shadow-[0_0_20px_rgba(168,85,247,0.5)] transition-all duration-300 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 relative z-10">
                <Briefcase size={18} />
              </div>

              {/* Card */}
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] glass-card p-6 md:p-8 hover:bg-white/10 transition-colors">
                <div className="flex flex-col mb-4">
                  <h3 className="text-xl font-bold text-white mb-1">{exp.role}</h3>
                  <h4 className="text-lg font-medium text-purple-300 mb-3">{exp.organization}</h4>
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <Calendar size={14} />
                    <span>{exp.duration}</span>
                  </div>
                </div>
                
                <ul className="space-y-2">
                  {exp.description.map((item, i) => (
                    <li key={i} className="text-gray-300 text-sm flex items-start gap-3">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
