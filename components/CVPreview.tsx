
import React from 'react';
import { CVData } from '../types';
import { Icon } from './Icon';

interface CVPreviewProps {
  data: CVData;
  previewRef: React.RefObject<HTMLDivElement>;
}

export const CVPreview: React.FC<CVPreviewProps> = ({ data, previewRef }) => {
  return (
    <div 
      ref={previewRef}
      id="cv-canvas"
      className="bg-white w-full aspect-[1/1.414] shadow-2xl p-12 mx-auto overflow-hidden text-slate-800 preview-font"
      style={{ minHeight: '1122px' }}
    >
      {/* Header */}
      <header className="border-b-2 border-slate-900 pb-6 mb-6">
        <h1 className="cv-title text-4xl font-bold uppercase tracking-tight text-slate-900 mb-2">
          {data.personalInfo.fullName || 'Your Name'}
        </h1>
        <p className="text-xl text-blue-700 font-medium mb-4 uppercase tracking-wider">
          {data.personalInfo.title || 'Professional Title'}
        </p>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600">
          {data.personalInfo.email && (
            <div className="flex items-center gap-1">
              <Icon name="mail" className="w-4 h-4" />
              {data.personalInfo.email}
            </div>
          )}
          {data.personalInfo.phone && (
            <div className="flex items-center gap-1">
              <Icon name="phone" className="w-4 h-4" />
              {data.personalInfo.phone}
            </div>
          )}
          {data.personalInfo.location && (
            <div className="flex items-center gap-1">
              <Icon name="mapPin" className="w-4 h-4" />
              {data.personalInfo.location}
            </div>
          )}
          {data.personalInfo.linkedin && (
             <div className="flex items-center gap-1">
              <span className="font-bold">IN:</span>
              {data.personalInfo.linkedin}
            </div>
          )}
        </div>
      </header>

      {/* Summary */}
      {data.summary && (
        <section className="mb-8">
          <h2 className="text-lg font-bold uppercase tracking-widest text-slate-900 border-b border-slate-200 pb-1 mb-3">
            Profile
          </h2>
          <p className="text-sm leading-relaxed text-slate-700 whitespace-pre-wrap">
            {data.summary}
          </p>
        </section>
      )}

      {/* Experience */}
      <section className="mb-8">
        <h2 className="text-lg font-bold uppercase tracking-widest text-slate-900 border-b border-slate-200 pb-1 mb-4">
          Experience
        </h2>
        <div className="space-y-6">
          {data.experience.map((exp) => (
            <div key={exp.id}>
              <div className="flex justify-between items-baseline mb-1">
                <h3 className="font-bold text-slate-900">{exp.company}</h3>
                <span className="text-xs text-slate-500 font-medium">
                  {exp.startDate} — {exp.isCurrent ? 'Present' : exp.endDate}
                </span>
              </div>
              <p className="text-sm italic text-blue-800 mb-2">{exp.position}</p>
              <div className="text-sm text-slate-700 leading-relaxed pl-1">
                {exp.description.split('\n').map((line, i) => (
                  <p key={i} className="mb-1 flex gap-2">
                    <span className="text-blue-500">•</span>
                    {line.replace(/^[•\-\s]+/, '')}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="mb-8">
        <h2 className="text-lg font-bold uppercase tracking-widest text-slate-900 border-b border-slate-200 pb-1 mb-4">
          Skills
        </h2>
        <div className="grid grid-cols-2 gap-x-8 gap-y-2">
          {data.skills.map((skill) => (
            <div key={skill.id} className="flex items-center justify-between">
              <span className="text-sm text-slate-700">{skill.name}</span>
              <div className="flex gap-0.5">
                {[...Array(4)].map((_, i) => (
                  <div 
                    key={i} 
                    className={`w-3 h-3 rounded-full ${
                      i < (skill.level === 'Expert' ? 4 : skill.level === 'Advanced' ? 3 : skill.level === 'Intermediate' ? 2 : 1)
                        ? 'bg-blue-600'
                        : 'bg-slate-200'
                    }`}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section>
        <h2 className="text-lg font-bold uppercase tracking-widest text-slate-900 border-b border-slate-200 pb-1 mb-4">
          Education
        </h2>
        <div className="space-y-4">
          {data.education.map((edu) => (
            <div key={edu.id}>
              <div className="flex justify-between items-baseline mb-1">
                <h3 className="font-bold text-slate-900">{edu.school}</h3>
                <span className="text-xs text-slate-500 font-medium">{edu.graduationDate}</span>
              </div>
              <p className="text-sm text-slate-700">{edu.degree} in {edu.field}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
