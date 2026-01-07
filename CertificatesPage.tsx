import { useState } from 'react';
import { X, Download, Calendar, Award, Building } from 'lucide-react';

// Import certificate PDFs
import varunaPowerCert from '../../assets/certificates/Varuna Power Intern Certificate.pdf';
import ethicalHackingCert from '../../assets/certificates/Ethical Hacking .pdf';
import googleAICert from '../../assets/certificates/Google AI certificate.pdf';
import ijirsetCert from '../../assets/certificates/IJIRSET.pdf';
import internshipCert from '../../assets/certificates/Internship Completion Certificate _.pdf';
import nodeJSCert from '../../assets/certificates/Node JS.pdf';
import tapAcademyCert from '../../assets/certificates/Tap academy certificate.pdf';

export function CertificatesPage() {
  const [selectedCertificate, setSelectedCertificate] = useState<string | null>(null);

  const certificates = [
    {
      title: 'Varuna Power Internship Certificate',
      file: varunaPowerCert,
      issuer: 'Varuna Power',
      year: '2024',
      description: 'Successfully completed internship program focusing on renewable energy systems and power management.',
      category: 'Internship'
    },
    {
      title: 'Ethical Hacking Certification',
      file: ethicalHackingCert,
      issuer: 'Cyber Security Institute',
      year: '2024',
      description: 'Comprehensive training in ethical hacking, penetration testing, and cybersecurity fundamentals.',
      category: 'Cybersecurity'
    },
    {
      title: 'Google AI Certificate',
      file: googleAICert,
      issuer: 'Google',
      year: '2024',
      description: 'Artificial Intelligence and Machine Learning certification covering advanced AI concepts and applications.',
      category: 'AI/ML'
    },
    {
      title: 'IJIRSET Research Publication',
      file: ijirsetCert,
      issuer: 'International Journal of Innovative Research in Science, Engineering and Technology',
      year: '2024',
      description: 'Research publication recognition for contributions to engineering and technology research.',
      category: 'Research'
    },
    {
      title: 'Internship Completion Certificate',
      file: internshipCert,
      issuer: 'Tech Company',
      year: '2024',
      description: 'Successfully completed professional internship with outstanding performance and project delivery.',
      category: 'Internship'
    },
    {
      title: 'Node.js Certification',
      file: nodeJSCert,
      issuer: 'Node.js Foundation',
      year: '2024',
      description: 'Advanced Node.js development certification covering server-side JavaScript, APIs, and microservices.',
      category: 'Web Development'
    },
    {
      title: 'Tap Academy Certificate',
      file: tapAcademyCert,
      issuer: 'Tap Academy',
      year: '2024',
      description: 'Professional development certification in modern software development and programming practices.',
      category: 'Professional Development'
    }
  ];

  const openCertificate = (file: string) => {
    setSelectedCertificate(file);
  };

  const closeCertificate = () => {
    setSelectedCertificate(null);
  };

  const downloadCertificate = (file: string, title: string) => {
    const link = document.createElement('a');
    link.href = file;
    link.download = `${title}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="certificates" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl mb-6 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent inline-block">
            Certificates & Achievements
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            A collection of my professional certifications, internship completions, and academic achievements. 
            Click on any certificate to view the full PDF document.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, index) => (
            <div
              key={index}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
              
              <div className="relative p-6 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:border-cyan-500/50 backdrop-blur-sm transition-all duration-300 h-full flex flex-col">
                {/* Certificate Icon */}
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center mb-4">
                  <Award className="w-6 h-6 text-white" />
                </div>

                {/* Certificate Content */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs px-2 py-1 rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                      {cert.category}
                    </span>
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {cert.year}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-slate-100 mb-3 group-hover:text-cyan-400 transition-colors">
                    {cert.title}
                  </h3>

                  <div className="flex items-center gap-2 mb-3">
                    <Building className="w-4 h-4 text-slate-400" />
                    <p className="text-sm text-slate-400">{cert.issuer}</p>
                  </div>

                  <p className="text-slate-400 text-sm leading-relaxed mb-4">
                    {cert.description}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => openCertificate(cert.file)}
                    className="flex-1 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg hover:from-cyan-600 hover:to-blue-600 transition-all duration-300 text-sm font-medium"
                  >
                    View Certificate
                  </button>
                  <button
                    onClick={() => downloadCertificate(cert.file, cert.title)}
                    className="p-2 rounded-lg border border-slate-600 hover:border-cyan-500/50 hover:bg-cyan-500/10 transition-all duration-300"
                    title="Download Certificate"
                  >
                    <Download className="w-4 h-4 text-slate-400 hover:text-cyan-400" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* PDF Modal */}
      {selectedCertificate && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={closeCertificate}
        >
          <div
            className="bg-slate-900 rounded-xl border border-slate-700 w-full max-w-6xl h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 border-b border-slate-700">
              <h3 className="text-xl font-semibold text-slate-100">Certificate Preview</h3>
              <button
                onClick={closeCertificate}
                className="p-2 rounded-lg hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            {/* PDF Viewer */}
            <div className="flex-1 overflow-hidden">
              <iframe
                src={selectedCertificate}
                className="w-full h-full border-0"
                title="Certificate PDF"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
