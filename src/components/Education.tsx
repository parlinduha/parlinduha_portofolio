import { motion } from 'framer-motion';
import { GraduationCap, Calendar, Award, Star } from 'lucide-react';

const Education = () => {
  const education = [
    {
      school: 'Universitas Amikom Purwokerto',
      degree: 'Magister Ilmu Komputer (M.Kom)',
      major: 'Computer Science',
      period: 'Apr 2024 - Present',
      description: 'Currently pursuing an advanced degree in Computer Science to deepen expertise in high-level computing and research.',
      highlights: ['Advanced Algorithm Analysis', 'Research Methodology']
    },
    {
      school: 'STMIK WIDYA',
      degree: 'Gelar Sarjana (S.Kom)',
      major: 'Computer Engineering',
      period: '2018 - 2022',
      description: 'Graduated with an emphasis on hardware and software integration.',
      highlights: [
        'GPA: 3.24',
        'HIMASKOM (Student Association)',
        'RESIM PMKY Member'
      ]
    }
  ];

  return (
    <section id="education" className="py-12 px-8">
      <div className="mb-12">
        <h2 className="text-3xl font-black text-white mb-2">Education</h2>
        <p className="text-spotify-lighter font-medium">Academic background and certifications</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {education.map((edu, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="group bg-spotify-card hover:bg-spotify-light p-8 rounded-2xl transition-all duration-500 border border-white/5 relative overflow-hidden"
          >
            {/* Background Icon Watermark */}
            <GraduationCap className="absolute -bottom-8 -right-8 w-48 h-48 text-white/5 group-hover:text-spotify-green/5 transition-colors rotate-12" />

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 rounded-2xl bg-spotify-light flex items-center justify-center text-spotify-green shadow-xl group-hover:scale-110 transition-transform">
                  <GraduationCap size={32} />
                </div>
                <div className="flex items-center gap-2 px-4 py-1.5 bg-black/40 rounded-full text-xs font-black text-spotify-green border border-spotify-green/20">
                  <Calendar size={14} />
                  {edu.period}
                </div>
              </div>

              <div className="mb-6">
                <h3 className="text-2xl font-black text-white group-hover:text-spotify-green transition-colors mb-1">
                  {edu.school}
                </h3>
                <p className="text-lg text-white/80 font-bold italic">{edu.degree}</p>
                <p className="text-sm text-spotify-lighter font-medium">{edu.major}</p>
              </div>

              <p className="text-spotify-lighter text-sm font-medium mb-6 leading-relaxed">
                {edu.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {edu.highlights.map((h, i) => (
                  <span key={i} className="flex items-center gap-1.5 px-3 py-1 bg-white/5 rounded-lg text-[10px] font-black text-white uppercase tracking-wider group-hover:bg-spotify-green group-hover:text-black transition-colors">
                    <Star size={10} fill="currentColor" />
                    {h}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Certifications Section */}
      <div className="mt-12">
        <h3 className="text-xl font-black text-white mb-6 flex items-center gap-3">
          <Award className="text-spotify-green" />
          Certifications
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-spotify-card rounded-xl border border-white/5 flex items-center gap-4">
            <div className="w-10 h-10 bg-spotify-light rounded-lg flex items-center justify-center text-spotify-green shrink-0">
              <Award size={20} />
            </div>
            <div>
              <p className="text-sm font-bold text-white">Android Jetpack / ASOP Mobile</p>
              <p className="text-[10px] text-spotify-lighter font-medium">Udemy • Issued Apr 2023</p>
            </div>
          </div>
          <div className="p-4 bg-spotify-card rounded-xl border border-white/5 flex items-center gap-4">
            <div className="w-10 h-10 bg-spotify-light rounded-lg flex items-center justify-center text-spotify-green shrink-0">
              <Award size={20} />
            </div>
            <div>
              <p className="text-sm font-bold text-white">Bootcamp Laravel Next.js: HRIS</p>
              <p className="text-[10px] text-spotify-lighter font-medium">BuildWith Angga • Issued Oct 2022</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
