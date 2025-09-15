export interface PersonalInfo {
  name: string;
  linkedin: string;
  github: string;
}

export interface Education {
  institution: string;
  degree: string;
  gpa: string;
  period: string;
}

export interface TechnicalSkills {
  programmingLanguages: string[];
  technologies: string[];
  tools: string[];
  others: string[];
  databases: string[];
  frameworks: string[];
}

export interface WorkExperience {
  id: number;
  title: string;
  company: string;
  period: string;
  type: string;
  achievements: string[];
}

export interface ProjectExperience {
  id: number;
  title: string;
  url: string;
  period: string;
  description: string;
  achievements: string[];
}

export interface HonorAward {
  id: number;
  title: string;
  description: string;
}

export interface PortfolioData {
  personalInfo: PersonalInfo;
  education: Education;
  technicalSkills: TechnicalSkills;
  workExperience: WorkExperience[];
  projectExperience: ProjectExperience[];
  honorsAndAwards: HonorAward[];
}
