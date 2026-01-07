import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Github, Linkedin, Download, Eye, X } from 'lucide-react';
import { useState } from 'react';
import cvFile from '../../assets/cv/resume.pdf';

export function ContactPage() {
  const [showCVModal, setShowCVModal] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [formError, setFormError] = useState<string | null>(null);

  
  const viewCV = () => {
    setShowCVModal(true);
  };

  const downloadCV = () => {
    const link = document.createElement('a');
    link.href = cvFile;
    link.download = 'resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl mb-6 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent inline-block">
            Get In Touch
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Feel free to reach out for collaborations, opportunities, or just a friendly hello!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-semibold text-slate-100 mb-6">Contact Information</h3>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 rounded-lg bg-slate-800/30 border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-300">
                <Mail className="w-5 h-5 text-cyan-400" />
                <div>
                  <p className="text-slate-300 font-medium">Email</p>
                  <p className="text-slate-400">psnisarga1@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-lg bg-slate-800/30 border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-300">
                <Phone className="w-5 h-5 text-cyan-400" />
                <div>
                  <p className="text-slate-300 font-medium">Phone</p>
                  <p className="text-slate-400">+91 6363107180</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-lg bg-slate-800/30 border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-300">
                <MapPin className="w-5 h-5 text-cyan-400" />
                <div>
                  <p className="text-slate-300 font-medium">Bangalore</p>
                  <p className="text-slate-400">Karnataka, India</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-6">
              <h4 className="text-lg font-medium text-slate-100 mb-4">Connect With Me</h4>
              <div className="flex gap-4 mb-6">
                <a
                  href="https://github.com/Nisargaps14"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-lg bg-slate-800/30 border border-slate-700/50 hover:border-cyan-500/50 hover:bg-cyan-500/10 transition-all duration-300"
                >
                  <Github className="w-5 h-5 text-slate-400 hover:text-cyan-400" />
                </a>
                <a
                  href="https://www.linkedin.com/in/nisarga-p-s-0a4b5724b"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-lg bg-slate-800/30 border border-slate-700/50 hover:border-cyan-500/50 hover:bg-cyan-500/10 transition-all duration-300"
                >
                  <Linkedin className="w-5 h-5 text-slate-400 hover:text-cyan-400" />
                </a>
              </div>

              {/* CV Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={viewCV}
                  className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold transition-all duration-300 transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                >
                  <Eye className="w-5 h-5" />
                  View CV
                </button>
                <button
                  onClick={downloadCV}
                  className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-slate-800/50 border border-slate-700/50 hover:border-cyan-500/50 hover:bg-slate-700/50 text-slate-300 hover:text-cyan-400 font-semibold transition-all duration-300 transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                >
                  <Download className="w-5 h-5" />
                  Download CV
                </button>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="p-8 rounded-2xl bg-slate-800/30 border border-slate-700/50 backdrop-blur-sm"
          >
            <h3 className="text-2xl font-semibold text-slate-100 mb-6">Send Me a Message</h3>
            
            <form
              method="POST"
              className="space-y-6"
              onSubmit={async (e) => {
                e.preventDefault();
                setFormStatus('sending');
                setFormError(null);

                const formEl = e.currentTarget;
                const fd = new FormData(formEl);
                const name = String(fd.get('name') ?? '').trim();
                const email = String(fd.get('email') ?? '').trim();
                const subject = String(fd.get('subject') ?? '').trim();
                const message = String(fd.get('message') ?? '').trim();

                if (!name || !email || !subject || !message) {
                  setFormStatus('error');
                  setFormError('Please fill in all fields.');
                  return;
                }

                const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=psnisarga1@gmail.com&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
                window.open(gmailUrl, '_blank');
                setFormStatus('sent');
                formEl.reset();
              }}
            >
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-4 py-3 rounded-lg bg-slate-900/50 border border-slate-700/50 focus:border-cyan-500/50 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 text-slate-100 placeholder-slate-500 transition-all duration-300"
                  placeholder="Your Name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 rounded-lg bg-slate-900/50 border border-slate-700/50 focus:border-cyan-500/50 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 text-slate-100 placeholder-slate-500 transition-all duration-300"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-slate-300 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  className="w-full px-4 py-3 rounded-lg bg-slate-900/50 border border-slate-700/50 focus:border-cyan-500/50 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 text-slate-100 placeholder-slate-500 transition-all duration-300"
                  placeholder="Subject"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-slate-900/50 border border-slate-700/50 focus:border-cyan-500/50 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 text-slate-100 placeholder-slate-500 transition-all duration-300 resize-none"
                  placeholder="Your message here..."
                />
              </div>

              {formStatus === 'sent' && (
                <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-emerald-300">
                  Message sent successfully.
                </div>
              )}

              {formStatus === 'error' && formError && (
                <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-red-300">
                  {formError}
                </div>
              )}

              <button
                type="submit"
                disabled={formStatus === 'sending'}
                className="w-full px-6 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold transition-all duration-300 transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
              >
                {formStatus === 'sending' ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* CV Modal */}
      {showCVModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setShowCVModal(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative w-full max-w-4xl max-h-[90vh] bg-slate-800/95 rounded-2xl border border-slate-700/50 backdrop-blur-sm p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src={cvFile}
              className="w-full h-full rounded-lg border border-slate-700/50"
              title="CV Preview"
            />
            <button
              onClick={() => setShowCVModal(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-800/80 hover:bg-slate-700/80 text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
