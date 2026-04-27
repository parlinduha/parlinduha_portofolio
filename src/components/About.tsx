import { motion } from 'framer-motion';
import { MapPin, Briefcase, GraduationCap, Globe } from 'lucide-react';

const About = () => {
  const stats = [
    { label: 'Years Experience', value: '5+' },
    { label: 'Projects Completed', value: '20+' },
    { label: 'Happy Clients', value: '15+' },
    { label: 'Technologies', value: '15+' },
  ];

  return (
    <section id="about" className="py-12 px-8">
      <div className="flex flex-col lg:flex-row gap-12 items-center">
        {/* Profile Image Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative group"
        >
          <div className="w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden shadow-2xl relative z-10">
            <img
              src="/profile.png"
              alt="Perlindungan Duha"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </div>
          {/* Animated Background Element */}
          <div className="absolute -inset-4 bg-spotify-green/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-spotify-green rounded-2xl -z-0 rotate-12 group-hover:rotate-6 transition-transform duration-500"></div>
        </motion.div>

        {/* Content Column */}
        <div className="flex-1 space-y-8">
          <div>
            <h2 className="text-4xl font-black text-white mb-4">About Me</h2>
            <p className="text-lg text-spotify-lighter font-medium leading-relaxed">
              I am a <span className="text-white">Fullstack Software Engineer</span> with experience in developing mobile applications, modern web platforms, and backend APIs.
              Skilled in building solutions that are scalable, secure, and high-performance.
              I have contributed to projects across various industries including <span className="text-white">Startups</span>, <span className="text-white">Tech Companies</span>, and enterprise software development.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-spotify-lighter">
                <div className="w-10 h-10 rounded-lg bg-spotify-light flex items-center justify-center text-spotify-green">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider opacity-60">Location</p>
                  <p className="text-white font-bold">Java, DKI Jakarta, Indonesia</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-spotify-lighter">
                <div className="w-10 h-10 rounded-lg bg-spotify-light flex items-center justify-center text-spotify-green">
                  <Briefcase size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider opacity-60">Current Role</p>
                  <p className="text-white font-bold">Software Engineer @ PT SOLUSI INTEK</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-spotify-lighter">
                <div className="w-10 h-10 rounded-lg bg-spotify-light flex items-center justify-center text-spotify-green">
                  <GraduationCap size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider opacity-60">Education</p>
                  <p className="text-white font-bold">Magister Ilmu Komputer (In Progress)</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-spotify-lighter">
                <div className="w-10 h-10 rounded-lg bg-spotify-light flex items-center justify-center text-spotify-green">
                  <Globe size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider opacity-60">Languages</p>
                  <p className="text-white font-bold">Indonesian, English</p>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-spotify-card p-4 rounded-xl border border-white/5 text-center group hover:bg-spotify-light transition-colors"
              >
                <p className="text-2xl font-black text-white group-hover:text-spotify-green transition-colors">{stat.value}</p>
                <p className="text-[10px] font-bold text-spotify-lighter uppercase tracking-widest">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
