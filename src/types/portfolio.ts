export interface Experience {
  organisation: string;
  role: string;
}
export interface Project {
  name: string;
  features: readonly string[];
}
export interface SkillGroup {
  category: string;
  skills: readonly string[];
}
