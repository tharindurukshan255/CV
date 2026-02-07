
import React, { useState } from 'react';
import { CVData, WorkExperience, Education, Skill } from '../types';
import { Icon } from './Icon';
import { polishSummary, suggestBullets, suggestSkills } from '../services/geminiService';

interface CVFormProps {
  data: CVData;
  onChange: (data: CVData) => void;
}

export const CVForm: React.FC<CVFormProps> = ({ data, onChange }) => {
  const [isPolishing, setIsPolishing] = useState(false);

  const updatePersonalInfo = (field: string, value: string) => {
    onChange({
      ...data,
      personalInfo: { ...data.personalInfo, [field]: value }
    });
  };

  const handlePolishSummary = async () => {
    setIsPolishing(true);
    try {
      const polished = await polishSummary(data.summary, data.personalInfo.title);
      onChange({ ...data, summary: polished || data.summary });
    } finally {
      setIsPolishing(false);
    }
  };

  const handleSuggestBullets = async (index: number) => {
    const exp = data.experience[index];
    try {
      const bullets = await suggestBullets(exp.company, exp.position, exp.description);
      const newExperience = [...data.experience];
      newExperience[index] = { ...exp, description: bullets || exp.description };
      onChange({ ...data, experience: newExperience });
    } catch (e) {
      console.error(e);
    }
  };

  const handleAutoSkills = async () => {
    try {
      const suggested = await suggestSkills(data.personalInfo.title, data.summary);
      if (suggested.length > 0) {
        onChange({ ...data, skills: suggested.map((s: any, i: number) => ({ id: `${Date.now()}-${i}`, ...s })) });
      }
    } catch (e) {
      console.error(e);
    }
  };

  const addExperience = () => {
    const newExp: WorkExperience = {
      id: Date.now().toString(),
      company: '',
      position: '',
      location: '',
      startDate: '',
      endDate: '',
      description: '',
      isCurrent: false
    };
    onChange({ ...data, experience: [newExp, ...data.experience] });
  };

  const addEducation = () => {
    const newEdu: Education = {
      id: Date.now().toString(),
      school: '',
      degree: '',
      field: '',
      graduationDate: '',
      location: ''
    };
    onChange({ ...data, education: [newEdu, ...data.education] });
  };

  return (
    <div className="space-y-8 pb-20">
      {/* Personal Info */}
      <section className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <div className="flex items-center gap-2 mb-4">
          <Icon name="user" className="text-blue-600" />
          <h2 className="text-lg font-bold text-slate-800">Personal Details</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input 
            type="text" placeholder="Full Name" 
            className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
            value={data.personalInfo.fullName}
            onChange={(e) => updatePersonalInfo('fullName', e.target.value)}
          />
          <input 
            type="text" placeholder="Professional Title" 
            className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
            value={data.personalInfo.title}
            onChange={(e) => updatePersonalInfo('title', e.target.value)}
          />
          <input 
            type="email" placeholder="Email" 
            className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
            value={data.personalInfo.email}
            onChange={(e) => updatePersonalInfo('email', e.target.value)}
          />
          <input 
            type="text" placeholder="Phone" 
            className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
            value={data.personalInfo.phone}
            onChange={(e) => updatePersonalInfo('phone', e.target.value)}
          />
          <input 
            type="text" placeholder="Location" 
            className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
            value={data.personalInfo.location}
            onChange={(e) => updatePersonalInfo('location', e.target.value)}
          />
          <input 
            type="text" placeholder="LinkedIn URL" 
            className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
            value={data.personalInfo.linkedin}
            onChange={(e) => updatePersonalInfo('linkedin', e.target.value)}
          />
        </div>
      </section>

      {/* Summary */}
      <section className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Icon name="sparkles" className="text-yellow-500" />
            <h2 className="text-lg font-bold text-slate-800">Professional Summary</h2>
          </div>
          <button 
            onClick={handlePolishSummary}
            disabled={isPolishing}
            className="flex items-center gap-1 text-sm bg-blue-50 text-blue-600 px-3 py-1.5 rounded-full hover:bg-blue-100 transition-colors disabled:opacity-50"
          >
            <Icon name="sparkles" className="w-4 h-4" />
            {isPolishing ? 'Polishing...' : 'AI Polish'}
          </button>
        </div>
        <textarea 
          rows={4}
          className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none resize-none"
          placeholder="Write a brief professional summary..."
          value={data.summary}
          onChange={(e) => onChange({ ...data, summary: e.target.value })}
        />
      </section>

      {/* Experience */}
      <section className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Icon name="briefcase" className="text-blue-600" />
            <h2 className="text-lg font-bold text-slate-800">Work Experience</h2>
          </div>
          <button 
            onClick={addExperience}
            className="flex items-center gap-1 text-sm text-blue-600 hover:underline"
          >
            <Icon name="plus" className="w-4 h-4" /> Add Experience
          </button>
        </div>
        <div className="space-y-6">
          {data.experience.map((exp, idx) => (
            <div key={exp.id} className="p-4 bg-slate-50 rounded-lg border border-slate-200 relative group">
              <button 
                onClick={() => onChange({ ...data, experience: data.experience.filter(e => e.id !== exp.id) })}
                className="absolute top-2 right-2 text-slate-400 hover:text-red-500"
              >
                <Icon name="trash" className="w-4 h-4" />
              </button>
              <div className="grid grid-cols-2 gap-3 mb-3">
                <input 
                  placeholder="Company" className="px-3 py-2 border rounded-md text-sm" 
                  value={exp.company}
                  onChange={(e) => {
                    const newExp = [...data.experience];
                    newExp[idx].company = e.target.value;
                    onChange({ ...data, experience: newExp });
                  }}
                />
                <input 
                  placeholder="Position" className="px-3 py-2 border rounded-md text-sm" 
                  value={exp.position}
                  onChange={(e) => {
                    const newExp = [...data.experience];
                    newExp[idx].position = e.target.value;
                    onChange({ ...data, experience: newExp });
                  }}
                />
                <input 
                  placeholder="Start Date (MM/YYYY)" className="px-3 py-2 border rounded-md text-sm" 
                  value={exp.startDate}
                  onChange={(e) => {
                    const newExp = [...data.experience];
                    newExp[idx].startDate = e.target.value;
                    onChange({ ...data, experience: newExp });
                  }}
                />
                <input 
                  placeholder="End Date" className="px-3 py-2 border rounded-md text-sm" 
                  value={exp.endDate}
                  disabled={exp.isCurrent}
                  onChange={(e) => {
                    const newExp = [...data.experience];
                    newExp[idx].endDate = e.target.value;
                    onChange({ ...data, experience: newExp });
                  }}
                />
              </div>
              <div className="flex items-center gap-2 mb-2">
                <input 
                  type="checkbox" 
                  checked={exp.isCurrent} 
                  onChange={(e) => {
                    const newExp = [...data.experience];
                    newExp[idx].isCurrent = e.target.checked;
                    if (e.target.checked) newExp[idx].endDate = 'Present';
                    onChange({ ...data, experience: newExp });
                  }}
                />
                <span className="text-xs text-slate-600">I currently work here</span>
              </div>
              <div className="relative">
                <textarea 
                  rows={3}
                  className="w-full px-3 py-2 border rounded-md text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="Describe your achievements..."
                  value={exp.description}
                  onChange={(e) => {
                    const newExp = [...data.experience];
                    newExp[idx].description = e.target.value;
                    onChange({ ...data, experience: newExp });
                  }}
                />
                <button 
                  onClick={() => handleSuggestBullets(idx)}
                  className="mt-2 flex items-center gap-1 text-xs text-blue-600 hover:text-blue-800"
                >
                  <Icon name="sparkles" className="w-3 h-3" /> AI Suggest Bullets
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Icon name="wrench" className="text-blue-600" />
            <h2 className="text-lg font-bold text-slate-800">Skills</h2>
          </div>
          <button 
            onClick={handleAutoSkills}
            className="flex items-center gap-1 text-sm bg-blue-50 text-blue-600 px-3 py-1.5 rounded-full hover:bg-blue-100"
          >
             AI Suggest Skills
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {data.skills.map((skill, idx) => (
            <div key={skill.id} className="flex items-center gap-2 bg-slate-100 px-3 py-1 rounded-full text-sm">
              <span>{skill.name}</span>
              <button onClick={() => onChange({ ...data, skills: data.skills.filter(s => s.id !== skill.id) })}>
                <Icon name="trash" className="w-3 h-3 text-slate-400 hover:text-red-500" />
              </button>
            </div>
          ))}
          <button 
            className="px-3 py-1 rounded-full border-2 border-dashed border-slate-200 text-slate-400 hover:border-blue-400 hover:text-blue-400 text-sm"
            onClick={() => {
              const name = prompt('Skill name:');
              if (name) {
                onChange({ ...data, skills: [...data.skills, { id: Date.now().toString(), name, level: 'Intermediate' }] });
              }
            }}
          >
            + Add Skill
          </button>
        </div>
      </section>

      {/* Education */}
      <section className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Icon name="graduationCap" className="text-blue-600" />
            <h2 className="text-lg font-bold text-slate-800">Education</h2>
          </div>
          <button 
            onClick={addEducation}
            className="flex items-center gap-1 text-sm text-blue-600 hover:underline"
          >
            <Icon name="plus" className="w-4 h-4" /> Add Education
          </button>
        </div>
        <div className="space-y-4">
          {data.education.map((edu, idx) => (
            <div key={edu.id} className="p-4 bg-slate-50 rounded-lg border border-slate-200 relative">
               <button 
                onClick={() => onChange({ ...data, education: data.education.filter(e => e.id !== edu.id) })}
                className="absolute top-2 right-2 text-slate-400 hover:text-red-500"
              >
                <Icon name="trash" className="w-4 h-4" />
              </button>
              <div className="grid grid-cols-2 gap-3">
                <input 
                  placeholder="School/University" className="px-3 py-2 border rounded-md text-sm col-span-2" 
                  value={edu.school}
                  onChange={(e) => {
                    const newEdu = [...data.education];
                    newEdu[idx].school = e.target.value;
                    onChange({ ...data, education: newEdu });
                  }}
                />
                <input 
                  placeholder="Degree" className="px-3 py-2 border rounded-md text-sm" 
                  value={edu.degree}
                  onChange={(e) => {
                    const newEdu = [...data.education];
                    newEdu[idx].degree = e.target.value;
                    onChange({ ...data, education: newEdu });
                  }}
                />
                <input 
                  placeholder="Field of Study" className="px-3 py-2 border rounded-md text-sm" 
                  value={edu.field}
                  onChange={(e) => {
                    const newEdu = [...data.education];
                    newEdu[idx].field = e.target.value;
                    onChange({ ...data, education: newEdu });
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
