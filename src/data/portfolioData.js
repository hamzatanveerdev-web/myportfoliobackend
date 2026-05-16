import mycv from "../assets/Hamza_FullStackDeveloper_CV.pdf";
import mypic from "../assets/mycvimg.png";
import urlshort from "../assets/url.png";
import fintrack from "../assets/fintrack.png";
import portfolio from "../assets/portfolio.png";
// Portfolio data - Replace with your actual information
export const portfolioData = {
  // Personal Information
  name: "Hamza Tanveer",
  title: "Frontend & Backend Developer",
  intro: "Full Stack Developer focused on creating modern, responsive, and user-friendly web applications. I specialize in React.js, Node.js, Express.js, MongoDB, Tailwind CSS, and frontend animations.",
  
  // Social Links
  social: {
    github: "https://github.com/hamzatanveerdev-web",
    linkedin: "https://www.linkedin.com/in/hamzatanveer03/",
    email: "hamza.tanveer.dev@gmail.com",
    phone: "+92 313 9246274",
    location: "Rawalpindi 6th Road D Block satellite town"
  },
  
  // Stats
  stats: {
    projects: 3,
    technologies: 5,
    experience: "1+ Years"
  },
  
  // Skills
  skills: {
    frontend: [
      { name: "React JS", level: 90 },
      { name: "HTML", level: 90 },
      { name: "CSS", level: 80 },
      { name: "Tailwind CSS", level: 70 },
      { name: "JavaScript", level: 65 }
    ],
    backend: [
      { name: "Node.js", level: 80 },
      { name: "Express.js", level: 80 },
      { name: "MongoDB", level: 75 }
    ],
    other: [
      { name: "Git & GitHub", level: 90 },
      { name: "REST APIs", level: 85 },
      { name: "Responsive Design", level: 95 }
    ]
  },
  
  // Education
  education: [
      {
      degree: "ICS",
      university: "Paragon Science College",
      year: "2022",
      description: ""
    },
    {
      degree: "Bachelor of Science in Software Engineering",
      university: "Barani Institute of  Information Technology",
      year: "2023 - 2027",
      description: "final year "
    }
  
  ],
  
  // Projects
  projects: [
    {
      id: 1,
      title: "Fin Tracker",
      description: "A comprehensive financial tracking application that helps users manage their expenses and income.",
      technologies: ["React", "Node.js", "MongoDB", "Express"],
      image:fintrack,
      demo: "https://fin-track-com.vercel.app/",
      github: "https://github.com/hamzatanveerdev-web/expense-tracker"
    },
    {
      id: 2,
      title: "Url Shortener",
      description: "A URL shortening service that converts long URLs into shorter, more manageable links.",
      technologies: ["React", "Node.js", "MongoDB"],
      image: urlshort,
      demo: "https://urlshort0322.vercel.app/",
      github: "https://github.com/hamzatanveerdev-web/urlshort"
    },
    {
      id: 3,
      title: "Portfolio Website",
      description: "A modern, responsive personal portfolio website with smooth animations and glassmorphism design.",
      technologies: ["React", "Tailwind CSS", "Framer Motion"],
      image: portfolio,
      demo: "#",
      github: "#"
    },
    {
      id: 4,
      title: "Task Management App",
      description: "A collaborative task management application with real-time updates, team features, and progress tracking.",
      technologies: ["React", "Node.js", "Socket.io", "MongoDB"],
      image: "https://via.placeholder.com/600x400/8b5cf6/ffffff?text=Task+Manager",
      demo: "#",
      github: "#"
    }
  ],
  
  // CV
  cv: {
    preview: mypic,
    download: mycv
  }
};
