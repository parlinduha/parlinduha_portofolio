import { Shuffle, SkipBack, Play, Pause, SkipForward, Repeat, Mic2, ListMusic, MonitorSpeaker, Volume2, Maximize2, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Project } from './Projects';

interface PlayerBarProps {
  currentProject?: Project;
  isPlaying?: boolean;
  onTogglePlay?: () => void;
  onMaximize?: () => void;
}

const PlayerBar = ({ currentProject, isPlaying, onTogglePlay, onMaximize }: PlayerBarProps) => {
  return (
    <footer className="h-20 bg-black border-t border-white/5 px-4 flex items-center justify-between select-none relative z-50">
      {/* Current Project Info */}
      <div className="flex items-center gap-3 md:gap-4 w-full md:w-[30%]">
        <AnimatePresence mode="wait">
          <motion.div 
            key={currentProject?.title}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            onClick={onMaximize}
            className="w-12 h-12 md:w-14 md:h-14 bg-spotify-light rounded overflow-hidden shadow-lg group relative shrink-0 cursor-pointer"
          >
            <img 
              src={currentProject?.image || '/project-1.png'} 
              alt="Current Project" 
              className="w-full h-full object-cover transition-transform group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <Maximize2 size={16} className="text-white" />
            </div>
          </motion.div>
        </AnimatePresence>
        
        <div className="flex flex-col min-w-0">
          <AnimatePresence mode="wait">
            <motion.h4 
              key={currentProject?.title}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={onMaximize}
              className="text-xs md:text-sm font-bold text-white hover:underline cursor-pointer truncate"
            >
              {currentProject?.title || 'Programmer Mode'}
            </motion.h4>
          </AnimatePresence>
          <p className="text-[10px] md:text-[11px] text-spotify-lighter hover:text-white hover:underline cursor-pointer truncate">
            {currentProject?.category || 'Focus • Code'}
          </p>
        </div>
        <button className="text-spotify-green hover:scale-105 transition-transform ml-auto md:ml-2">
          <Heart size={18} fill="#1DB954" />
        </button>
      </div>

      {/* Playback Controls */}
      <div className="hidden sm:flex flex-col items-center gap-2 max-w-[40%] w-full">
        <div className="flex items-center gap-6">
          <button className="hidden md:block text-spotify-lighter hover:text-white transition-colors">
            <Shuffle size={16} />
          </button>
          <button className="text-spotify-lighter hover:text-white transition-colors">
            <SkipBack size={20} fill="currentColor" />
          </button>
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onTogglePlay}
            className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-black shadow-lg"
          >
            {isPlaying ? (
              <Pause size={18} fill="currentColor" />
            ) : (
              <Play size={18} fill="currentColor" className="ml-0.5" />
            )}
          </motion.button>
          <button className="text-spotify-lighter hover:text-white transition-colors">
            <SkipForward size={20} fill="currentColor" />
          </button>
          <button className="hidden md:block text-spotify-lighter hover:text-white transition-colors">
            <Repeat size={16} />
          </button>
        </div>
        
        {/* Progress Bar */}
        <div className="flex items-center gap-2 w-full max-w-md group">
          <span className="text-[11px] text-spotify-lighter">1:24</span>
          <div className="flex-1 h-1 bg-white/20 rounded-full relative cursor-pointer group-hover:bg-white/30">
            <div className={`absolute top-0 left-0 h-full w-[40%] bg-white rounded-full ${isPlaying ? 'bg-spotify-green animate-pulse' : ''}`}></div>
          </div>
          <span className="text-[11px] text-spotify-lighter">3:45</span>
        </div>
      </div>

      {/* Volume & UI Controls */}
      <div className="hidden md:flex items-center justify-end gap-3 w-[30%] text-spotify-lighter">
        <button className="hover:text-white transition-colors">
          <Mic2 size={16} />
        </button>
        <button className="hover:text-white transition-colors">
          <ListMusic size={16} />
        </button>
        <button className="hover:text-white transition-colors">
          <MonitorSpeaker size={16} />
        </button>
        <div className="flex items-center gap-2 group w-24">
          <Volume2 size={16} className="group-hover:text-white" />
          <div className="flex-1 h-1 bg-white/20 rounded-full relative cursor-pointer group-hover:bg-white/30">
            <div className="absolute top-0 left-0 h-full w-[70%] bg-white rounded-full group-hover:bg-spotify-green"></div>
          </div>
        </div>
        <button 
          onClick={onMaximize}
          className="hover:text-white transition-colors"
        >
          <Maximize2 size={16} />
        </button>
      </div>
    </footer>
  );
};

export default PlayerBar;
