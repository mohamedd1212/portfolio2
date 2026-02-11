
import React from 'react';
import { Project, Skill } from './types';

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "E-commerce Platform",
    description: "A premium shopping experience with real-time cart updates, category filtering, and a sleek checkout flow.",
    tech: ["React", "Tailwind CSS", "Context API"],
    image: "https://picsum.photos/seed/shop/800/500",
    demoUrl: "#",
    repoUrl: "#"
  },
  {
    id: 2,
    title: "Real Estate Listing App",
    description: "Modern property discovery app featuring dynamic search, map integration, and responsive layout for all devices.",
    tech: ["React", "JavaScript", "Google Maps API"],
    image: "https://picsum.photos/seed/estate/800/500",
    demoUrl: "#",
    repoUrl: "#"
  },
  {
    id: 3,
    title: "Personal Brand Portfolio",
    description: "High-performance portfolio website with smooth transitions, interactive UI elements, and glassmorphism design.",
    tech: ["React", "Framer Motion", "Tailwind CSS"],
    image: "https://picsum.photos/seed/folio/800/500",
    demoUrl: "#",
    repoUrl: "#"
  }
];

export const SKILLS: Skill[] = [
  { name: "HTML", percentage: 95, icon: "📄" },
  { name: "CSS", percentage: 90, icon: "🎨" },
  { name: "JavaScript", percentage: 85, icon: "⚡" },
  { name: "React", percentage: 80, icon: "⚛️" },
  { name: "Git & GitHub", percentage: 85, icon: "📦" },
  { name: "Responsive Design", percentage: 95, icon: "📱" }
];
