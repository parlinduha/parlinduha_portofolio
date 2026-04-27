const Achievements = () => {
  const achievements = [
    {
      title: 'OSCP Certification',
      description: 'Offensive Security Certified Professional - Demonstrated practical penetration testing skills',
      icon: '🎖️',
      year: '2023',
    },
    {
      title: 'CEH Certification',
      description: 'Certified Ethical Hacker - Validated expertise in ethical hacking and network security',
      icon: '🏆',
      year: '2022',
    },
    {
      title: 'AWS Security Specialty',
      description: 'AWS Certified Security - Specialty - Advanced cloud security knowledge',
      icon: '☁️',
      year: '2022',
    },
    {
      title: 'Bug Bounty Hunter',
      description: 'Top 100 researcher on HackerOne - Discovered 50+ critical vulnerabilities',
      icon: '🔍',
      year: '2021',
    },
    {
      title: 'Open Source Contributor',
      description: 'Active contributor to security tools and frameworks on GitHub',
      icon: '💻',
      year: 'Ongoing',
    },
    {
      title: 'Conference Speaker',
      description: 'Speaker at DEF CON and Black Hat on security research',
      icon: '🎤',
      year: '2023',
    },
  ];

  return (
    <section id="achievements" className="py-20 bg-spotify-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            <span className="text-spotify-green">Achievements</span>
          </h2>
          <div className="w-24 h-1 bg-spotify-green mx-auto"></div>
          <p className="text-spotify-lighter mt-6 max-w-2xl mx-auto">
            Certifications, awards, and professional milestones
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className="bg-spotify-light p-6 rounded-xl hover:bg-spotify-lighter transition-all duration-300 group"
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {achievement.icon}
              </div>
              
              <div className="mb-3">
                <span className="px-3 py-1 bg-spotify-green/10 text-spotify-green rounded-full text-xs font-medium">
                  {achievement.year}
                </span>
              </div>
              
              <h3 className="text-xl font-bold text-white mb-3">{achievement.title}</h3>
              <p className="text-spotify-lighter text-sm">{achievement.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
