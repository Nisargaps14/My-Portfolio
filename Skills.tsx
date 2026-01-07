import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Code, Terminal, Wrench } from 'lucide-react';

interface SkillCategoryProps {
  title: string;
  skills: string[];
  icon: typeof Code;
  index: number;
}

function SkillCategory({ title, skills, icon: Icon, index }: SkillCategoryProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="group"
    >
      <div className="p-6 sm:p-8 rounded-2xl bg-slate-800/30 border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-300 backdrop-blur-sm h-full">
        <div className="flex items-center gap-3 mb-6">
          <motion.div
            className="p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400"
            whileHover={{ rotate: 360, scale: 1.1 }}
            transition={{ duration: 0.6 }}
          >
            <Icon size={24} />
          </motion.div>
          <h3 className="text-xl sm:text-2xl text-slate-100">{title}</h3>
        </div>

        <div className="flex flex-wrap gap-3">
          {skills.map((skill, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: index * 0.15 + i * 0.05 + 0.3 }}
              whileHover={{ scale: 1.1, y: -5 }}
              className="px-4 py-2 rounded-lg bg-slate-700/50 text-slate-300 border border-slate-600/50 hover:border-cyan-400/50 hover:text-cyan-400 transition-all cursor-default"
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const skillCategories = [
    {
      title: 'Languages',
      icon: Code,
      skills: ['Java', 'Python', 'JavaScript', 'SQL'],
    },
    {
      title: 'Frontend',
      icon: Terminal,
      skills: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Responsive Design'],
    },
    {
      title: 'Backend & Tools',
      icon: Wrench,
      skills: ['REST APIs', 'MySQL', 'Git', 'Spring Boot', 'Node.js'],
    },
  ];

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-6xl mx-auto">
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
            Technical Skills
          </motion.h2>
          <motion.p
            className="text-slate-400 text-lg"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Technologies and tools I work with
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <SkillCategory key={index} {...category} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
