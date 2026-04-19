import React from 'react';
import { Component, Server, Database, Code, CheckCircle2, FileCode } from 'lucide-react';
import { motion } from 'framer-motion';

const Architecture = () => {
  return (
    <section id="architecture" className="section bg-black py-32 md:py-48 border-t border-white/5">
      <div className="container mx-auto px-6">
         <div className="max-w-4xl mb-32">
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold font-display mb-8">Engineering <span className="gradient-text">Decisions</span></h2>
            <p className="text-gray-400 text-xl leading-relaxed max-w-2xl">
              A deep dive into the system architecture, prioritizing speed, security, and scalability. This is how the pieces fit together.
            </p>
         </div>
         
         {/* Bento Grid Layout - Unified Design Language */}
         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Design Philosophy - Col Span 1 */}
            <div className="md:col-span-1 bg-white/5 border border-white/5 rounded-3xl p-6 md:p-10 flex flex-col hover:border-blue-500/30 transition-colors group">
               {/* <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-8 border border-blue-500/20 group-hover:scale-110 transition-transform">
                  <Component className="text-blue-400" size={32} />
               </div>
               <h3 className="text-3xl font-bold text-white mb-6">Philosophy</h3> */}
               <div className="flex items-center gap-4 mb-8">
                    <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center border border-blue-500/20 group-hover:scale-110 transition-transform">
                               <Component className="text-blue-400" size={32} />
                    </div>
                       <h3 className="text-3xl font-bold text-white">Philosophy</h3>
               </div>

               <p className="text-gray-400 leading-relaxed text-lg mb-auto">
                 Built with a <span className="text-white">performance-first</span> mindset. We prioritize static generation for content and server-side logic only for interaction.
               </p>
               <div className="mt-8 pt-8 border-t border-white/10">
                  <p className="text-sm text-gray-500 uppercase tracking-widest font-medium">Core Principle</p>
                  <p className="text-white text-lg mt-2 font-display">Zero Latency by Default</p>
               </div>
            </div>

            {/* Core Decisions - Col Span 2 (Refactored to match Philosophy Layout) */}
            <div className="md:col-span-2 bg-white/5 border border-white/5 rounded-3xl p-6 md:p-10 hover:border-purple-500/30 transition-colors group">
               {/* <div className="w-14 h-14 bg-purple-500/10 rounded-2xl flex items-center justify-center mb-8 border border-purple-500/20 group-hover:scale-110 transition-transform">
                  <Code className="text-purple-400" size={32} />
               </div>
               
               <div className="mb-10">
                  <h3 className="text-3xl font-bold text-white mb-2">Technical Decisions</h3>
                  <p className="text-gray-400 text-lg">Strategic choices for a robust MVP.</p>
               </div> */}

               <div className="flex items-start gap-4 mb-10">
  <div className="w-14 h-14 bg-purple-500/10 rounded-2xl flex items-center justify-center border border-purple-500/20 group-hover:scale-110 transition-transform shrink-0">
    <Code className="text-purple-400" size={32} />
  </div>

  <div>
    <h3 className="text-3xl font-bold text-white mb-2">Technical Decisions</h3>
    <p className="text-gray-400 text-lg">Strategic choices for a robust MVP.</p>
  </div>
</div>


               <div className="grid md:grid-cols-2 gap-12">
                  <div>
                     <div className="flex items-center gap-4 mb-4">
                        <div className="p-2 bg-purple-500/10 rounded-lg border border-purple-500/20 text-purple-400">
                           <FileCode size={20} />
                        </div>
                        <h4 className="text-xl font-bold text-white">Static-First Data</h4>
                     </div>
                     <p className="text-gray-400 leading-relaxed">
                        Project content is decoupled from the DB and statically generated. This ensures 100% uptime for the portfolio even if the backend sleeps.
                     </p>
                  </div>
                  <div>
                     <div className="flex items-center gap-4 mb-4">
                        <div className="p-2 bg-blue-500/10 rounded-lg border border-blue-500/20 text-blue-400">
                           <Server size={20} />
                        </div>
                        <h4 className="text-xl font-bold text-white">Hybrid Backend</h4>
                     </div>
                     <p className="text-gray-400 leading-relaxed">
                        Express.js is used strictly as an API layer for dynamic features (Contact, Analytics), keeping the attack surface minimal.
                     </p>
                  </div>
               </div>
            </div>

            {/* System Flow - Full Width */}
            <div className="md:col-span-3 bg-white/5 border border-white/5 rounded-3xl p-6 md:p-10 lg:p-14 hover:border-green-500/30 transition-colors group">
               <div className="flex flex-col md:flex-row md:items-center justify-between mb-16 gap-6">
                  <div>
                     <h3 className="text-3xl font-bold text-white mb-2">System Data Flow</h3>
                     <p className="text-gray-400">The journey of a user interaction.</p>
                  </div>
                  <div className="flex gap-3">
                     <span className="px-4 py-2 bg-white/5 text-white text-xs font-bold rounded-full border border-white/10 uppercase tracking-widest">End-to-End Type Safe</span>
                  </div>
               </div>

               <div className="relative grid grid-cols-1 md:grid-cols-4 gap-8">
                  {/* Connecting Line (Desktop Only) */}
                  <div className="hidden md:block absolute top-[28px] left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500/30 via-purple-500/30 to-green-500/30"></div>

                  {[
                     { step: "01", title: "Interaction", desc: "User triggers action in React UI", icon: "text-blue-400" },
                     { step: "02", title: "Validation", desc: "Zod Schema checks inputs", icon: "text-gray-300" },
                     { step: "03", title: "API Route", desc: "Express receives payload", icon: "text-purple-400" },
                     { step: "04", title: "Database", desc: "MongoDB persists data", icon: "text-green-400" },
                  ].map((item, i) => (
                     <div key={i} className="relative z-10 bg-black border border-white/10 p-6 rounded-2xl hover:border-white/30 transition-colors">
                        <span className={`text-4xl font-display font-bold ${item.icon} mb-4 block`}>{item.step}</span>
                        <h4 className="text-xl font-bold text-white mb-2">{item.title}</h4>
                        <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                     </div>
                  ))}
               </div>
            </div>

            {/* Scalability - Col Span 3 (Unified Layout) */}
            <div className="md:col-span-3 bg-white/5 border border-white/5 rounded-3xl p-6 md:p-10 hover:border-orange-500/30 transition-colors group">
               {/* <div className="w-14 h-14 bg-orange-500/10 rounded-2xl flex items-center justify-center mb-8 border border-orange-500/20 group-hover:scale-110 transition-transform">
                  <Database className="text-orange-400" size={32} />
               </div>
               
               <div className="mb-10">
                   <h3 className="text-3xl font-bold text-white mb-2">Scalability & Future Proofing</h3> */}
                  <div className="flex items-start gap-4 mb-10">
                           <div className="w-14 h-14 bg-orange-500/10 rounded-2xl flex items-center justify-center border border-orange-500/20 group-hover:scale-110 transition-transform shrink-0">
                               <Database className="text-orange-400" size={32} />
                             </div>
                             <div>
                                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                                                 Scalability & Future Proofing
                                </h3>
                                <p className="text-gray-400 text-lg">Designed to scale horizontally.</p>
                             </div>
                    </div>



               <div className="flex flex-col sm:flex-row gap-4 sm:gap-8">
                  {["Serverless Ready", "Headless CMS Compatible", "Low Ops"].map(feat => (
                      <div key={feat} className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/5">
                        <CheckCircle2 size={20} className="text-orange-500" />
                        <span className="text-gray-300 font-medium whitespace-nowrap">{feat}</span>
                     </div>
                  ))}
                  </div>
            </div>

         </div>
      </div>
    </section>
  );
};

export default Architecture;
