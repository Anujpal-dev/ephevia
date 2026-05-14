"use client";

import { motion } from "framer-motion";

export default function Loader() {
  return (
    <div className="fixed inset-0 z-[9999] bg-black flex items-center justify-center overflow-hidden">

      {/* Glow */}
      <div className="absolute w-[400px] h-[400px] bg-orange-500/20 blur-3xl rounded-full" />

      <div className="relative flex flex-col items-center">

        {/* Logo */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-6xl md:text-8xl font-black bg-gradient-to-b from-orange-400 to-orange-700 bg-clip-text text-transparent"
        >
          Ephevia
        </motion.h1>

        {/* Loading Line */}
        <div className="mt-10 w-[220px] h-[3px] bg-zinc-900 rounded-full overflow-hidden">

          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{
              repeat: Infinity,
              duration: 1.2,
              ease: "linear",
            }}
            className="w-[120px] h-full bg-orange-500 rounded-full"
          />

        </div>

        {/* Text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-6 text-zinc-500 tracking-[6px] uppercase text-sm"
        >
          Loading Secure Room
        </motion.p>

      </div>
    </div>
  );
}