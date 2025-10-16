// Skills data - Update with your skills and proficiency levels
export const skillsData = [
  {
    id: 1,
    name: "React",
    level: 90, // Proficiency level out of 100
    category: "frontend",
    experience: "4+ years building complex applications with React ecosystem",
    description: "Modern React with hooks, context, and state management",
    tags: ["Hooks", "Context", "Redux", "Next.js", "Testing"],
    icon: "⚛️",
    color: "#61DAFB",
    projects: 15 // Number of projects using this skill
  },
  {
    id: 2,
    name: "TypeScript",
    level: 85,
    category: "frontend", 
    experience: "3 years of type-safe JavaScript development",
    description: "Strong typing for scalable applications",
    tags: ["Types", "Interfaces", "Generics", "Config"],
    icon: "📘",
    color: "#3178C6",
    projects: 12
  },
  {
    id: 3,
    name: "Node.js",
    level: 85,
    category: "backend",
    experience: "3+ years of backend development and API design", 
    description: "Server-side JavaScript runtime",
    tags: ["Express", "REST APIs", "WebSockets", "Authentication"],
    icon: "🟢",
    color: "#339933",
    projects: 10
  },
  {
    id: 4,
    name: "Python",
    level: 80,
    category: "backend",
    experience: "2 years of Python development for web and data",
    description: "Versatile programming for various applications",
    tags: ["Django", "Flask", "Data Analysis", "Automation"],
    icon: "🐍",
    color: "#3776AB",
    projects: 8
  }
  // Add more skills as needed
]

// Skill categories for filtering
export const skillCategories = [
  { id: 'all', name: 'All Skills', count: skillsData.length },
  { id: 'frontend', name: 'Frontend', count: skillsData.filter(s => s.category === 'frontend').length },
  { id: 'backend', name: 'Backend', count: skillsData.filter(s => s.category === 'backend').length },
  { id: 'tools', name: 'Tools', count: skillsData.filter(s => s.category === 'tools').length },
  { id: 'soft', name: 'Soft Skills', count: skillsData.filter(s => s.category === 'soft').length }
]