import { Home, User, Briefcase, Code, Mail, Library, Plus, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface SidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

const Sidebar = ({ isCollapsed, onToggle }: SidebarProps) => {
  const navLinks = [
    { name: 'Home', icon: Home, href: '#home' },
    { name: 'About', icon: User, href: '#about' },
    { name: 'Projects', icon: Library, href: '#projects' },
    { name: 'Skills', icon: Code, href: '#skills' },
    { name: 'Experience', icon: Briefcase, href: '#experience' },
    { name: 'Contact', icon: Mail, href: '#contact' },
  ];

  const playlists = [
    { name: 'Web Development', icon: Library },
    { name: 'UI/UX Inspiration', icon: Library },
    { name: 'Open Source', icon: Library },
    { name: 'Side Projects', icon: Library },
  ];

  return (
    <motion.aside 
      className="hidden lg:flex bg-black flex-col h-full gap-2 p-2 select-none"
      animate={{ width: isCollapsed ? 80 : 256 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      {/* Top Profile Card */}
      <div className="bg-spotify-black rounded-lg p-3 sm:p-4 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <AnimatePresence mode="wait">
            {!isCollapsed ? (
              <motion.div 
                key="full"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="flex items-center gap-3 overflow-hidden"
              >
                <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-transparent group-hover:border-spotify-green transition-all shrink-0">
                  <img src="/profile.png" alt="Profile" className="w-full h-full object-cover" />
                </div>
                <div className="truncate">
                  <h3 className="font-bold text-sm text-white truncate">Parlin Duha</h3>
                  <p className="text-[10px] text-spotify-lighter truncate">Developer</p>
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="collapsed"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="w-10 h-10 rounded-full overflow-hidden mx-auto"
              >
                <img src="/profile.png" alt="Profile" className="w-full h-full object-cover" />
              </motion.div>
            )}
          </AnimatePresence>
          <motion.button 
            onClick={onToggle}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className={`p-2 text-spotify-lighter hover:text-white hover:bg-spotify-light rounded-full transition-colors ${isCollapsed ? 'mx-auto mt-2' : ''}`}
          >
            {isCollapsed ? <PanelLeftOpen size={20} /> : <PanelLeftClose size={20} />}
          </motion.button>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-spotify-black rounded-lg p-2 flex flex-col gap-1">
        {navLinks.map((link) => (
          <motion.a
            key={link.name}
            href={link.href}
            whileHover={{ x: isCollapsed ? 0 : 5 }}
            whileTap={{ scale: 0.95 }}
            className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-4 px-4'} py-3 text-spotify-lighter hover:text-white transition-all duration-200 font-bold rounded-md hover:bg-spotify-light group relative`}
          >
            <link.icon size={24} className="shrink-0" />
            {!isCollapsed && <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm truncate">{link.name}</motion.span>}
            
            {isCollapsed && (
              <div className="absolute left-full ml-2 px-2 py-1 bg-spotify-elevated text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50 shadow-xl border border-white/10">
                {link.name}
              </div>
            )}
          </motion.a>
        ))}
      </nav>

      {/* Library Section */}
      <div className="bg-spotify-black rounded-lg flex-1 overflow-hidden flex flex-col">
        <div className={`p-4 flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'} text-spotify-lighter`}>
          <button className="flex items-center gap-2 hover:text-white transition-colors font-bold">
            <Library size={24} className="shrink-0" />
            {!isCollapsed && <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm">PLAYLISTS</motion.span>}
          </button>
          {!isCollapsed && <Plus size={20} className="hover:text-white cursor-pointer" />}
        </div>

        <div className="flex-1 overflow-y-auto px-2 pb-4">
          <div className="space-y-1">
            {playlists.map((playlist) => (
              <motion.div
                key={playlist.name}
                whileHover={{ x: isCollapsed ? 0 : 5 }}
                className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} p-2 rounded-md hover:bg-spotify-light cursor-pointer group transition-colors relative`}
              >
                <div className={`${isCollapsed ? 'w-10 h-10' : 'w-12 h-12'} bg-spotify-light rounded flex items-center justify-center text-spotify-lighter group-hover:bg-spotify-elevated transition-all shrink-0`}>
                  <playlist.icon size={isCollapsed ? 18 : 20} />
                </div>
                {!isCollapsed && (
                  <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm font-medium text-spotify-lighter group-hover:text-white truncate">
                    {playlist.name}
                  </motion.span>
                )}
                
                {isCollapsed && (
                  <div className="absolute left-full ml-4 px-2 py-1 bg-spotify-elevated text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50 shadow-xl border border-white/10">
                    {playlist.name}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Profile Small */}
      {!isCollapsed && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-spotify-black rounded-lg p-3 flex items-center justify-between group cursor-pointer hover:bg-spotify-light transition-colors"
        >
          <div className="flex items-center gap-3 overflow-hidden">
            <img src="/profile.png" alt="Profile" className="w-8 h-8 rounded-full object-cover shrink-0" />
            <div className="flex flex-col truncate">
              <span className="text-xs font-bold truncate">Parlin Duha</span>
              <span className="text-[10px] text-spotify-green flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-spotify-green rounded-full"></span>
                Available
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </motion.aside>
  );
};

export default Sidebar;
