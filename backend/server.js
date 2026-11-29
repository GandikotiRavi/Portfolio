const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const profile = {
  name: "Gandikota Ravi Chandra",
  headline: "Full Stack Engineer | Cloud Computing | Seeking System Engineer @ Qualcomm",
  about: "Final-year B.E. Computer Science and Engineering student specializing in Cloud Computing, with skills in Python, Java, C/C++ and SQL. Strong foundation in data structures, algorithms and object-oriented programming, with hands-on experience in software development, machine learning and REST APIs. Seeking an entry-level System Engineer role at Qualcomm.",
  education: [
    {
      degree: "Bachelor of Engineering (B.E.)",
      field: "Computer Science and Engineering (Cloud Computing)",
      institution: "R.M.K. College of Engineering and Technology (RMKCET)",
      location: "Chennai, Tamil Nadu, India",
      period: "2023 - 2027",
      score: "CGPA: 7.41 / 10.0",
      status: "Graduating 2027"
    },
    {
      degree: "Higher Secondary / Intermediate (Class XII)",
      field: "MPC (Mathematics, Physics & Chemistry)",
      institution: "Narayana Junior College",
      location: "Nellore, Andhra Pradesh",
      period: "2021 - 2023",
      score: "Marks: 91%",
      status: "First Class with Distinction (91%)"
    },
    {
      degree: "Secondary School Certificate (10th Standard / Class X)",
      field: "General Academic Curriculum",
      institution: "Narayana High School",
      location: "Nellore, Andhra Pradesh",
      period: "2020 - 2021",
      score: "Marks: 98%",
      status: "Outstanding Academic Excellence (98%)"
    }
  ],
  experience: [
    {
      role: "Full Stack Development Intern",
      company: "Thiranex",
      period: "Jun 2025 – Jul 2025",
      highlights: [
        "Developed front-end and back-end features using JavaScript frameworks and APIs; collaborated on building and testing software components.",
        "Built and deployed a full-stack Task Management Application using React.js, Node.js, Express.js, and MongoDB.",
        "Centralized dashboard enabling users to create, assign, and track tasks with secure authentication and real-time status updates."
      ]
    },
    {
      role: "Web Development Intern",
      company: "StaxTech",
      period: "Jul 2024 – Aug 2024",
      highlights: [
        "Built responsive interfaces using HTML, CSS and JavaScript and worked with the team to understand project requirements.",
        "Developed a responsive e-commerce website using HTML, CSS, and JavaScript, including product listings and persistent cart storage via localStorage.",
        "Built an interactive quiz game with real-time countdown timer, dynamic questions, and scoring logic."
      ]
    }
  ],
  certificationsAndAchievements: [
    {
      title: "Microsoft Certified: SQL AI Developer Associate",
      issuer: "Microsoft",
      type: "Certification"
    },
    {
      title: "Oracle Cloud Infrastructure Certified AI Foundations Associate",
      issuer: "Oracle",
      type: "Certification"
    },
    {
      title: "AWS Cloud Practitioner Essentials",
      issuer: "Amazon Web Services (AWS)",
      type: "Training"
    },
    {
      title: "IBM Db2Hack 2026 – Agentic AI Organ Transplant Coordination Prototype",
      issuer: "IBM",
      type: "Hackathon Achievement"
    }
  ],
  skills: {
    programmingLanguages: ["Python", "Java", "C", "C++", "JavaScript", "SQL"],
    computerScience: ["Data Structures and Algorithms", "OOP", "SDLC", "Problem Solving"],
    toolsAndTechnologies: ["Git", "GitHub", "FastAPI", "Pandas", "NumPy", "Scikit-learn", "REST APIs"],
    databasesAndCloud: ["SQL", "MongoDB", "Cloud Computing Fundamentals"]
  },
  contact: {
    phone: "+91 8522093987",
    email: "gandikotiravi649@gmail.com",
    collegeEmail: "gandcs048@rmkcet.ac.in",
    github: "https://github.com/GandikotiRavi",
    linkedin: "https://www.linkedin.com/in/gandikotaravi/",
    location: "Nellore, Andhra Pradesh / Chennai, India",
    resumeUrl: "https://drive.google.com/file/d/1GDDbwmtEYz0ow_tuL0toMteHEJgGu0vM/view?usp=sharing"
  }
};

