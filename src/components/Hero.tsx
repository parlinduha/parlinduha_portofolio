import { motion } from 'framer-motion';
import { Play, Share2, MoreHorizontal } from 'lucide-react';

const Hero = () => {
  return (
    <div className="relative pt-24 pb-12 px-8 overflow-hidden">
      {/* Background Hero Gradient */}
      <div className="absolute top-0 left-0 right-0 h-[500px] bg-gradient-to-b from-blue-900/20 via-spotify-black to-spotify-black -z-10"></div>

      <div className="flex flex-col md:flex-row gap-8 items-end max-w-6xl mx-auto">
        {/* Profile Image with Spotify Album Look */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          className="w-52 h-52 md:w-64 md:h-64 shadow-[0_8px_40px_rgba(0,0,0,0.5)] rounded-lg overflow-hidden shrink-0 group relative"
        >
          <img
            src="/profile.png"
            alt="Perlindungan Duha"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"></div>
        </motion.div>

        {/* Hero Text */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
              <svg className="w-4 h-4 text-white fill-current" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z" />
              </svg>
            </span>
            <span className="text-[10px] md:text-xs font-black text-white uppercase tracking-[0.2em]">Verified Profile</span>
          </div>

          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-8xl font-black text-white leading-tight tracking-tight"
          >
            Perlindungan Duha
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap items-center gap-2 md:gap-4 text-sm md:text-base text-white font-bold"
          >
            <span className="text-spotify-green">Software Engineer</span>
            <span className="opacity-40">•</span>
            <span className="text-spotify-lighter">Together We Build the Future</span>
            <span className="opacity-40">•</span>
            <span className="text-spotify-lighter">5+ Years Experience</span>
          </motion.div>
        </div>
      </div>

      {/* Action Buttons Container */}
      <div className="max-w-6xl mx-auto mt-8 flex items-center gap-6">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-14 h-14 bg-spotify-green rounded-full flex items-center justify-center text-black shadow-xl hover:scale-110 transition-transform"
        >
          <Play size={28} fill="currentColor" className="ml-1" />
        </motion.button>
        <button className="p-2 text-spotify-lighter hover:text-white transition-colors">
          <Share2 size={24} />
        </button>
        <button className="p-2 text-spotify-lighter hover:text-white transition-colors">
          <MoreHorizontal size={28} />
        </button>
      </div>
    </div>
  );
};

export default Hero;
