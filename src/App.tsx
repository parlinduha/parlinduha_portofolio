import { useState, useRef, useEffect } from 'react'
import DashboardLayout from './components/DashboardLayout'
import Hero from './components/Hero'
import Skills from './components/Skills'
import Projects from './components/Projects'
import type { Project } from './components/Projects'
import Experience from './components/Experience'
import Education from './components/Education'
import Contact from './components/Contact'
import ProjectDetail from './components/ProjectDetail'
import { AnimatePresence } from 'framer-motion'

// Mock projects list
const ALL_PROJECTS: Project[] = [
  {
    title: 'SecureVault',
    description: 'An end-to-end encrypted password manager with zero-knowledge architecture',
    longDescription: 'SecureVault is a state-of-the-art password management solution designed with security as the top priority.',
    image: '/project-1.png',
    color: 'from-blue-600',
    category: 'Security',
    techStack: ['React', 'Node.js', 'Web Crypto API'],
    features: ['AES-256 Encryption', 'Biometric Unlock', 'Zero-Knowledge Sync']
  },
  {
    title: 'ThreatHunter',
    description: 'Real-time cyber threat detection and monitoring dashboard with AI analytics',
    longDescription: 'ThreatHunter is an advanced monitoring tool for SOC teams.',
    image: '/project-2.png',
    color: 'from-red-600',
    category: 'Cybersecurity',
    techStack: ['Python', 'TensorFlow', 'ELK Stack'],
    features: ['AI Anomaly Detection', 'Real-time Alerts', 'Interactive Map']
  },
  {
    title: 'CodeConnect',
    description: 'Developer social network for collaborative coding and peer reviews',
    longDescription: 'CodeConnect is a platform built for developers to find collaborators.',
    image: '/project-1.png',
    color: 'from-green-600',
    category: 'Social',
    techStack: ['Next.js', 'Socket.io', 'GraphQL'],
    features: ['Git Integration', 'Live Peer Review', 'Pair Programming']
  },
  {
    title: 'DataViz Pro',
    description: 'Powerful data visualization tool for complex enterprise metrics',
    longDescription: 'DataViz Pro transforms raw enterprise data into stunning visualizations.',
    image: '/project-2.png',
    color: 'from-purple-600',
    category: 'Analytics',
    techStack: ['D3.js', 'TypeScript', 'Redux'],
    features: ['Dynamic Charts', 'Report Builder', 'Data Connectors']
  }
];

const INSTRUMENTAL_URL = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';

function App() {
  const [currentView, setCurrentView] = useState<'home' | 'detail'>('home')
  const [selectedProjectIndex, setSelectedProjectIndex] = useState(0)
  const [playingProject, setPlayingProject] = useState<Project>(ALL_PROJECTS[0])
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    audioRef.current = new Audio(INSTRUMENTAL_URL);
    audioRef.current.loop = true;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    }
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(e => console.log('Audio play failed:', e));
    }
    setIsPlaying(!isPlaying);
  }

  const handleProjectSelect = (project: Project) => {
    const index = ALL_PROJECTS.findIndex(p => p.title === project.title)
    setSelectedProjectIndex(index >= 0 ? index : 0)
    setCurrentView('detail')
  }

  const handleBack = () => {
    setCurrentView('home')
  }

  const handlePlay = (project: Project) => {
    setPlayingProject(project)
    if (!isPlaying) {
      togglePlay();
    }
  }

  const handleMaximize = () => {
    setSelectedProjectIndex(ALL_PROJECTS.findIndex(p => p.title === playingProject.title))
    setCurrentView('detail')
  }

  const handleNext = () => {
    const nextIndex = (selectedProjectIndex + 1) % ALL_PROJECTS.length
    setSelectedProjectIndex(nextIndex)
    if (currentView !== 'detail') setCurrentView('detail')
  }

  const handlePrev = () => {
    const prevIndex = (selectedProjectIndex - 1 + ALL_PROJECTS.length) % ALL_PROJECTS.length
    setSelectedProjectIndex(prevIndex)
    if (currentView !== 'detail') setCurrentView('detail')
  }

  return (
    <DashboardLayout 
      currentProject={playingProject} 
      isPlaying={isPlaying}
      onTogglePlay={togglePlay}
      onMaximize={handleMaximize}
      onNext={handleNext}
      onPrev={handlePrev}
      onBack={handleBack}
      showBack={currentView === 'detail'}
    >
      <AnimatePresence mode="wait">
        {currentView === 'home' ? (
          <div key="home" className="space-y-0">
            <Hero />
            <div className="space-y-12 pb-20">
              <Projects onPlay={handlePlay} onSelect={handleProjectSelect} />
              <Skills />
              <Experience />
              <Education />
              <Contact />
            </div>
          </div>
        ) : (
          <ProjectDetail 
            key={ALL_PROJECTS[selectedProjectIndex].title}
            project={ALL_PROJECTS[selectedProjectIndex]} 
            onPlay={handlePlay}
          />
        )}
      </AnimatePresence>
    </DashboardLayout>
  )
}

export default App
