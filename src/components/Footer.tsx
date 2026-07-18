import { Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#050014]/50 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-gray-400 text-sm">
          © {new Date().getFullYear()} Ansh Dholariya. All rights reserved.
        </p>
        
        <div className="flex items-center gap-6">
          <a href="https://github.com" className="text-gray-500 hover:text-purple-400 transition-colors">
            <Github size={18} />
          </a>
          <a href="https://linkedin.com" className="text-gray-500 hover:text-purple-400 transition-colors">
            <Linkedin size={18} />
          </a>
          <a href="mailto:anshdholariya15@gmail.com" className="text-gray-500 hover:text-purple-400 transition-colors">
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
