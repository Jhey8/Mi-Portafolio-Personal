export interface Profile {
  name: string;
  shortName: string;
  role: string;
  about: string;
  facts: readonly IconText[];
  email: string;
  phone: string;
  whatsappUrl: string;
  githubUrl: string;
  linkedinUrl: string;
  instagramUrl: string;
  cvPath: string;
}

export interface IconText {
  icon: string;
  text: string;
}

/** Enlace del menú: `id` es el id de la sección a la que lleva. */
export interface NavLink {
  id: string;
  label: string;
  icon: string;
}

export interface Skill extends IconText {
  color: string;
}

export interface Device {
  id: 'laptop' | 'tablet' | 'movil';
  label: string;
  src: string;
  width: number;
  height: number;
}

export interface SystemModule {
  id: string;
  title: string;
  icon: string;
  features: readonly string[];
}

export interface SystemProduct {
  name: string;
  description: string;
  technologies: readonly Skill[];
  demoMessage: string;
  devices: readonly Device[];
  modules: readonly SystemModule[];
}

export interface SkillGroup {
  title: string;
  icon: string;
  skills: readonly Skill[];
}

export interface ContactMessage {
  name: string;
  email: string;
  message: string;
}
