export interface Service {
  id: string;
  title: string;
  category: "能量" | "身体" | "心灵" | "Reiki" | "Cartas" | "Espiritual" | "Limpeza" | "Massagem" | "Access"; // Let's use clean category types
  categoryLabel: string;
  description: string;
  duration?: string;
  iconName: string; // Lucide icon name to be rendered dynamically
}

export interface ReikiLevel {
  id: string;
  level: string;
  title: string;
  tagline: string;
  description: string;
  duration: string;
  syllabus: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  initials: string;
}

export interface Benefit {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Differentiator {
  id: string;
  title: string;
  description: string;
  iconName: string;
}
