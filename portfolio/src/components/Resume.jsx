import { experience, education, skills } from '../data/resume';
import { Briefcase, GraduationCap, Code2 } from 'lucide-react';
import { motion } from 'framer-motion';

const Resume = () => {
  return (
    <section id="experience" className="section bg-black/50 border-t border-white/5 py-32 md:py-48">
      <div className="container mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-bold mb-20 text-center font-display tracking-tight"
        >
          Experience <span className="text-gray-700">&</span> <span className="gradient-text">Skills</span>
        </motion.h2>
    <div className="h-6"></div>
        <div className="grid md:grid-cols-2 gap-20">
          {/* Experience & Education */}
          <div className="space-y-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-4 mb-10">
                <Briefcase className="text-blue-500" size={32} />
                <h3 className="text-3xl font-bold font-display">Work History</h3>
              </div>
              <div className="space-y-10 pl-4 border-l border-white/10">
                {experience.map((job, index) => (
                  <motion.div 
                    key={job.id} 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="relative pl-10 group"
                  >
                    <span className="text-sm text-blue-400 font-mono mb-2 block">{job.period}</span>
                    <h4 className="text-xl font-bold text-white mb-1">{job.role}</h4>
                    <p className="text-gray-500 text-sm mb-4">{job.company}</p>
                    <p className="text-gray-400 text-base leading-relaxed">{job.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
<div className="h-6"></div>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="flex items-center gap-4 mb-10">
                <GraduationCap className="text-purple-500" size={32} />
                <h3 className="text-3xl font-bold font-display">Education</h3>
              </div>
               <div className="space-y-10 pl-4 border-l border-white/10">
                {education.map((edu, index) => (
                  <motion.div 
                    key={edu.id} 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="relative pl-10 group"
                  >
                    <span className="text-sm text-purple-400 font-mono mb-2 block">{edu.period}</span>
                    <h4 className="text-xl font-bold text-white mb-1">{edu.degree}</h4>
                    <p className="text-gray-500 text-sm">{edu.school}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Skills */}
          <motion.div
             initial={{ opacity: 0, x: 50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-4 mb-10">
              <Code2 className="text-green-500" size={32} />
              <h3 className="text-3xl font-bold font-display">Technical Arsenal</h3>
            </div>
            
            <div className="grid gap-8">
              {skills.map((skillGroup, idx) => (
                <motion.div 
                  key={idx} 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="glass-panel p-8 hover:border-white/20 transition-colors"
                >
                  <h4 className="text-lg font-bold mb-6 text-gray-300">{skillGroup.category}</h4>
                  <div className="flex flex-wrap gap-3">
                    {skillGroup.items.map((item) => (
                      <span key={item} className="px-4 py-2 bg-white/5 border border-white/5 rounded-lg text-base text-gray-400 font-mono hover:text-white hover:border-white/20 transition-all cursor-default">
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
