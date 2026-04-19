import { FileDown } from 'lucide-react';
import { motion } from 'framer-motion';
import resumePdf from '../assets/resume.pdf';

const FixedResumeBtn = () => {
  return (
    <motion.a
      href={resumePdf}
      download="Aakash_Narayan_Resume.pdf"
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1, duration: 0.6 }}
      className="btn-fixed-resume fixed bottom-6 left-6 md:bottom-10 md:left-10 z-[100] bg-white/10 backdrop-blur-xl border border-white/20 text-white font-medium hover:bg-white/20 hover:scale-105 transition-all group shadow-[0_0_20px_rgba(255,255,255,0.1)]"
    >
      <div className="p-2 md:p-3 bg-white text-black rounded-full group-hover:rotate-12 transition-transform">
        <FileDown className="w-5 h-5 md:w-6 md:h-6" />
      </div>
      <span className="hidden md:inline text-lg font-bold">Resume</span>
    </motion.a>
  );
};

export default FixedResumeBtn;
