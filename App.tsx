
import React, { useState, useRef } from 'react';
import { CVForm } from './components/CVForm';
import { CVPreview } from './components/CVPreview';
import { initialCVData, CVData } from './types';
import { Icon } from './components/Icon';

const App: React.FC = () => {
  const [cvData, setCvData] = useState<CVData>(initialCVData);
  const [isExporting, setIsExporting] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);

  const handleExportPDF = async () => {
    setIsExporting(true);
    try {
      // Basic window.print() is more reliable for simple layouts
      // but if we want programmatic, we can use html2pdf or window.print()
      window.print();
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="bg-slate-900 text-white p-4 shadow-lg sticky top-0 z-50 no-print">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Icon name="sparkles" className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">ලස්සන <span className="text-blue-400">CV</span></span>
          </div>
          <button 
            onClick={handleExportPDF}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-semibold flex items-center gap-2 transition-all active:scale-95"
          >
            <Icon name="download" className="w-4 h-4" />
            {isExporting ? 'Preparing...' : 'Download PDF'}
          </button>
        </div>
      </nav>

      {/* Main Workspace */}
      <main className="flex-1 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-8 p-6">
        
        {/* Input Sidebar */}
        <div className="no-print">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-slate-800">Perfect your resume</h1>
            <p className="text-slate-500">Use AI to polish your content and download as a professional PDF.</p>
          </div>
          <CVForm data={cvData} onChange={setCvData} />
        </div>

        {/* Live Preview Pane */}
        <div className="relative">
          <div className="sticky top-24">
            <div className="mb-4 flex items-center justify-between no-print">
              <h2 className="text-sm font-semibold uppercase tracking-widest text-slate-400">Live Preview</h2>
              <div className="flex gap-2">
                <span className="w-3 h-3 rounded-full bg-red-400"></span>
                <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
                <span className="w-3 h-3 rounded-full bg-green-400"></span>
              </div>
            </div>
            
            <div className="overflow-y-auto max-h-[calc(100vh-160px)] custom-scrollbar">
               <CVPreview data={cvData} previewRef={previewRef} />
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Footer CTA */}
      <div className="lg:hidden fixed bottom-6 right-6 no-print">
         <button 
            onClick={handleExportPDF}
            className="bg-slate-900 text-white p-4 rounded-full shadow-2xl active:scale-90 transition-transform"
          >
            <Icon name="download" className="w-6 h-6" />
          </button>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f1f1;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
        
        @media print {
          body { background: white; margin: 0; padding: 0; }
          #root { display: block; }
          main { display: block; max-width: 100%; margin: 0; padding: 0; }
          .lg\\:grid-cols-2 { display: block; }
          #cv-canvas { 
            box-shadow: none !important; 
            padding: 0 !important; 
            margin: 0 !important;
            width: 100% !important;
            height: 100% !important;
            min-height: auto !important;
          }
          .custom-scrollbar { overflow: visible !important; max-height: none !important; }
        }
      `}</style>
    </div>
  );
};

export default App;
