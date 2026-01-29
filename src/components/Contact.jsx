import React from 'react';
import { Github, Linkedin, Mail, Instagram } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <section id="contact" className="section relative py-32 bg-black">
      <div className="container mx-auto px-6 text-center max-w-4xl">
        
        <div className="flex flex-col items-center gap-16 md:gap-24">
          {/* Quote */}
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-2xl md:text-4xl text-gray-400 font-mono"
          >
            "Learning, Living, and Leveling Up."
          </motion.h2>

          {/* Get In Touch */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <a 
              href="mailto:aakashnambunarayan@gmail.com" 
              className="text-purple-400 font-mono text-4xl md:text-6xl hover:text-purple-300 transition-colors tracking-tight block py-4"
            >
              GetInTouch();
            </a>
          </motion.div>

          {/* Social Icons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex justify-center gap-8 md:gap-16"
          >
            {[
            //   { Icon: Instagram, href: '#' },
              { Icon: Linkedin, href: 'https://www.linkedin.com/in/nambu-aakash-narayan-297440225/' },
              { Icon: Github, href: 'https://github.com/aak-na' },
              { Icon: Mail, href: 'mailto:aakashnambunarayan@gmail.com' }
            ].map(({ Icon, href }, index) => (
              <a 
                key={index}
                href={href}
                className="p-4 border border-white/20 rounded-full hover:bg-purple-500 hover:text-white hover:border-purple-500 transition-all duration-300 hover:scale-110 group"
              >
                <Icon size={24} />
              </a>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Contact;
