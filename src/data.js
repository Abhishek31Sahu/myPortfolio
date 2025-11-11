export const SITE = {
  name: "Abhishek Sahu",
  title: "Aspiring Software Development Engineer • Full-Stack Developer",
  email: "abhisheksahu31102006@gmail.com",
  phone: "+91 9264956291",
  github: "https://github.com/Abhishek31Sahu",
  linkedin: "https://www.linkedin.com/in/abhishek-sahu-7b6b47311/",
  resume: "/AbhishekResume.pdf",
};

export const SKILLS = [
  { name: "React.js", level: 90 },
  { name: "Node.js", level: 85 },
  { name: "Express.js", level: 85 },
  { name: "MongoDB", level: 80 },
  { name: "Tailwind CSS", level: 88 },
  { name: "Material UI", level: 75 },
  { name: "Java, C, Python", level: 70 },
  { name: "Docker, Postman", level: 68 },
  { name: "FHIR / HAPI FHIR", level: 60 },
];

export const PROJECTS = [
  {
    name: "WanderLust",
    tagline: "Full-Stack Travel Booking Platform",
    desc: `A production-ready Airbnb-style web app that lets users search, list, and book stays worldwide.
           • Designed authentication and authorization using JWT & bcrypt. 
           • Implemented CRUD for listings and reviews with optimized MongoDB indexing.
           • Integrated MapBox for interactive map search and geocoding.
           • Deployed on Render with persistent Atlas cluster.`,
    impact: "Handled 2 K+ listings and 10 K+ map queries in testing.",
    tech: ["Node.js", "Express", "MongoDB", "EJS", "MapBox API"],
    link: "https://wanderlust-1-ep75.onrender.com",
  },
  {
    name: "Carbon Companion",
    tagline: "Sustainability Tracker for Eco-conscious Users",
    desc: `Tracks daily commute, diet, and energy habits to estimate CO₂ emissions.
           • Built REST APIs for activity logging and analytics dashboards.
           • Integrated Climatiq & Rapid APIs for accurate emission factors.
           • Visualized trends with React-Chart.js for 30-day insights.`,
    impact: "Encouraged 30 % reduction in footprint among test users.",
    tech: [
      "MongoDB",
      "Express",
      "React",
      "Node.js",
      "Climatiq API",
      "Chart.js",
    ],
    link: "https://github.com/Abhishek31Sahu/Carbon-Companion.git",
  },
  {
    name: "FHIR Concept Mapper",
    tagline: "Healthcare Data Interoperability Tool",
    desc: `Maps NAMASTE medical codes to ICD-11 using HAPI FHIR standards.<br/>
           • Engineered bi-directional mapping pipeline with validation layer.<br/>
           • Implemented ConceptMap resources and Mongo persistence.
           • Delivered consistent 100 % schema compliance in test suite.`,
    impact: "Streamlined interoperability for 2 hospital data pilots.",
    tech: ["Node.js", "Express", "MongoDB", "FHIR", "HAPI FHIR"],
    link: "https://github.com/Abhishek31Sahu/fhir-concept-mapper-.git",
  },
  {
    name: "Check Weather",
    tagline: "Real-time Weather App",
    desc: `Lightweight React app using OpenWeatherMap API.
           • Provides hourly & 5-day forecasts with dynamic backgrounds.
           • Implemented offline caching with localStorage.`,
    impact: "500 + daily API calls without rate-limit issues.",
    tech: ["React", "OpenWeatherMap API", "Tailwind"],
    link: "https://github.com/Abhishek31Sahu/Check-Weather.git",
  },
];

export const EDUCATION = {
  degree: "B.Tech, Computer Science & Engineering",
  college: "Pranveer Singh Institute of Technology",
  cgpa: "8.0 | 2028",
  xii: "XII (CBSE) — 85.4% | 2024",
  x: "X (CBSE) — 94.6% | 2022",
};
