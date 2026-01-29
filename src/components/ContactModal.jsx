import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Loader2, CheckCircle2 } from 'lucide-react';

const ContactModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState('idle'); // idle, loading, success, error

  const { name, email, message } = formData;

  const onChange = e =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    setStatus('loading');

    try {
      const res = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (!res.ok) {
        throw new Error('Server error');
      }

      setStatus('success');
      setTimeout(() => {
        onClose();
        setStatus('idle');
        setFormData({ name: '', email: '', message: '' });
      }, 2000);
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="bg-[#0a0a0a] border border-white/10 rounded-3xl p-8 w-full max-w-lg shadow-2xl relative overflow-hidden">
               {/* Close Button */}
               <button 
                  onClick={onClose}
                  className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-all"
               >
                  <X size={20} />
               </button>

               <h2 className="text-3xl font-bold font-display mb-2">Get in <span className="gradient-text">Touch</span></h2>
               <p className="text-gray-400 mb-8">Have an idea? Let's build something amazing together.</p>

               {status === 'success' ? (
                  <div className="py-12 flex flex-col items-center text-center">
                     <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center text-green-500 mb-6">
                        <CheckCircle2 size={32} />
                     </div>
                     <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                     <p className="text-gray-400">Thanks for reaching out. I'll get back to you soon.</p>
                  </div>
               ) : (
                  <form onSubmit={onSubmit} className="space-y-6">
                     <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Name</label>
                        <input 
                           type="text" 
                           name="name" 
                           value={name} 
                           onChange={onChange}
                           required
                           className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500/50 transition-colors"
                           placeholder="John Doe"
                        />
                     </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                        <input 
                           type="email" 
                           name="email" 
                           value={email} 
                           onChange={onChange}
                           required
                           className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500/50 transition-colors"
                           placeholder="john@example.com"
                        />
                     </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                        <textarea 
                           name="message" 
                           value={message} 
                           onChange={onChange}
                           required
                           rows="4"
                           className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500/50 transition-colors resize-none"
                           placeholder="Tell me about your project..."
                        ></textarea>
                     </div>

                     <button 
                        type="submit" 
                        disabled={status === 'loading'}
                        className="w-full bg-white text-black font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                     >
                        {status === 'loading' ? (
                           <>
                              <Loader2 size={20} className="animate-spin" />
                              Sending...
                           </>
                        ) : (
                           <>
                              Send Message
                              <Send size={20} />
                           </>
                        )}
                     </button>
                     
                     {status === 'error' && (
                        <p className="text-red-500 text-sm text-center">Something went wrong. Please try again.</p>
                     )}
                  </form>
               )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ContactModal;
