import { motion } from 'framer-motion';
import { Play, Globe, Shield, Cpu, Layout, CheckCircle2, CodeXml } from 'lucide-react';
import type { Project } from './Projects';

interface ProjectDetailProps {
  project: Project;
  onPlay: (project: Project) => void;
}

const ProjectDetail = ({ project, onPlay }: ProjectDetailProps) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex-1 flex flex-col min-w-0 bg-spotify-black overflow-hidden relative"
    >
      <div className="flex-1 overflow-y-auto scroll-smooth">
        {/* Hero Section (Album Header Style) */}
        <div className={`relative pt-24 pb-8 px-8 bg-gradient-to-b ${project.color}/60 to-spotify-black/20`}>
          <div className="flex flex-col md:flex-row gap-8 items-end max-w-6xl mx-auto">
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="w-52 h-52 md:w-64 md:h-64 shadow-[0_8px_40px_rgba(0,0,0,0.5)] rounded-lg overflow-hidden shrink-0"
            >
              <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
            </motion.div>
            
            <div className="flex flex-col gap-4">
              <span className="text-[10px] md:text-xs font-black text-white uppercase tracking-[0.2em]">Project</span>
              <h1 className="text-4xl md:text-7xl font-black text-white leading-tight">
                {project.title}
              </h1>
              <div className="flex items-center gap-2 text-sm text-white font-bold">
                <span className="text-spotify-green">{project.category}</span>
                <span className="opacity-60">•</span>
                <span className="opacity-60">2024</span>
                <span className="opacity-60">•</span>
                <span className="opacity-60">{project.techStack?.length} Technologies</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Bar */}
        <div className="bg-gradient-to-b from-black/20 to-transparent px-8 py-6">
          <div className="max-w-6xl mx-auto flex items-center gap-8">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onPlay(project)}
              className="w-14 h-14 bg-spotify-green rounded-full flex items-center justify-center text-black shadow-xl hover:scale-110 transition-transform"
            >
              <Play size={28} fill="currentColor" />
            </motion.button>
            
            <div className="flex items-center gap-6 text-spotify-lighter">
              <button className="hover:text-white transition-colors">
                <CodeXml size={28} />
              </button>
              <button className="hover:text-white transition-colors">
                <Globe size={28} />
              </button>
            </div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="px-8 pb-20">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              <section>
                <h3 className="text-2xl font-black text-white mb-6">About the Project</h3>
                <p className="text-spotify-lighter text-lg leading-relaxed font-medium">
                  {project.longDescription}
                </p>
              </section>

              <section>
                <h3 className="text-2xl font-black text-white mb-6">Key Features</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {project.features?.map((feature, idx) => (
                    <div key={idx} className="bg-spotify-light/30 p-4 rounded-xl border border-white/5 flex items-start gap-3">
                      <CheckCircle2 className="text-spotify-green shrink-0 mt-1" size={18} />
                      <span className="text-sm font-bold text-white">{feature}</span>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Sidebar / Metadata */}
            <div className="space-y-8">
              <div className="bg-spotify-card p-6 rounded-2xl border border-white/5">
                <h4 className="text-xs font-black text-spotify-lighter uppercase tracking-widest mb-6">Technologies Used</h4>
                <div className="flex flex-wrap gap-2">
                  {project.techStack?.map((tech, idx) => (
                    <span key={idx} className="px-3 py-1.5 bg-spotify-light rounded-full text-xs font-bold text-white">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-spotify-card p-6 rounded-2xl border border-white/5 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-spotify-light rounded-lg flex items-center justify-center text-spotify-green">
                    <Shield size={20} />
                  </div>
                  <div>
                    <h5 className="text-[10px] font-black text-spotify-lighter uppercase">Security Level</h5>
                    <p className="text-sm font-bold text-white">Enterprise Grade</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-spotify-light rounded-lg flex items-center justify-center text-blue-400">
                    <Cpu size={20} />
                  </div>
                  <div>
                    <h5 className="text-[10px] font-black text-spotify-lighter uppercase">Complexity</h5>
                    <p className="text-sm font-bold text-white">Advanced Architecture</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-spotify-light rounded-lg flex items-center justify-center text-purple-400">
                    <Layout size={20} />
                  </div>
                  <div>
                    <h5 className="text-[10px] font-black text-spotify-lighter uppercase">UI Design</h5>
                    <p className="text-sm font-bold text-white">Premium / Interactive</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectDetail;
