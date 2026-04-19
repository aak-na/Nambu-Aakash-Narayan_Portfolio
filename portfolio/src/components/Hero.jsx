import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-black text-center pt-20">
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[500px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="res-container relative z-10 space-y-8">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
           className="space-y-6"
        >
          <h2 className="text-xl md:text-2xl text-gray-400 font-medium tracking-wide">HELLO, I AM AAKASH</h2>
          <h1 className="text-6xl md:text-8xl lg:text-[9rem] font-bold font-display tracking-tighter leading-none">
            DEVELOPER <br /> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
              & DESIGNER
            </span>
          </h1>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-gray-400 max-w-3xl mx-auto text-lg md:text-xl font-light leading-relaxed"
        >
          Crafting <span className="text-white font-medium">immersive digital experiences</span> that merge clean code with stunning aesthetics. Specializing in the MERN stack and modern UI/UX patterns.
        </motion.p>

        <div className="h-6"></div>
        
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="flex flex-col md:flex-row gap-8 justify-center items-center pt-8"
        >
          <a 
  href="#projects"
  className="btn-hero group relative bg-white !text-black
             font-bold text-lg md:text-xl
             overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.3)]
             hover:scale-105 transition-transform"
>
  <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>

  <span className="relative z-10 flex items-center gap-3 !text-black group-hover:!text-white transition-colors">
    View Work
    <ArrowRight
      size={24}
      className="block group-hover:translate-x-1 transition-transform"
    />
  </span>
</a>

          
          <a 
            href="#contact"
            className="btn-hero text-white border border-white/30 hover:bg-white/10 backdrop-blur-md transition-all hover:scale-105 font-bold text-lg md:text-xl"
          >
            Contact Me
          </a>
        </motion.div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-500 hover:text-white transition-colors cursor-pointer"
      >
        <a href="#experience" aria-label="Scroll Down">
          <ArrowDown size={32} />
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;
