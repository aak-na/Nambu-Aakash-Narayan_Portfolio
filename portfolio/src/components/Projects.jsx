import { projects } from '../data/projects';
import { Github, ExternalLink, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Projects = () => {
  return (
    <section id="projects" className="section bg-black py-32 md:py-48">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-32 gap-8">
           <div className="max-w-4xl">
              <h2 className="text-5xl md:text-7xl font-bold font-display mb-8">Featured <span className="gradient-text">Projects</span></h2>
              <p className="text-gray-400 text-xl leading-relaxed">A curated selection of projects that demonstrate my ability to solve complex problems with elegant solutions.</p>
           </div>
           <a href="https://github.com/aak-na" target="_blank" rel="noopener noreferrer" className="hidden md:flex items-center gap-3 text-white border-b-2 border-white pb-2 hover:text-blue-400 hover:border-blue-400 transition-colors text-lg px-2">
             View Github <ArrowRight size={26} />
           </a>
        </div>

        <div className="space-y-48">
          {projects.map((project, index) => (
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              key={project.id} 
              className={`flex flex-col md:flex-row gap-12 md:gap-24 items-center group ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
            >
              {/* Image Side - Square */}
              <div className="w-full md:w-2/5">
                  <div className="relative aspect-square bg-white/5 rounded-3xl overflow-hidden border border-white/5 mb-6 md:mb-0 group-hover:border-blue-500/30 transition-colors">
                     {/* Image or Gradient Background */}
                     {project.image ? (
                        <div className="absolute inset-0 bg-black/50 p-4"> {/* Added padding for "frame" look and dark bg */}
                           <img 
                              src={project.image} 
                              alt={project.title} 
                              className="w-full h-full object-contain hover:scale-105 transition-transform duration-700"
                           />
                        </div>
                     ) : (
                        <div className={`absolute inset-0 bg-gradient-to-br ${index % 2 === 0 ? 'from-blue-900/20 to-black' : 'from-purple-900/20 to-black'} group-hover:scale-105 transition-transform duration-700`}></div>
                     )}
                     
                     {/* Title Overlay - Only show if NO image */}
                     {!project.image && (
                        <div className="absolute inset-0 flex items-center justify-center">
                           <h3 className="text-4xl md:text-6xl font-display font-bold text-white/10 group-hover:text-white/20 transition-colors z-10">{project.title}</h3>
                        </div>
                     )}

                     {/* Floating Links */}
                     <div className="absolute top-6 right-6 flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                        {project.links.github && (
                          <a href={project.links.github} className="p-3 bg-black/50 backdrop-blur-md border border-white/20 text-white rounded-full hover:bg-white hover:text-black transition-all" title="View Source">
                            <Github size={24} />
                          </a>
                        )}
                        {project.links.live && (
                          <a href={project.links.live} className="p-3 bg-black/50 backdrop-blur-md border border-white/20 text-white rounded-full hover:bg-white hover:text-black transition-all" title="View Live Site">
                            <ExternalLink size={24} />
                          </a>
                        )}
                     </div>
                  </div>
              </div>

              {/* Content Side */}
              <div className="w-full md:w-3/5 space-y-8">
                 <div>
                    <h3 className="text-4xl font-bold font-display mb-4">{project.title}</h3>
                    <div className="flex flex-wrap gap-3 mb-6">
                      {project.tech.map(t => (
                        <span key={t} className="text-sm text-blue-400 border border-blue-400/20 px-3 py-1.5 rounded">{t}</span>
                      ))}
                    </div>
                 </div>
                 
                 <p className="text-xl text-gray-300 font-light leading-relaxed">{project.description}</p>
                 
                 <div className="space-y-6 pt-6 border-t border-white/10">
                    <div>
                       <h4 className="text-sm text-gray-500 uppercase tracking-widest mb-2">The Problem</h4>
                       <p className="text-gray-400 text-lg leading-relaxed">{project.problem}</p>
                    </div>
                    <div>
                       <h4 className="text-sm text-gray-500 uppercase tracking-widest mb-2">The Solution</h4>
                       <p className="text-gray-400 text-lg leading-relaxed">{project.solution}</p>
                    </div>
                 </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-20 text-center md:hidden">
            <a href="https://github.com/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white mx-auto border-b border-white pb-1 w-fit">
             View Github <ArrowRight size={18} />
           </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
