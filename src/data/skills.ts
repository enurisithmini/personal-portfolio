
import {
  Code2,
  Monitor,
  Server,
  Smartphone,
  Database,
  Terminal,
  BrainCircuit,
  Palette,
} from "lucide-react";

import type { SkillCategory } from "../types/skill";

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    description: "Core programming and problem-solving.",
    icon: Code2,
    skills: [
      { name: "Java", iconSlug: "java" },
      { name: "C++", iconSlug: "cplusplus" },
      { name: "Python", iconSlug: "python" },
      { name: "JavaScript", iconSlug: "javascript" },
      { name: "TypeScript", iconSlug: "typescript" },
      { name: "Kotlin", iconSlug: "kotlin" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    description: "Responsive and interactive interfaces.",
    icon: Monitor,
    skills: [
      { name: "React", iconSlug: "react" },
      { name: "HTML5", iconSlug: "html5" },
      { name: "CSS3", iconSlug: "css3" },
      { name: "Tailwind CSS", iconSlug: "tailwindcss" },
      { name: "Vite", iconSlug: "vite" },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    description: "APIs and server-side applications.",
    icon: Server,
    skills: [
      { name: "Spring Boot", iconSlug: "springboot" },
      { name: "REST APIs" },
      { name: "Spring Data JPA" },
    ],
  },
  {
    id: "mobile",
    title: "Mobile Development",
    description: "Native Android applications.",
    icon: Smartphone,
    skills: [
      { name: "Android", iconSlug: "android" },
      {
        name: "Jetpack Compose",
        iconSlug: "jetpackcompose",
      },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    description: "Data storage and management.",
    icon: Database,
    skills: [
      { name: "MySQL", iconSlug: "mysql" },
      { name: "PostgreSQL", iconSlug: "postgresql" },
      { name: "Firebase", iconSlug: "firebase" },
    ],
  },
  {
    id: "tools",
    title: "Developer Tools",
    description: "Development and collaboration workflows.",
    icon: Terminal,
    skills: [
      { name: "Git", iconSlug: "git" },
      { name: "GitHub", iconSlug: "github" },
      { name: "Docker", iconSlug: "docker" },
      { name: "Postman", iconSlug: "postman" },
      { name: "Maven", iconSlug: "maven" },
    ],
  },
  {
    id: "ai",
    title: "AI & Machine Learning",
    description: "Data analysis and applied ML foundations.",
    icon: BrainCircuit,
    skills: [
      { name: "NumPy", iconSlug: "numpy" },
      { name: "Pandas", iconSlug: "pandas" },
      { name: "Scikit-learn", iconSlug: "scikitlearn" },
    ],
  },
  {
    id: "design",
    title: "Design & Creativity",
    description: "User-centered digital experiences.",
    icon: Palette,
    skills: [
      { name: "Figma", iconSlug: "figma" },
      { name: "UI/UX Fundamentals" },
      { name: "Responsive Design" },
    ],
  },
];

export const currentlyLearning = [
  "Microservices Architecture",
  "Agentic AI",
  "LLM APIs",
  "RAG",
  "LlamaIndex",
  "Streamlit",
  "Advanced C++",
  "Design Patterns",
];
