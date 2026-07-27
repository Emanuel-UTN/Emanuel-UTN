import { type ReactNode } from "react";
// Importamos los íconos oficiales desde react-icons
import { 
  SiHtml5, SiCss, SiJavascript, SiTypescript, 
  SiCplusplus, SiSharp, SiPython, SiReact, 
  SiVite, SiSpring, SiDjango, SiNodedotjs, SiExpress,
  SiUnity
} from "react-icons/si";
import { FaJava, FaDatabase } from "react-icons/fa";

export interface TechConfig {
  name: string;
  colorClass: string;
  icon: ReactNode;
}

export const techDictionary: Record<string, TechConfig> = {
  // === FRONTEND ===
  HTML5: {
    name: "HTML5",
    colorClass: "bg-orange-50 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400 border-orange-200 dark:border-orange-800",
    icon: <SiHtml5 />
  },
  CSS: {
    name: "CSS",
    colorClass: "bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 border-blue-200 dark:border-blue-800",
    icon: <SiCss />
  },
  JavaScript: {
    name: "JavaScript",
    colorClass: "bg-yellow-50 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800",
    icon: <SiJavascript />
  },
  TypeScript: {
    name: "TypeScript",
    colorClass: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 border-blue-300 dark:border-blue-700",
    icon: <SiTypescript />
  },
  
  // === BACKEND ===
  "C++": {
    name: "C++",
    colorClass: "bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400 border-indigo-200 dark:border-indigo-800",
    icon: <SiCplusplus />
  },
  "C#": {
    name: "C#",
    colorClass: "bg-purple-50 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400 border-purple-200 dark:border-purple-800",
    icon: <SiSharp />
  },
  Java: {
    name: "Java",
    colorClass: "bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-400 border-red-200 dark:border-red-800",
    icon: <FaJava />
  },
  Python: {
    name: "Python",
    colorClass: "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800",
    icon: <SiPython />
  },
  SQL: {
    name: "SQL",
    colorClass: "bg-sky-50 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400 border-sky-200 dark:border-sky-800",
    icon: <FaDatabase /> 
  },
  
  // === FRAMEWORKS ===
  React: {
    name: "React",
    colorClass: "bg-cyan-50 text-cyan-600 dark:bg-cyan-900/30 dark:text-cyan-400 border-cyan-200 dark:border-cyan-800",
    icon: <SiReact />
  },
  Vite: {
    name: "Vite",
    colorClass: "bg-purple-50 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400 border-purple-200 dark:border-purple-800",
    icon: <SiVite />
  },
  Spring: {
    name: "Spring",
    colorClass: "bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-400 border-green-200 dark:border-green-800",
    icon: <SiSpring />
  },
  DJango: {
    name: "Django",
    colorClass: "bg-emerald-50 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-500 border-emerald-300 dark:border-emerald-700",
    icon: <SiDjango />
  },
  "Node.js": {
    name: "Node.js",
    colorClass: "bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-400 border-green-200 dark:border-green-800",
    icon: <SiNodedotjs />
  },
  "Express.js": {
    name: "Express.js",
    colorClass: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200 border-gray-300 dark:border-gray-600",
    icon: <SiExpress />
  },
  // === GAME ENGINES / HERRAMIENTAS ===
  Unity: {
    name: "Unity",
    colorClass: "bg-slate-50 text-slate-700 dark:bg-slate-900/30 dark:text-slate-400 border-slate-200 dark:border-slate-800",
    icon: <SiUnity />
  }
};

export const skillsData = {
  front: ["HTML5", "CSS", "JavaScript", "TypeScript"],
  back: ["C++", "C#", "Java", "Python", "SQL"],
  frameworks: ["React", "Vite", "Spring", "DJango", "Node.js", "Express.js"],
};

export const getTechBadge = (techName: string): TechConfig => {
  return techDictionary[techName] || { 
    name: techName, 
    colorClass: "bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 border-blue-200 dark:border-blue-800", 
    icon: null 
  };
};