import { motion } from 'framer-motion';
import { Mail, MapPin, Clock, Globe, CodeXml } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-16 px-8">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="mb-12 text-center md:text-left">
          <h2 className="text-3xl font-black text-white mb-2">Get In Touch</h2>
          <p className="text-spotify-lighter font-medium">Have a project in mind or want to discuss security? Let's connect!</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-8">
            <div className="bg-spotify-card p-8 rounded-2xl border border-white/5">
              <h3 className="text-xl font-bold text-white mb-8">Contact Information</h3>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-spotify-light rounded-full flex items-center justify-center text-spotify-lighter group-hover:text-spotify-green group-hover:bg-spotify-green/10 transition-all">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-spotify-lighter uppercase tracking-widest mb-1">Email</h4>
                    <p className="text-white font-bold">contact@parlin.dev</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-spotify-light rounded-full flex items-center justify-center text-spotify-lighter group-hover:text-spotify-green group-hover:bg-spotify-green/10 transition-all">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-spotify-lighter uppercase tracking-widest mb-1">Location</h4>
                    <p className="text-white font-bold">Jakarta, Indonesia</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-spotify-light rounded-full flex items-center justify-center text-spotify-lighter group-hover:text-spotify-green group-hover:bg-spotify-green/10 transition-all">
                    <Clock size={20} />
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-spotify-lighter uppercase tracking-widest mb-1">Availability</h4>
                    <p className="text-white font-bold">Open for new projects</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-8 border-t border-white/5">
                <h4 className="text-xs font-black text-spotify-lighter uppercase tracking-widest mb-6">Social Networks</h4>
                <div className="flex gap-4">
                  {[
                    { icon: CodeXml, href: "#" },
                    { icon: Globe, href: "#" },
                    { icon: Mail, href: "#" },
                    { icon: CodeXml, href: "#" }
                  ].map((social, idx) => (
                    <motion.a 
                      key={idx}
                      href={social.href}
                      whileHover={{ y: -3, scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-10 h-10 bg-spotify-light rounded-full flex items-center justify-center text-spotify-lighter hover:text-white hover:bg-spotify-green transition-all"
                    >
                      <social.icon size={18} />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ x: 20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="bg-spotify-card p-8 rounded-2xl border border-white/5 shadow-2xl"
          >
            <form className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-spotify-lighter uppercase tracking-widest ml-1">Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    className="w-full px-4 py-3 bg-spotify-light/30 border border-transparent rounded-lg text-white text-sm font-medium focus:outline-none focus:bg-spotify-light/50 focus:border-spotify-green transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-spotify-lighter uppercase tracking-widest ml-1">Email</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 bg-spotify-light/30 border border-transparent rounded-lg text-white text-sm font-medium focus:outline-none focus:bg-spotify-light/50 focus:border-spotify-green transition-all"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-spotify-lighter uppercase tracking-widest ml-1">Subject</label>
                <input 
                  type="text" 
                  placeholder="Project Inquiry"
                  className="w-full px-4 py-3 bg-spotify-light/30 border border-transparent rounded-lg text-white text-sm font-medium focus:outline-none focus:bg-spotify-light/50 focus:border-spotify-green transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-spotify-lighter uppercase tracking-widest ml-1">Message</label>
                <textarea 
                  rows={4}
                  placeholder="Tell me about your project..."
                  className="w-full px-4 py-3 bg-spotify-light/30 border border-transparent rounded-lg text-white text-sm font-medium focus:outline-none focus:bg-spotify-light/50 focus:border-spotify-green transition-all resize-none"
                ></textarea>
              </div>
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-spotify-green text-black font-black rounded-full hover:bg-spotify-greenHover transition-colors shadow-lg mt-4"
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
