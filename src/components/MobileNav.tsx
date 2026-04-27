import { Home, Library, Code, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

const MobileNav = () => {
  const navLinks = [
    { name: 'Home', icon: Home, href: '#home' },
    { name: 'Projects', icon: Library, href: '#projects' },
    { name: 'Skills', icon: Code, href: '#skills' },
    { name: 'Contact', icon: Mail, href: '#contact' },
  ];

  return (
    <nav className="lg:hidden fixed bottom-20 left-0 right-0 bg-gradient-to-t from-black to-transparent px-4 pb-2 pt-10 z-40 pointer-events-none">
      <div className="bg-spotify-black/80 backdrop-blur-lg rounded-full border border-white/5 p-1 flex items-center justify-around shadow-2xl pointer-events-auto">
        {navLinks.map((link) => (
          <motion.a
            key={link.name}
            href={link.href}
            whileTap={{ scale: 0.9 }}
            className="flex flex-col items-center gap-1 p-3 text-spotify-lighter hover:text-white transition-colors group"
          >
            <motion.div
              whileHover={{ rotate: [0, -10, 10, 0] }}
              transition={{ duration: 0.3 }}
            >
              <link.icon size={20} className="group-hover:scale-110 transition-transform" />
            </motion.div>
            <span className="text-[10px] font-bold uppercase tracking-wider">{link.name}</span>
          </motion.a>
        ))}
      </div>
    </nav>
  );
};

export default MobileNav;
