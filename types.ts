
export interface WorkExperience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string;
  isCurrent: boolean;
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  field: string;
  graduationDate: string;
  location: string;
}

export interface Skill {
  id: string;
  name: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
}

export interface CVData {
  personalInfo: {
    fullName: string;
    email: string;
    phone: string;
    location: string;
    website: string;
    linkedin: string;
    title: string;
  };
  summary: string;
  experience: WorkExperience[];
  education: Education[];
  skills: Skill[];
}

export const initialCVData: CVData = {
  personalInfo: {
    fullName: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 234 567 890',
    location: 'New York, NY',
    website: 'www.johndoe.com',
    linkedin: 'linkedin.com/in/johndoe',
    title: 'Senior Software Engineer'
  },
  summary: 'Dedicated software engineer with over 5 years of experience building scalable web applications. Passionate about clean code and architectural excellence.',
  experience: [
    {
      id: '1',
      company: 'Tech Solutions Inc.',
      position: 'Senior Developer',
      location: 'San Francisco, CA',
      startDate: '2020-01',
      endDate: '',
      description: 'Led a team of 5 developers in rebuilding the core platform, resulting in a 40% performance increase.',
      isCurrent: true
    }
  ],
  education: [
    {
      id: '1',
      school: 'University of Technology',
      degree: 'Bachelor of Science',
      field: 'Computer Science',
      graduationDate: '2018-05',
      location: 'Boston, MA'
    }
  ],
  skills: [
    { id: '1', name: 'React', level: 'Expert' },
    { id: '2', name: 'TypeScript', level: 'Advanced' },
    { id: '3', name: 'Node.js', level: 'Intermediate' }
  ]
};
