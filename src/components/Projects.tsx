import { motion } from "motion/react";
import { ExternalLink, Github } from "lucide-react";

const PROJECTS = [
  {
    title: "Portfolio Website",
    description: "A modern, animated, glassmorphic developer portfolio built to showcase my skills, projects, and achievements. Features smooth scroll animations and responsive design.",
    tech: ["React", "Tailwind CSS", "Framer Motion"],
    github: "#",
    live: "#",
    color: "from-purple-500/20 to-indigo-500/20"
  },
  {
    title: "E-Commerce Web App",
    description: "Full-stack e-commerce platform with user authentication, product management, shopping cart functionality, and secure payment integration.",
    tech: ["MongoDB", "Express", "React", "Node.js"],
    github: "#",
    live: "#",
    color: "from-blue-500/20 to-cyan-500/20"
  },
  {
    title: "Task Management App",
    description: "Collaborative task management tool allowing teams to create, assign, and track tasks with real-time updates and drag-and-drop kanban boards.",
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    github: "#",
    live: "#",
    color: "from-fuchsia-500/20 to-pink-500/20"
  },
  {
    title: "Chat Application",
    description: "Real-time chat application supporting private messaging, group rooms, typing indicators, and read receipts using WebSockets.",
    tech: ["React", "Socket.io", "Node.js", "Redis"],
    github: "#",
    live: "#",
    color: "from-emerald-500/20 to-teal-500/20"
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-24 relative z-10">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">Featured <span className="text-gradient">Projects</span></h2>
          <div className="h-1 w-20 bg-gradient-to-r from-purple-500 to-indigo-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass-card group overflow-hidden flex flex-col h-full"
            >
              {/* Project Image Placeholder */}
              <div className={`h-48 w-full bg-gradient-to-br ${project.color} relative overflow-hidden flex items-center justify-center`}>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                <h3 className="text-3xl font-bold text-white/40 group-hover:scale-110 transition-transform duration-500 drop-shadow-lg">
                  {project.title}
                </h3>
              </div>

              <div className="p-6 md:p-8 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold text-white mb-3">{project.title}</h3>
                <p className="text-gray-400 mb-6 flex-grow leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((t) => (
                    <span key={t} className="px-3 py-1 text-xs font-medium text-purple-200 bg-purple-500/10 border border-purple-500/20 rounded-full">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 mt-auto">
                  <a 
                    href={project.live}
                    className="glass-button flex-1 py-2.5 rounded-lg flex items-center justify-center gap-2 text-sm font-medium text-white group/btn"
                  >
                    <span>Live Demo</span>
                    <ExternalLink size={16} className="group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5 transition-transform" />
                  </a>
                  <a 
                    href={project.github}
                    className="w-11 h-11 glass-card border-white/20 flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/10 transition-colors rounded-lg shrink-0"
                    aria-label="View source on GitHub"
                  >
                    <Github size={20} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
