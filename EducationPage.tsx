// removed motion import to avoid runtime errors if the animation library isn't available
import mcaCollegePhoto from '../../assets/education/jnnce.jpg';
import bscGraduationPhoto from '../../assets/education/BIHE graduation.jpeg';
import { GraduationCap, User, Image as ImageIcon, X, Award, FileText, Download, Eye } from 'lucide-react';
import { useState } from 'react';
import mcaResultsPdf from '../../assets/results/MCA results.pdf';
import bcaResultsPdf from '../../assets/results/BCA Results.pdf';

export function EducationPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [showResults, setShowResults] = useState(false);
  const [selectedResultsPdf, setSelectedResultsPdf] = useState<string | null>(null);

  const viewResultsPdf = (pdfFile: string, pdfName: string) => {
    setSelectedResultsPdf(pdfFile);
  };

  const downloadResultsPdf = (pdfFile: string, fileName: string) => {
    const link = document.createElement('a');
    link.href = pdfFile;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const education = [
    {
      degree: 'Master of Computer Applications (MCA)',
      institution: 'Jawaharlal Nehru New College of Engineering',
      university: 'Visvesvaraya Technological University, Belagavi',
      year: '2025',
      details: 'Specialization: Computer Applications — coursework in algorithms, databases, and web development.',
      photo: mcaCollegePhoto,
    },
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'Bapuji Institute of Hi-Tech Education',
      university: 'Davanagere University',
      year: '2023',
      details: 'Major: Computer Science — focus on software engineering fundamentals.',
      photo: bscGraduationPhoto,
    }
  ];

  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl mb-6 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent inline-block">Education</h2>
        <p className="text-slate-400 mb-8">Academic background and qualifications.</p>

        <div className="space-y-6">
          {education.map((e, i) => (
            <div key={i} className="p-6 rounded-lg bg-slate-800/30 border border-slate-700/50">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-xl text-slate-100 mb-1">{e.degree}</h3>
                  <p className="text-sm text-slate-400 mb-2">{e.institution} • {e.year}</p>
                  <p className="text-slate-400">{e.details}</p>
                  {e.university && <p className="text-sm text-slate-400 mt-2">{e.university}</p>}
                </div>

                {e.photo && (
                  <div className="ml-4 flex-shrink-0 flex items-center">
                    <img 
                      src={e.photo} 
                      alt={`${e.institution} graduation photo`} 
                      className="w-48 h-48 object-cover rounded-lg cursor-pointer hover:scale-105 transition-transform duration-300 shadow-lg border-2 border-cyan-500/30"
                      onClick={() => setSelectedImage(e.photo)}
                    />
                  </div>
                )}
              </div>

              {/* Results PDF Actions in Education Box */}
              <div className="flex gap-3 mt-4">
                <button
                  onClick={() => viewResultsPdf(
                    e.degree.includes('MCA') ? mcaResultsPdf : bcaResultsPdf,
                    e.degree.includes('MCA') ? 'MCA results.pdf' : 'BCA Results.pdf'
                  )}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-400 hover:text-cyan-300 font-medium transition-all duration-300"
                >
                  <Eye className="w-4 h-4" />
                  View Results
                </button>
                <button
                  onClick={() => downloadResultsPdf(
                    e.degree.includes('MCA') ? mcaResultsPdf : bcaResultsPdf,
                    e.degree.includes('MCA') ? 'MCA results.pdf' : 'BCA Results.pdf'
                  )}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800/50 hover:bg-slate-700/50 border border-slate-700/50 hover:border-cyan-500/50 text-slate-300 hover:text-cyan-400 font-medium transition-all duration-300"
                >
                  <Download className="w-4 h-4" />
                  Download
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Results PDF Modal (single instance) */}
        {selectedResultsPdf && (
          <div
            className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedResultsPdf(null)}
          >
            <div
              className="relative w-full h-full max-w-none max-h-none m-4"
              onClick={(e) => e.stopPropagation()}
            >
              <iframe
                src={selectedResultsPdf}
                className="w-full h-full rounded-lg border border-slate-700/50"
                title="Results PDF Preview"
              />
              <button
                onClick={() => setSelectedResultsPdf(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-800/80 hover:bg-slate-700/80 text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
