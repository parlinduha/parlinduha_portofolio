import { useState } from 'react';
import { Play, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export interface Project {
  title: string;
  description: string;
  longDescription?: string;
  image: string;
  color: string;
  category: string;
  features?: string[];
  techStack?: string[];
  githubUrl?: string;
  demoUrl?: string;
}

interface ProjectsProps {
  onPlay?: (project: Project) => void;
  onSelect?: (project: Project) => void;
}

const Projects = ({ onPlay, onSelect }: ProjectsProps) => {
  const [showAll, setShowAll] = useState(false);

  const projects: Project[] = [
    {
      title: 'SecureVault',
      description: 'An end-to-end encrypted password manager with zero-knowledge architecture',
      longDescription: 'SecureVault is a state-of-the-art password management solution designed with security as the top priority. It utilizes AES-256 encryption and a zero-knowledge architecture, ensuring that even the service providers cannot access your data. The application features biometric authentication, secure sharing, and a password strength auditor.',
      image: '/project-1.png',
      color: 'from-blue-600',
      category: 'Security',
      features: ['AES-256 Encryption', 'Biometric Unlock', 'Zero-Knowledge Sync', 'Security Audit Logs'],
      techStack: ['React', 'Node.js', 'Web Crypto API', 'PostgreSQL'],
      githubUrl: '#',
      demoUrl: '#'
    },
    {
      title: 'ThreatHunter',
      description: 'Real-time cyber threat detection and monitoring dashboard with AI analytics',
      longDescription: 'ThreatHunter is an advanced monitoring tool for SOC teams. it aggregates logs from multiple sources and uses machine learning to identify anomalous behavior and potential security breaches in real-time. The dashboard provides actionable insights and automated incident response capabilities.',
      image: '/project-2.png',
      color: 'from-red-600',
      category: 'Cybersecurity',
      features: ['AI Anomaly Detection', 'Real-time Alerts', 'Interactive Map', 'Automated Response'],
      techStack: ['Python', 'TensorFlow', 'ELK Stack', 'React'],
      githubUrl: '#',
      demoUrl: '#'
    },
    {
      title: 'CodeConnect',
      description: 'Developer social network for collaborative coding and peer reviews',
      longDescription: 'CodeConnect is a platform built for developers to find collaborators and get their code reviewed by peers. It integrates directly with GitHub and GitLab, allowing for seamless code importing and review workflows. It also features a real-time pair programming environment.',
      image: '/project-1.png',
      color: 'from-green-600',
      category: 'Social',
      features: ['Git Integration', 'Live Peer Review', 'Pair Programming', 'Tech Communities'],
      techStack: ['Next.js', 'Socket.io', 'GraphQL', 'Prisma'],
      githubUrl: '#',
      demoUrl: '#'
    },
    {
      title: 'DataViz Pro',
      description: 'Powerful data visualization tool for complex enterprise metrics',
      longDescription: 'DataViz Pro transforms raw enterprise data into stunning, interactive visualizations. Designed for high-performance, it can handle millions of data points smoothly. It includes a drag-and-drop report builder and automated data scheduled reports.',
      image: '/project-2.png',
      color: 'from-purple-600',
      category: 'Analytics',
      features: ['Dynamic Charts', 'Report Builder', 'Data Connectors', 'PDF Export'],
      techStack: ['D3.js', 'TypeScript', 'Redux', 'AWS Lambda'],
      githubUrl: '#',
      demoUrl: '#'
    },
    {
      title: 'CloudGuard',
      description: 'Automated cloud infrastructure security auditing and compliance tool',
      longDescription: 'CloudGuard continuously monitors your AWS, Azure, and GCP environments for security misconfigurations. It automatically maps your infrastructure and provides a security score based on industry standards like CIS Benchmarks.',
      image: '/project-1.png',
      color: 'from-orange-600',
      category: 'Cloud',
      features: ['Multi-cloud Support', 'Compliance Mapping', 'Auto-remediation', 'Visual Topology'],
      techStack: ['Go', 'Terraform', 'React', 'GCP / AWS APIs'],
      githubUrl: '#',
      demoUrl: '#'
    },
    {
      title: 'Sentinel AI',
      description: 'Intelligent log analysis and anomaly detection system for enterprise networks',
      longDescription: 'Sentinel AI is a high-throughput log processing engine that uses deep learning to identify subtle attack patterns that traditional signature-based systems miss. It scales horizontally to handle petabytes of data.',
      image: '/project-2.png',
      color: 'from-indigo-600',
      category: 'AI / ML',
      features: ['Deep Learning Models', 'Horizontal Scaling', 'Event Correlation', 'Rest API'],
      techStack: ['Kafka', 'Spark', 'Python', 'React'],
      githubUrl: '#',
      demoUrl: '#'
    },
    {
      title: 'Ethical Chat',
      description: 'Decentralized and encrypted messaging platform for secure communication',
      longDescription: 'Ethical Chat provides a truly private messaging experience. Built on a decentralized network, it ensures there is no central point of failure or surveillance. All messages are end-to-end encrypted and self-destructing by default.',
      image: '/project-1.png',
      color: 'from-emerald-600',
      category: 'Privacy',
      features: ['P2P Network', 'E2E Encryption', 'Self-destructing Messages', 'No Metadata Tracking'],
      techStack: ['Rust', 'Libp2p', 'React Native', 'WebAssembly'],
      githubUrl: '#',
      demoUrl: '#'
    },
    {
      title: 'AuditFlow',
      description: 'Workflow management system for cybersecurity auditing teams',
      longDescription: 'AuditFlow streamlines the process of conducting security audits. It manages everything from scoping and data collection to report generation and client communication. It ensures that audits are consistent and meet all regulatory requirements.',
      image: '/project-2.png',
      color: 'from-gray-600',
      category: 'Tooling',
      features: ['Audit Templates', 'Collaborative Scoping', 'Auto-report Gen', 'Client Portal'],
      techStack: ['FastAPI', 'React', 'MongoDB', 'Redis'],
      githubUrl: '#',
      demoUrl: '#'
    }
  ];

  const displayedProjects = showAll ? projects : projects.slice(0, 4);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100, damping: 20 }
    }
  };

  return (
    <section id="projects" className="py-12 px-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-black text-white mb-1">
            {showAll ? 'All Projects' : 'Featured Projects'}
          </h2>
          <p className="text-sm text-spotify-lighter font-medium">
            {showAll ? 'The complete list of my professional work' : 'Hand-picked selection of my best work'}
          </p>
        </div>
        <button 
          onClick={() => setShowAll(!showAll)}
          className="text-sm font-bold text-spotify-lighter hover:text-white hover:underline transition-colors"
        >
          {showAll ? 'Show less' : 'Show all'}
        </button>
      </div>

      <motion.div 
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        <AnimatePresence mode="popLayout">
          {displayedProjects.map((project) => (
            <motion.div
              layout
              key={project.title}
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, scale: 0.8 }}
              whileHover={{ y: -5 }}
              onClick={() => onSelect?.(project)}
              className="bg-spotify-card hover:bg-spotify-light p-4 rounded-xl transition-colors group cursor-pointer card-shadow relative"
            >
              {/* Project Image Container */}
              <div className="relative aspect-square mb-4 rounded-lg overflow-hidden shadow-xl">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${project.color}/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity`}></div>
                
                {/* Play Button Overlay */}
                <motion.div 
                  className="absolute bottom-2 right-2 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300"
                >
                  <div 
                    onClick={(e) => {
                      e.stopPropagation();
                      onPlay?.(project);
                    }}
                    className="w-12 h-12 bg-spotify-green rounded-full flex items-center justify-center text-black shadow-2xl hover:scale-105 active:scale-95 transition-transform"
                  >
                    <Play size={24} fill="currentColor" />
                  </div>
                </motion.div>
              </div>

              {/* Project Info */}
              <div>
                <span className="text-[10px] font-bold text-spotify-green uppercase tracking-wider mb-1 block">
                  {project.category}
                </span>
                <h3 className="text-base font-black text-white mb-2 truncate group-hover:text-spotify-green transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs text-spotify-lighter font-medium line-clamp-2 leading-relaxed mb-4">
                  {project.description}
                </p>
                
                <div className="flex items-center gap-4 text-spotify-lighter">
                  <button className="hover:text-white transition-colors">
                    <ExternalLink size={16} />
                  </button>
                  <button className="hover:text-white transition-colors">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.828 1.48 8.279-7.416-3.967-7.417 3.967 1.481-8.279-6.064-5.828 8.332-1.151z"/>
                    </svg>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default Projects;
