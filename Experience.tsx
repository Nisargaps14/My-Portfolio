import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Briefcase, Code } from 'lucide-react';

interface ExperienceItemProps {
  title: string;
  company: string;
  period?: string;
  description: string[];
  icon: typeof Briefcase;
  index: number;
}

function ExperienceItem({ title, company, period, description, icon: Icon, index }: ExperienceItemProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="relative"
    >
      <div className="group p-6 rounded-2xl bg-slate-800/30 border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-300 hover:bg-slate-800/50 backdrop-blur-sm">
        <div className="flex items-start gap-4">
          <motion.div
            className="p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 group-hover:scale-110 transition-transform duration-300"
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6 }}
          >
            <Icon size={24} />
          </motion.div>
          <div className="flex-1">
            <h3 className="text-xl sm:text-2xl text-slate-100 mb-1">{title}</h3>
            <p className="text-cyan-400 mb-2">{company}</p>
            {period && <p className="text-slate-500 text-sm mb-4">{period}</p>}
            <ul className="space-y-2">
              {description.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: index * 0.2 + i * 0.1 + 0.3 }}
                  className="text-slate-400 flex items-start"
                >
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 mr-3 flex-shrink-0" />
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const experiences = [
    {
      title: 'Cyber Security Intern',
      company: 'Cybersena',
      description: [
        'Implemented secure authentication systems using Python and JSON',
        'Improved credential validation processes and security protocols',
        'Conducted security assessments and vulnerability testing',
      ],
      icon: Briefcase,
    },
    {
      title: 'Software & Web Development Intern',
      company: 'Varuna Power',
      description: [
        'Developed responsive UI components using React.js',
        'Managed and optimized data operations with MySQL',
        'Collaborated with cross-functional teams to deliver high-quality solutions',
      ],
      icon: Code,
    },
  ];

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 relative">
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
            Experience
          </motion.h2>
          <motion.p
            className="text-slate-400 text-lg"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Professional journey and contributions
          </motion.p>
        </motion.div>

        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <ExperienceItem key={index} {...exp} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
