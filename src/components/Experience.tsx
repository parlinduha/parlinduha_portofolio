import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      company: 'PT SOLUSI INTEK INDONESIA',
      role: 'Software Engineer',
      period: 'Jan 2023 - Present',
      location: 'Jakarta Raya, Indonesia (On-site)',
      type: 'Full-time / Contract',
      description: 'Lead end-to-end development, optimization, and maintenance of mobile and web applications.',
      highlights: [
        'Developed cross-platform mobile apps using Ionic Framework (Angular, TypeScript)',
        'Built native Android applications using Java and Kotlin',
        'Implemented modern web apps with React.js, Next.js, and Angular (SSR)',
        'Developed scalable backend APIs using Node.js, Laravel, and AdonisJS',
        'Implemented real-time communication with WebSocket and RabbitMQ',
        'Managed server infrastructure (Linux/Ubuntu) with Nginx',
        'Optimized deployment pipelines using Docker containerization'
      ]
    },
    {
      company: 'Gojek',
      role: 'Market Intelligence',
      period: 'Jun 2021 - Feb 2023',
      location: 'Jakarta Raya, Indonesia',
      type: 'Full-time',
      description: 'Analyzed and validated backend data to support business decisions in the Market Intelligence team.',
      highlights: [
        'Verified data integrity for internal reporting and analysis',
        'Improved data processing efficiency using Google Sheets automation',
        'Prepared analytical reports to support business strategies',
        'Collaborated with cross-functional teams for data-driven decisions'
      ]
    },
    {
      company: 'PT INTI JAYA SEMUR',
      role: 'Web Engineer',
      period: '2019 - 2020',
      location: 'Jakarta Raya, Indonesia',
      type: 'Part-time',
      description: 'Worked as a part-time engineer while completing undergraduate degree.',
      highlights: [
        'Developed responsive web applications using React.js & Tailwind CSS',
        'Collaborated with backend team using Laravel for integration',
        'Assisted in delivering projects on time while balancing academic commitments'
      ]
    }
  ];

  return (
    <section id="experience" className="py-12 px-8">
      <div className="mb-12">
        <h2 className="text-3xl font-black text-white mb-2">Work Experience</h2>
        <p className="text-spotify-lighter font-medium">My professional journey in the tech industry</p>
      </div>

      <div className="space-y-6">
        {experiences.map((exp, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="group relative bg-spotify-card hover:bg-spotify-light p-6 rounded-2xl transition-all duration-300 border border-white/5"
          >
            {/* Timeline Line Decoration */}
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-spotify-green/0 group-hover:bg-spotify-green transition-all duration-300 rounded-l-2xl"></div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-spotify-light flex items-center justify-center text-spotify-green shrink-0 group-hover:scale-110 transition-transform">
                  <Briefcase size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-black text-white group-hover:text-spotify-green transition-colors">{exp.role}</h3>
                  <p className="text-spotify-lighter font-bold flex items-center gap-2">
                    {exp.company} <span className="text-[10px] px-2 py-0.5 bg-white/10 rounded-full font-black uppercase">{exp.type}</span>
                  </p>
                </div>
              </div>
              <div className="flex flex-col md:items-end gap-1">
                <div className="flex items-center gap-2 text-sm text-white font-bold">
                  <Calendar size={14} className="text-spotify-green" />
                  {exp.period}
                </div>
                <div className="flex items-center gap-2 text-xs text-spotify-lighter font-medium">
                  <MapPin size={12} />
                  {exp.location}
                </div>
              </div>
            </div>

            <p className="text-spotify-lighter mb-6 font-medium leading-relaxed max-w-3xl">
              {exp.description}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {exp.highlights.map((highlight, hIdx) => (
                <div key={hIdx} className="flex items-start gap-3 group/item">
                  <CheckCircle2 size={16} className="text-spotify-green shrink-0 mt-1 opacity-60 group-hover/item:opacity-100 transition-opacity" />
                  <span className="text-sm text-spotify-lighter group-hover:text-white transition-colors">{highlight}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
