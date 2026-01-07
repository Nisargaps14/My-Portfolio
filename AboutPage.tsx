import { useRef } from 'react';

export function AboutPage() {
  const ref = useRef(null);

  return (
    <section className="min-h-screen flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div ref={ref}>
          <h1 className="text-4xl sm:text-5xl md:text-6xl mb-6 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            About Me
          </h1>

          <div className="space-y-6 text-slate-400 text-lg leading-relaxed text-justify">
            <p>
              I'm a passionate Full Stack Developer with a strong foundation in both frontend and
              backend technologies. With an MCA degree and hands-on experience from internships at
              Cybersena and Varuna Power, I specialize in creating secure, scalable, and
              user-friendly web applications.
            </p>
            <p>
              My expertise spans across Java, Python, React.js, and modern development tools,
              allowing me to build end-to-end solutions that solve real-world problems. I'm
              particularly interested in cybersecurity, machine learning applications, and building
              efficient user interfaces.
            </p>
            <p>
              When I'm not coding, you can find me participating in hackathons, exploring new
              technologies, or contributing to open-source projects. I believe in continuous
              learning and staying updated with the latest industry trends.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
