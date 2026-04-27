import { motion } from 'framer-motion';
import { Code2, Database, Layout, Smartphone, Settings, Globe } from 'lucide-react';

const Skills = () => {
  const skillGroups = [
    {
      title: 'Mobile Development',
      icon: <Smartphone className="text-blue-400" />,
      skills: ['Ionic Framework', 'Android Native (Java/Kotlin)', 'Angular', 'React Native', 'Android Jetpack']
    },
    {
      title: 'Frontend Web',
      icon: <Layout className="text-spotify-green" />,
      skills: ['React.js', 'Next.js', 'Angular', 'TypeScript', 'Tailwind CSS', 'Redux']
    },
    {
      title: 'Backend & API',
      icon: <Code2 className="text-purple-400" />,
      skills: ['Node.js', 'Laravel', 'AdonisJS', 'FastAPI', 'WebSocket', 'REST API']
    },
    {
      title: 'DevOps & Tools',
      icon: <Settings className="text-orange-400" />,
      skills: ['Docker', 'Nginx', 'RabbitMQ', 'Linux (Ubuntu)', 'Git / GitHub', 'CI/CD']
    },
    {
      title: 'Databases',
      icon: <Database className="text-emerald-400" />,
      skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis']
    },
    {
      title: 'Others',
      icon: <Globe className="text-cyan-400" />,
      skills: ['Cybersecurity', 'Market Intelligence', 'Data Analysis', 'Enterprise Software']
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 20 }
    }
  };

  return (
    <section id="skills" className="py-12 px-8">
      <div className="mb-12">
        <h2 className="text-3xl font-black text-white mb-2">Technical Skills</h2>
        <p className="text-spotify-lighter font-medium">Core technologies I use to build scalable solutions</p>
      </div>

      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {skillGroups.map((group, idx) => (
          <motion.div
            key={idx}
            variants={itemVariants}
            className="bg-spotify-card p-6 rounded-2xl border border-white/5 hover:bg-spotify-light transition-all duration-300 group"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-spotify-light flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                {group.icon}
              </div>
              <h3 className="text-lg font-black text-white group-hover:text-spotify-green transition-colors">{group.title}</h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill, sIdx) => (
                <span 
                  key={sIdx}
                  className="px-3 py-1.5 bg-black/40 text-spotify-lighter text-[11px] font-black uppercase tracking-wider rounded-lg border border-white/5 hover:border-spotify-green hover:text-white transition-all cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Skills;
