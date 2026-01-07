import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { GraduationCap, Award, LucideIcon, X } from 'lucide-react';
import bcaGraduationPhoto from '../../assets/education/BIHE graduation.jpeg';
import mcaCollegePhoto from '../../assets/education/jnnce.jpg';
import winner from '../../assets/images/winner.png';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface EducationItem {
  degree: string;
  grade: string;
  icon: LucideIcon;
  photo?: string;
  photoPath?: string;
}

export function Education() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const education: EducationItem[] = [
    {
      degree: 'Master of Computer Applications (MCA)',
      grade: '8.5 CGPA',
      icon: GraduationCap,
      photo: mcaCollegePhoto,
    },
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      grade: '8.79 CGPA',
      icon: GraduationCap,
      photo: bcaGraduationPhoto,
    },
  ];

  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-5xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.h2
            className="text-4xl sm:text-5xl md:text-6xl mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent inline-block"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6 }}
          >
            Education & Awards
          </motion.h2>
          <motion.p
            className="text-slate-400 text-lg"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Academic achievements and recognition
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group"
            >
              <div className="p-6 rounded-2xl bg-slate-800/30 border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-300 backdrop-blur-sm h-full">
                <div className="flex items-start gap-4">
                  <motion.div
                    className="p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400"
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    <edu.icon size={24} />
                  </motion.div>
                  <div className="flex-1">
                    <h3 className="text-lg sm:text-xl text-slate-100 mb-2">{edu.degree}</h3>
                    <p className="text-cyan-400 text-lg">{edu.grade}</p>
                    {edu.photo && (
                      <div className="mt-4">
                        <img 
                          src={edu.photo} 
                          alt="BCA Graduation Photo" 
                          className="w-56 h-56 object-cover rounded-lg border-2 border-cyan-500/30 shadow-lg hover:scale-105 transition-transform duration-300 cursor-pointer"
                          onClick={() => edu.photo && setSelectedImage(edu.photo)}
                        />
                      </div>
                    )}
                    {edu.photoPath && (
                      <div className="mt-4">
                        <img 
                          src={edu.photoPath} 
                          alt="BCA Graduation Photo" 
                          className="w-48 h-48 object-cover rounded-lg border-2 border-cyan-500/30 shadow-lg hover:scale-105 transition-transform duration-300"
                          onError={(e) => {
                            // Hide image if it fails to load
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Awards Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="relative overflow-hidden"
        >
          <div className="p-8 rounded-2xl bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 backdrop-blur-sm">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <motion.div
                className="p-4 rounded-xl bg-cyan-500/20 border border-cyan-500/30 text-cyan-400"
                animate={{
                  scale: [1, 1.05, 1],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <Award size={40} />
              </motion.div>
              <div className="flex-1">
                <h3 className="text-2xl sm:text-3xl text-slate-100 mb-2">
                  1st Prize - Hackathon Winner
                </h3>
                <p className="text-slate-300 text-lg mb-1">JNNCE College Hackathon</p>
                <p className="text-cyan-400">Food Tracking UI Project</p>
              </div>
              <motion.div
                className="hidden sm:block"
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              >
                <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full overflow-hidden bg-gradient-to-br from-cyan-900/10 to-blue-900/10 flex items-center justify-center p-1 ring-1 ring-cyan-500/20 shadow-lg">
                  <ImageWithFallback
                    src={winner}
                    alt="Trophy — Winner"
                    className="w-full h-full object-cover rounded-full transition-transform duration-300 ease-in-out transform hover:scale-105"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Fullscreen Image Modal */}
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-5xl max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage}
                alt="Graduation Photo Fullscreen"
                className="w-full h-full object-contain rounded-lg"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-800/80 hover:bg-slate-700/80 text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
