import React from 'react';
import Sidebar from './Sidebar';
import PlayerBar from './PlayerBar';
import MobileNav from './MobileNav';
import { ChevronLeft, ChevronRight, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Project } from './Projects';

interface DashboardLayoutProps {
  children: React.ReactNode;
  currentProject?: Project;
  isPlaying?: boolean;
  onTogglePlay?: () => void;
  onMaximize?: () => void;
  onNext?: () => void;
  onPrev?: () => void;
  onBack?: () => void;
  showBack?: boolean;
}

const DashboardLayout = ({ 
  children, 
  currentProject, 
  isPlaying,
  onTogglePlay,
  onMaximize, 
  onNext, 
  onPrev, 
  onBack,
  showBack = false 
}: DashboardLayoutProps) => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = React.useState(false);

  return (
    <div className="h-screen bg-black flex flex-col overflow-hidden font-sans">
      <div className="flex-1 flex overflow-hidden p-2 gap-2">
        {/* Sidebar */}
        <Sidebar
          isCollapsed={isSidebarCollapsed}
          onToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        />

        {/* Main Content Area */}
        <motion.main
          layout
          className="flex-1 flex flex-col min-w-0 bg-spotify-black rounded-lg overflow-hidden relative"
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          {/* Header Controls (Overlay) */}
          <header className="absolute top-0 left-0 right-0 z-50 p-4 flex items-center justify-between pointer-events-none">
            <div className="flex items-center gap-2 pointer-events-auto">
              {showBack ? (
                <button 
                  onClick={onBack}
                  className="w-10 h-10 bg-black/60 rounded-full flex items-center justify-center text-white hover:bg-black/80 transition-colors shadow-lg"
                >
                  <ArrowLeft size={24} />
                </button>
              ) : (
                <>
                  <button 
                    onClick={onPrev}
                    className="w-8 h-8 bg-black/40 rounded-full flex items-center justify-center text-white hover:bg-black/60 transition-colors active:scale-90"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button 
                    onClick={onNext}
                    className="w-8 h-8 bg-black/40 rounded-full flex items-center justify-center text-white hover:bg-black/60 transition-colors active:scale-90"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}
            </div>
            
            <a href="#contact" className="pointer-events-auto">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-2 bg-spotify-green text-black font-black rounded-full hover:scale-105 transition-transform shadow-lg"
              >
                Let's Connect
              </motion.button>
            </a>
          </header>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto scroll-smooth">
            {/* Background Gradient Effect */}
            <div className="absolute top-0 left-0 right-0 h-[300px] bg-gradient-to-b from-spotify-elevated/40 to-transparent pointer-events-none"></div>

            <motion.div
              className="relative z-10"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              {children}
            </motion.div>
          </div>
        </motion.main>
      </div>

      {/* Mobile Navigation (Bottom Tabs) */}
      <MobileNav />

      {/* Bottom Player Bar */}
      <PlayerBar 
        currentProject={currentProject} 
        isPlaying={isPlaying}
        onTogglePlay={onTogglePlay}
        onMaximize={onMaximize} 
      />
    </div>
  );
};

export default DashboardLayout;
