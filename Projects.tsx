import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { ExternalLink, Code } from 'lucide-react';

interface ProjectCardProps {
  title: string;
  description: string;
  technologies: string[];
  index: number;
  githubUrl?: string;
}

function ProjectCard({ title, description, technologies, index, githubUrl }: ProjectCardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group"
    >
      <motion.div
        className="h-full p-6 rounded-2xl bg-slate-800/30 border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-300 backdrop-blur-sm relative overflow-hidden"
        whileHover={{ y: -8 }}
      >
        {/* Gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <div className="relative z-10">
          <div className="flex items-start justify-between mb-4">
            <motion.div
              className="p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400"
              whileHover={{ rotate: 360, scale: 1.1 }}
              transition={{ duration: 0.6 }}
            >
              <Code size={24} />
            </motion.div>
            <motion.a
              href={githubUrl || 'https://github.com/Nisargaps14'}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open on GitHub"
              className="p-2 rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-slate-700/50 transition-all"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ExternalLink size={20} />
            </motion.a>
          </div>

          <h3 className="text-xl sm:text-2xl text-slate-100 mb-3 group-hover:text-cyan-400 transition-colors">
            {title}
          </h3>
          <p className="text-slate-400 mb-4 leading-relaxed">{description}</p>

          <div className="flex flex-wrap gap-2">
            {technologies.map((tech, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: index * 0.1 + i * 0.05 + 0.3 }}
                className="px-3 py-1 text-xs sm:text-sm rounded-full bg-slate-700/50 text-cyan-400 border border-slate-600/50"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const projects = [
    {
      title: 'Enhancing Higher Education With ML to Meet Societal Needs',
      description:
        'Advanced Python/ML system for predicting student performance and dropout risks with automated curriculum verification. Implements machine learning algorithms to provide actionable insights for educational institutions.',
      technologies: ['Python', 'Machine Learning', 'Data Analysis', 'Flask', 'Pandas','HTML','CSS','XHTMLtoPDF'],
      githubUrl: 'https://github.com/Nisargaps14/Enhancing-Higher-Education-with-ML-to-Meet-Scoietal-Needs.git',
    },
    {
      title: 'Internship Management Portal',
      description:
        'Comprehensive full-stack application featuring role-based access control, pagination, and efficient data management. Streamlines internship application and management processes for both students and administrators.',
      technologies: ['HTML','CSS','javascript','Bootstap', 'MySQL', 'PHP', 'Authentication'],
      githubUrl: 'https://github.com/Nisargaps14/IMP.git',
    },
    {
      title: 'Zomato Web Page',
      description:
        'Responsive web page clone of Zomato built with pure HTML and CSS. Features modern UI design, smooth animations, and mobile-friendly layout for restaurant browsing and food ordering interface.',
      technologies: ['HTML', 'CSS'],
      githubUrl: 'https://github.com/Nisargaps14/webpage.github.io.git',
    },
 
  ];

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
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
            Featured Projects
          </motion.h2>
          <motion.p
            className="text-slate-400 text-lg"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Showcasing my best work and innovations
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
