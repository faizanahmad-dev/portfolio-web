// Projects data - Update with your actual projects
export const projectsData = [
  {
    id: 1,
    title: "Modern E-Commerce Platform",
    shortDescription: "Full-stack e-commerce solution with modern UI and payment processing",
    fullDescription: "A complete e-commerce platform built with modern technologies featuring user authentication, product management, shopping cart, checkout process, and payment integration with Stripe. Includes admin dashboard for inventory management and order processing.",
    category: "fullstack",
    status: "completed",
    featured: true, // Featured projects can be highlighted
    technologies: ["React", "Node.js", "MongoDB", "Express", "Stripe", "JWT"],
    features: [
      "User authentication & authorization",
      "Product catalog with search and filters",
      "Shopping cart & wishlist functionality",
      "Secure checkout with Stripe payment processing",
      "Order management system",
      "Admin dashboard for inventory and orders",
      "Responsive design for all devices"
    ],
    challenges: [
      "Implementing secure payment processing",
      "Managing real-time inventory updates", 
      "Optimizing performance for large product catalogs"
    ],
    solutions: [
      "Integrated Stripe with webhook verification",
      "Used Redis for caching and real-time updates",
      "Implemented virtual scrolling for product lists"
    ],
    image: "/images/projects/ecommerce-main.jpg", // Main project image
    images: [ // Additional project images for gallery
      "/images/projects/ecommerce-1.jpg",
      "/images/projects/ecommerce-2.jpg", 
      "/images/projects/ecommerce-3.jpg"
    ],
    demoUrl: "https://ecommerce-demo.alexdev.com", // Live demo URL
    githubUrl: "https://github.com/alexdev/ecommerce-platform", // GitHub URL
    startDate: "2023-01-15",
    endDate: "2023-06-20",
    client: "Fashion Retail Co." // Optional client name
  },
  {
    id: 2,
    title: "Task Management App",
    shortDescription: "Collaborative project management tool with real-time updates",
    fullDescription: "A Kanban-style task management application that enables teams to collaborate effectively. Features real-time updates, drag-and-drop functionality, file attachments, and team communication tools.",
    category: "web",
    status: "completed", 
    featured: true,
    technologies: ["React", "TypeScript", "Socket.io", "PostgreSQL", "Node.js"],
    features: [
      "Real-time collaboration",
      "Drag-and-drop task management", 
      "File attachments and comments",
      "Team notifications",
      "Progress tracking and analytics"
    ],
    image: "/images/projects/taskapp-main.jpg",
    demoUrl: "https://taskapp.alexdev.com",
    githubUrl: "https://github.com/alexdev/task-management",
    startDate: "2023-03-01",
    endDate: "2023-05-15"
  }
  // Add more projects as needed
]

// Project categories for filtering
export const projectCategories = [
  { id: 'all', name: 'All Projects', count: projectsData.length },
  { id: 'web', name: 'Web Applications', count: projectsData.filter(p => p.category === 'web').length },
  { id: 'mobile', name: 'Mobile Apps', count: projectsData.filter(p => p.category === 'mobile').length },
  { id: 'fullstack', name: 'Full Stack', count: projectsData.filter(p => p.category === 'fullstack').length },
  { id: 'opensource', name: 'Open Source', count: projectsData.filter(p => p.category === 'opensource').length }
]