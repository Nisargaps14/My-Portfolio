import { motion } from 'motion/react';
import { Github, Linkedin, Mail, Download, Eye, X, Briefcase } from 'lucide-react';
import { useState } from 'react';
import profile from '../../assets/profile.jpg';
import cvFile from '../../assets/cv/resume.pdf';
import { ImageWithFallback } from './figma/ImageWithFallback';



export function Hero() {
  const [showCVModal, setShowCVModal] = useState(false);
  const [showHireSuccess, setShowHireSuccess] = useState(false);

  const hireMeHref = (() => {
    const to = 'psnisarga1@gmail.com';
    const subject = encodeURIComponent('Job Opportunity - Portfolio Inquiry');
    const body = encodeURIComponent(
      "Hi Nisarga,\n\nI came across your portfolio and I'm very impressed with your skills and experience. I would like to discuss potential opportunities where your expertise in full-stack development, MCA background, and technical skills could be valuable.\n\nCould we schedule a call to discuss how you might contribute to our team?\n\nBest regards,\n\n[Your Name]\n\n[Company Name]\n\n[Your Role]"
    );

    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${subject}&body=${body}`;
  })();

  const socialLinks = [
    { icon: Github, href: 'https://github.com/Nisargaps14', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/nisarga-p-s-0a4b5724b', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:psnisarga1@gmail.com', label: 'Email' },
  ];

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
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden px-4">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/4 -left-48 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-1/4 -right-48 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
          animate={{
            x: [0, -100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="inline-block mb-6"
            >
              <span className="px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium">
                Welcome to my portfolio
              </span>
            </motion.div>

            <motion.h1
              className="text-5xl sm:text-6xl md:text-7xl mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <span className="block text-slate-100">Nisarga P S</span>
            </motion.h1>

            <motion.div
              className="text-xl sm:text-2xl mb-6 bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              Full Stack Developer | MCA Graduate 
            </motion.div>

            <motion.p
              className="text-slate-400 text-lg sm:text-xl mb-12 leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              Results-driven Full Stack Developer with an MCA degree, specializing in building
              scalable and secure web applications with Java, Python, and React.js.
            </motion.p>

            {/* Social Links */}
            <motion.div
              className="flex items-center gap-4 mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.8 }}
            >
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="p-3 rounded-lg bg-slate-800/50 border border-slate-700/50 text-slate-400 hover:text-cyan-400 hover:border-cyan-400/50 hover:bg-slate-800 transition-all duration-300"
                  whileHover={{ scale: 1.1, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 + index * 0.1 }}
                >
                  <social.icon size={24} />
                </motion.a>
              ))}
            </motion.div>

            {/* CV Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.8 }}
            >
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
            </motion.div>

            {/* Hire Me Button */}
            <motion.div
              className="flex justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4, duration: 0.8 }}
            >
              <motion.a
                href={hireMeHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  setShowHireSuccess(true);
                  setTimeout(() => setShowHireSuccess(false), 5000);
                }}
                className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold text-lg transition-all duration-300 transform hover:scale-[1.05] shadow-lg hover:shadow-green-500/25 focus:outline-none focus:ring-4 focus:ring-green-500/50"
              >
                <Briefcase className="w-6 h-6" />
                Hire Me
              </motion.a>

              {showHireSuccess && (
                <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-emerald-300">
                  Message sent successfully.
                </div>
              )}
            </motion.div>
          </motion.div>

          {/* Right Side - Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="order-1 lg:order-2 flex items-center justify-center"
          >
            <motion.div
              className="relative"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              {/* Glowing border effect */}
              <div className="absolute -inset-2 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full blur-3xl opacity-40 group-hover:opacity-60 transition-opacity" />
              
              {/* Image container */}
              <div className="relative rounded-full overflow-hidden border-4 border-cyan-500/30 shadow-2xl shadow-cyan-500/20 w-72 h-72 sm:w-80 sm:h-80">
                <motion.div
                  animate={{
                    boxShadow: [
                      '0 0 20px rgba(6, 182, 212, 0.3)',
                      '0 0 60px rgba(6, 182, 212, 0.4)',
                      '0 0 20px rgba(6, 182, 212, 0.3)',
                    ],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="rounded-full w-full h-full"
                >
                <ImageWithFallback
                  src={profile}
                  alt="Nisarga P S — Full Stack Developer"
                  className="w-full h-full object-cover"
                />
                </motion.div>

                {/* Decorative elements */}
                <motion.div
                  className="absolute -top-6 -right-6 w-24 h-24 bg-cyan-500/20 rounded-full blur-2xl"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
                <motion.div
                  className="absolute -bottom-6 -left-6 w-32 h-32 bg-blue-500/20 rounded-full blur-2xl"
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.3, 0.5, 0.3],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 0.5,
                  }}
                />
              </div>

              {/* Winner badge removed from Home page; badge retained in Awards section (Education component) */}

              {/* Floating particles effect */}
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 bg-cyan-400 rounded-full"
                  style={{
                    top: `${20 + i * 30}%`,
                    right: `${-10 - i * 5}%`,
                  }}
                  animate={{
                    y: [0, -20, 0],
                    opacity: [0.3, 0.8, 0.3],
                  }}
                  transition={{
                    duration: 3 + i,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: i * 0.5,
                  }}
                />
              ))}
            </motion.div>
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
            className="relative w-full h-full max-w-none max-h-none m-4"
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