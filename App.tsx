
import React, { useState } from 'react';
import { CVData } from './types';
import { enhanceCVWithAI } from './services/gemini';

// Initial data from the provided CV
const INITIAL_DATA: CVData = {
  name: "BESSY YESSENIA CASTILLO",
  role: ["Recepcionista", "Atención al Cliente", "Caja"],
  location: "Choluteca, Honduras",
  phone: "9974-2114",
  email: "bessyizaguirre1998@gmail.com",
  profile: "Bachiller en Salud y Nutrición Comunitaria con sólida experiencia en recepción, gestión de atención al cliente y operaciones de caja. Profesional responsable, altamente organizada y orientada a la excelencia en el servicio. Posee una excelente presentación personal y habilidades administrativas avanzadas para entornos corporativos dinámicos.",
  experience: [
    {
      role: "Cajera / Atención al Cliente",
      company: "Venta de Pollos Asados",
      highlights: [
        "Gestión integral de atención al cliente presencial y telefónica, garantizando una experiencia de usuario positiva.",
        "Control preciso de flujo de efectivo, incluyendo arqueos diarios y conciliación de cobros.",
        "Coordinación logística de pedidos y gestión administrativa de registros de ventas.",
        "Resolución eficiente de conflictos bajo entornos de alta presión manteniendo la cordialidad."
      ]
    }
  ],
  education: [
    {
      degree: "Bachiller en Salud y Nutrición Comunitaria",
      institution: "Instituto Felipe Enrique Augustinus"
    }
  ],
  skills: ["Atención al cliente", "Gestión de Recepción", "Organización Administrativa", "Proactividad", "Microsoft Office (Word, Excel)"],
  availability: "Disponibilidad inmediata. Residente en Choluteca."
};

const App: React.FC = () => {
  const [data, setData] = useState<CVData>(INITIAL_DATA);
  const [isEnhancing, setIsEnhancing] = useState(false);

  const handleEnhance = async () => {
    setIsEnhancing(true);
    try {
      const enhanced = await enhanceCVWithAI(data);
      setData(enhanced);
    } catch (err) {
      alert("No se pudo mejorar el CV en este momento.");
    } finally {
      setIsEnhancing(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen py-10 px-4 md:px-0">
      <div className="max-w-4xl mx-auto mb-8 flex justify-between items-center no-print">
        <h1 className="text-2xl font-bold text-slate-800">CV Executive Redesign</h1>
        <div className="flex gap-4">
          <button 
            onClick={handleEnhance}
            disabled={isEnhancing}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 disabled:opacity-50"
          >
            {isEnhancing ? (
              <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : '✨ Pulir con AI'}
          </button>
          <button 
            onClick={handlePrint}
            className="bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 px-4 py-2 rounded-lg font-medium transition-all"
          >
            Descargar PDF
          </button>
        </div>
      </div>

      {/* CV Content Area */}
      <div className="max-w-[800px] mx-auto bg-white shadow-2xl rounded-sm overflow-hidden print-shadow-none border border-slate-200">
        
        {/* Header Section */}
        <header className="bg-slate-900 text-white p-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <h1 className="serif text-5xl tracking-tight mb-2">{data.name}</h1>
              <div className="flex flex-wrap gap-2 text-indigo-300 font-semibold tracking-widest uppercase text-xs">
                {data.role.join(" | ")}
              </div>
            </div>
            <div className="text-sm space-y-1 text-slate-300 border-l border-slate-700 pl-6 hidden md:block">
              <p className="flex items-center gap-2">
                <span className="text-indigo-400">📍</span> {data.location}
              </p>
              <p className="flex items-center gap-2">
                <span className="text-indigo-400">📞</span> {data.phone}
              </p>
              <p className="flex items-center gap-2">
                <span className="text-indigo-400">✉️</span> {data.email}
              </p>
            </div>
          </div>
        </header>

        {/* Responsive Contact Info for Mobile (Visible on screen, hidden on print) */}
        <div className="md:hidden bg-slate-800 text-slate-300 p-6 text-sm no-print">
            <p>📍 {data.location}</p>
            <p>📞 {data.phone}</p>
            <p>✉️ {data.email}</p>
        </div>

        <div className="p-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Column */}
          <div className="lg:col-span-8 space-y-10">
            
            {/* Profile Section */}
            <section>
              <h2 className="text-indigo-700 font-bold uppercase tracking-widest text-xs mb-4 flex items-center gap-2">
                <span className="w-8 h-px bg-indigo-200"></span> Perfil Profesional
              </h2>
              <p className="text-slate-700 leading-relaxed text-[15px]">
                {data.profile}
              </p>
            </section>

            {/* Experience Section */}
            <section>
              <h2 className="text-indigo-700 font-bold uppercase tracking-widest text-xs mb-6 flex items-center gap-2">
                <span className="w-8 h-px bg-indigo-200"></span> Trayectoria Profesional
              </h2>
              {data.experience.map((exp, idx) => (
                <div key={idx} className="relative pl-6 border-l-2 border-slate-100 pb-2">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-4 border-indigo-600"></div>
                  <h3 className="font-bold text-slate-900 text-lg">{exp.role}</h3>
                  <p className="text-indigo-600 font-medium text-sm mb-4">{exp.company}</p>
                  <ul className="space-y-3">
                    {exp.highlights.map((highlight, hIdx) => (
                      <li key={hIdx} className="text-slate-600 text-[14px] flex gap-2">
                        <span className="text-indigo-400 mt-1.5 h-1.5 w-1.5 rounded-full bg-indigo-400 flex-shrink-0"></span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>

          </div>

          {/* Sidebar Column */}
          <div className="lg:col-span-4 space-y-10">
            
            {/* Skills Section */}
            <section>
              <h2 className="text-indigo-700 font-bold uppercase tracking-widest text-xs mb-4">Competencias</h2>
              <div className="flex flex-wrap gap-2">
                {data.skills.map((skill, idx) => (
                  <span key={idx} className="bg-slate-100 text-slate-700 px-3 py-1 text-xs rounded-full font-medium border border-slate-200">
                    {skill}
                  </span>
                ))}
              </div>
            </section>

            {/* Education Section */}
            <section>
              <h2 className="text-indigo-700 font-bold uppercase tracking-widest text-xs mb-4">Formación</h2>
              {data.education.map((edu, idx) => (
                <div key={idx} className="mb-4">
                  <h3 className="font-bold text-slate-900 text-sm">{edu.degree}</h3>
                  <p className="text-slate-500 text-xs italic">{edu.institution}</p>
                </div>
              ))}
            </section>

            {/* Availability Section */}
            <section>
              <h2 className="text-indigo-700 font-bold uppercase tracking-widest text-xs mb-4">Disponibilidad</h2>
              <p className="text-slate-600 text-sm leading-snug">
                {data.availability}
              </p>
            </section>

            {/* References */}
            <section className="pt-6 border-t border-slate-100">
              <h2 className="text-indigo-700 font-bold uppercase tracking-widest text-xs mb-2">Referencias</h2>
              <p className="text-slate-500 text-[13px] italic">Disponibles a solicitud.</p>
            </section>

          </div>
        </div>

        {/* Footer Accent */}
        <footer className="h-3 bg-indigo-600"></footer>
      </div>

      <div className="mt-12 text-center text-slate-400 text-sm no-print pb-10">
        <p>© {new Date().getFullYear()} Bessy Yessenia Castillo - Diseño Ejecutivo</p>
        <p className="text-xs mt-1">Generado con React + Gemini AI</p>
      </div>
    </div>
  );
};

export default App;
