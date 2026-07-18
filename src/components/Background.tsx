import { motion } from "motion/react";

export function Background() {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden bg-[#050014]">
      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050014]/50 to-[#050014] z-10" />

      {/* Animated glowing blobs */}
      <motion.div
        animate={{
          x: ["0%", "20%", "-20%", "0%"],
          y: ["0%", "-20%", "20%", "0%"],
          scale: [1, 1.2, 0.8, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-purple-600/30 rounded-full blur-[120px]"
      />
      <motion.div
        animate={{
          x: ["0%", "-30%", "10%", "0%"],
          y: ["0%", "20%", "-10%", "0%"],
          scale: [1, 0.8, 1.1, 1],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-[20%] right-[10%] w-[600px] h-[600px] bg-indigo-600/20 rounded-full blur-[150px]"
      />
      <motion.div
        animate={{
          x: ["0%", "10%", "-30%", "0%"],
          y: ["0%", "-30%", "10%", "0%"],
          scale: [1, 1.1, 0.9, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
        className="absolute top-[40%] left-[50%] w-[400px] h-[400px] bg-fuchsia-600/20 rounded-full blur-[100px]"
      />
      
      {/* Subtle mesh/grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] mix-blend-overlay z-0" 
        style={{ backgroundImage: 'radial-gradient(circle at center, white 1px, transparent 1px)', backgroundSize: '40px 40px' }}
      />
    </div>
  );
}
