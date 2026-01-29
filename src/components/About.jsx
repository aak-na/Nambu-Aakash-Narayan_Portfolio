import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import profileImage from '../Nambu_Aakash_Narayan.png';

const About = () => {
  return (
    <section id="about" className="section bg-black py-32 md:py-48 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10 max-w-5xl">
        {/* <div className="grid md:grid-cols-2 gap-4 items-center"> */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-10 md:gap-16">

          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative max-w-md w-full"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-gradient-to-br from-gray-800 to-black border border-white/10 group relative">
              <img 
                src={profileImage} 
                alt="Aakash Narayan" 
                className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60"></div>
            </div>
            
            {/* Decorative Element */}
            <div className="absolute -bottom-10 -right-10 w-full h-full border-2 border-white/5 rounded-3xl -z-10 hidden md:block"></div>
          </motion.div>

          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-10 w-full md:w-auto"
          >

            <h2 className="text-6xl md:text-8xl font-bold font-display leading-tight">
              More Than <br />
              <span className="gradient-text">Just Code</span>
            </h2>

            <div className="space-y-8 text-2xl text-gray-400 font-light leading-relaxed">
              <p>
                I'm a <span className="text-white font-medium">developer passionate</span> about building scalable, well-architected applications that solve real problems. I focus on writing clean, maintainable code while delivering smooth and intuitive user experiences.
              </p>
              <p>
                {/* Recently, I've stepped into the world of design. While I'm <span className="text-white font-medium">still exploring</span> the nuances of aesthetics, I believe that understanding design makes me a better engineer. I strive to build products that not only work perfectly but look beautiful too. */}
                Alongside development, I’m actively learning <span className="text-white font-medium">design fundamentals</span> to better understand how users think and interact with products. I strive to create software that is not only functionally strong, but also visually refined and enjoyable to use.
              </p>
            </div>

            <div className="pt-6">
                <div className="inline-flex items-center gap-3 px-10 py-5 bg-white/5 rounded-full border border-white/10 text-gray-300 text-xl hover:bg-white/10 transition-colors">
                  <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
                  Open to new opportunities
                </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
