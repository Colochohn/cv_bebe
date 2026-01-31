
export interface CVData {
  name: string;
  role: string[];
  location: string;
  phone: string;
  email: string;
  profile: string;
  experience: Experience[];
  education: Education[];
  skills: string[];
  availability: string;
}

export interface Experience {
  role: string;
  company: string;
  highlights: string[];
}

export interface Education {
  degree: string;
  institution: string;
}
