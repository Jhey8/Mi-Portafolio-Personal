export interface Profile {
  name: string;
  shortName: string;
  role: string;
  /** El rol de la portada en dos partes: un inicio fijo y las palabras que se turnan. */
  roleStart: string;
  roleWords: readonly string[];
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

/** Imagen que se puede ampliar en un diálogo. */
export interface ZoomImage {
  src: string;
  label: string;
}

export interface Screenshot extends ZoomImage {
  width: number;
  height: number;
}

export interface PersonLink {
  type: 'github' | 'linkedin' | 'web' | 'instagram';
  url: string;
}

/** Persona que participó en un proyecto. Sin `photo` se muestran sus iniciales. */
export interface Collaborator {
  name: string;
  /** Carrera o rol, debajo del nombre. */
  role?: string;
  photo?: string;
  links: readonly PersonLink[];
}

/** Proyecto personal: tarjeta en "Otros proyectos" con sus detalles en un diálogo. */
export interface SideProject {
  id: string;
  name: string;
  kind: string;
  description: string;
  url: string;
  technologies: readonly Skill[];
  features: readonly IconText[];
  screens: readonly Screenshot[];
  /** Posiciones en `screens` de las tres pantallas de la portada: izquierda, centro, derecha. */
  cover: readonly [number, number, number];
  /** Quienes trabajaron en el proyecto además de mí; vacío si lo hice solo. */
  collaborators: readonly Collaborator[];
}

/** Tema que se elige en el primer paso del contacto; `starter` es el mensaje inicial. */
export interface ContactTopic {
  id: string;
  icon: string;
  title: string;
  hint: string;
  starter: string;
}

export interface ContactMessage {
  name: string;
  email: string;
  message: string;
  /** Tema elegido; va en el asunto del correo. */
  topic?: string;
}