const projects = [
  {
    id: 1,
    title: "TransplantIQ – AI Living Liver Donor Risk Assessment",
    category: "healthcare",
    badge: "Final-Year Project • IBM Db2Hack 2026",
    icon: "🫀",
    bannerStyle: "background: linear-gradient(135deg, rgba(239, 68, 68, 0.35), rgba(249, 115, 22, 0.4));",
    description: "Developed a Python-based risk classification system using Random Forest and XGBoost, with SHAP-based model explainability. Trained and validated models on 50,000 synthetic records with 51 clinical features using Pandas, NumPy and Scikit-learn; integrated FastAPI and React.",
    technologies: ["Python", "FastAPI", "React.js", "Random Forest", "XGBoost", "SHAP", "Scikit-learn", "Pandas", "NumPy", "REST APIs"],
    githubUrl: "https://github.com/GandikotiRavi/TransplantIQ",
    liveUrl: "#",
    featured: true
  },
  {
    id: 2,
    title: "Smart Hostel Management System",
    category: "management",
    badge: "Management System",
    icon: "🏢",
    bannerStyle: "background: linear-gradient(135deg, rgba(245, 158, 11, 0.35), rgba(239, 68, 68, 0.4));",
    description: "An end-to-end residential accommodation platform designed for college campuses and hostels. Automates room allocation, resident onboarding, leave application approvals, maintenance complaint ticketing, and real-time room occupancy analytics.",
    technologies: ["JavaScript (ES6+)", "Node.js", "Express.js", "Database CRUD", "CSS3 Flexbox", "REST APIs"],
    githubUrl: "https://github.com/GandikotiRavi/Hostel-Management-System",
    liveUrl: "#",
    featured: true
  },
  {
    id: 3,
    title: "Academic Student Management System",
    category: "management",
    badge: "EdTech & Management",
    icon: "🎓",
    bannerStyle: "background: linear-gradient(135deg, rgba(16, 185, 129, 0.35), rgba(6, 182, 212, 0.4));",
    description: "A centralized academic administration platform for educational institutions to manage complete student lifecycle records: course enrollment, semester attendance monitoring, internal assessment grading, and automated report card generation.",
    technologies: ["JavaScript", "Node.js", "Express.js", "REST APIs", "Database Management", "UI Dashboards"],
    githubUrl: "https://github.com/GandikotiRavi",
    liveUrl: "#",
    featured: true
  },
  {
    id: 4,
    title: "Task Management Application (TaskFlow)",
    category: "webapps",
    badge: "Full Stack & Productivity",
    icon: "📝",
    bannerStyle: "background: linear-gradient(135deg, rgba(99, 102, 241, 0.25), rgba(168, 85, 247, 0.3));",
    description: "A comprehensive full-stack task management application enabling users to organize goals, categorize tasks by priority, update completion status, track deadlines, and persist records with secure authentication and real-time status updates.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "JavaScript", "REST APIs"],
    githubUrl: "https://github.com/GandikotiRavi/Task-Management-Application",
    liveUrl: "#",
    featured: true
  },
  {
    id: 5,
    title: "Personal Portfolio Website",
    category: "webapps",
    badge: "Portfolio & Web App",
    icon: "🌐",
    bannerStyle: "background: linear-gradient(135deg, rgba(6, 182, 212, 0.25), rgba(99, 102, 241, 0.35));",
    description: "A modern, responsive full-stack developer portfolio featuring glassmorphic design, dynamic REST API backend integration, custom dark/light theme switching, and interactive project showcases.",
    technologies: ["HTML5", "CSS3 / Modern CSS", "JavaScript (ES6+)", "Node.js", "Express.js", "REST APIs"],
    githubUrl: "https://github.com/GandikotiRavi/Portfolio",
    liveUrl: "#",
    featured: true
  }
];

app.get('/api/profile', (req, res) => {
  res.json(profile);
});

app.get('/api/projects', (req, res) => {
  res.json(projects);
});

app.get('/api/certifications', (req, res) => {
  res.json(profile.certificationsAndAchievements);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend server active on http://localhost:${PORT}`);
});
