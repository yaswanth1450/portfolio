/* ==========================================================================
   PORTFOLIO CONFIGURATION
   Structured from Lebaku Yaswanth Reddy's resume.
   ========================================================================== */

window.PORTFOLIO_CONFIG = {
  monogram: "LYR",
  name: "Lebaku Yaswanth Reddy",
  shortName: "Yaswanth Reddy",
  role: "Computer Science Graduate · Python, Django & AI/ML Developer",
  availability: "Open to Full-Time & AI/Software Roles",
  bio: "Computer Science graduate skilled in Python, Django, FastAPI, SQL/MySQL, HTML, and CSS, with a strong focus on Artificial Intelligence, Machine Learning, and Generative AI. Published IEEE ICMLAS-2026 researcher passionate about building data-driven solutions and scalable web applications.",
  email: "yaswanthlebaku@gmail.com",
  phone: "+91 8978794506",
  location: "India",
  githubUrl: "https://github.com/yaswanth1450",
  heroImage: "assets/hero-visual.png",

  highlights: [
    { value: "8.61", label: "B.Tech CSE CGPA" },
    { value: "97%", label: "Video Deepfake Accuracy" },
    { value: "IEEE", label: "ICMLAS-2026 Published" }
  ],

  socials: [
    { label: "GitHub", handle: "github.com/yaswanth1450", url: "https://github.com/yaswanth1450" },
    { label: "IEEE Xplore", handle: "ICMLAS-2026 Paper", url: "https://ieeexplore.ieee.org/document/11483887" },
    { label: "Email", handle: "yaswanthlebaku@gmail.com", url: "mailto:yaswanthlebaku@gmail.com" },
    { label: "Phone", handle: "+91 8978794506", url: "tel:+918978794506" }
  ],

  projects: [
    {
      id: "01",
      title: "Deepfake Detection System (Video & Image)",
      category: "AI & Media Forensics",
      image: "assets/project-deepfake.png",
      imageAlt: "AI Deepfake Detection and Spectral-Spatial Media Forensics visualization",
      description:
        "Developed an AI-based forensic system to detect manipulated and AI-generated videos and images. Collected, cleaned, and preprocessed datasets containing real and deepfake media.",
      metrics: ["95.6% Image Detection Accuracy", "97.0% Video Detection Accuracy"],
      tags: ["ai-ml", "python", "django"],
      stack: ["Python", "Django", "HTML", "CSS", "Deep Learning"],
      repo: "https://github.com/yaswanth1450",
      paper: "https://ieeexplore.ieee.org/document/11483887"
    },
    {
      id: "02",
      title: "E-Learning Website",
      category: "Full-Stack Web Application",
      image: "assets/project-elearning.png",
      imageAlt: "Modern E-Learning Web Platform interface illustration",
      description:
        "Developed a user-friendly e-learning web platform enabling students to access courses and structured learning materials online, complete with course management and content organization features.",
      metrics: ["Course Management", "Structured Content Delivery"],
      tags: ["web", "python", "django"],
      stack: ["Python", "Django", "HTML", "CSS", "SQL"],
      repo: "https://github.com/yaswanth1450",
      paper: ""
    }
  ],

  skills: [
    {
      category: "Programming Languages",
      icon: "code",
      items: ["Python", "SQL", "JavaScript"]
    },
    {
      category: "Frameworks & APIs",
      icon: "layers",
      items: ["Django", "FastAPI"]
    },
    {
      category: "Databases & Web",
      icon: "database",
      items: ["MySQL", "SQL", "HTML5", "CSS3", "Responsive Design"]
    },
    {
      category: "AI, ML & Core CS",
      icon: "cpu",
      items: ["Artificial Intelligence", "Machine Learning", "Generative AI", "Data Structures & Algorithms"]
    }
  ],

  experience: [
    {
      type: "Internship",
      period: "July 2023",
      role: "Web Development Intern",
      org: "Kaashiv InfoTech",
      highlights: [
        "Developed responsive web pages using HTML, CSS, and JavaScript.",
        "Designed and implemented clean, user-friendly website layouts.",
        "Improved website responsiveness and compatibility across different devices."
      ]
    }
  ],

  education: [
    {
      degree: "Bachelor of Technology (B.Tech)",
      field: "Computer Science and Engineering",
      period: "August 2022 – May 2026",
      score: "CGPA: 8.61"
    }
  ],

  achievements: [
    {
      badge: "IEEE Publication · 2026",
      title: "Hybrid-Forensics: A Dual-Stream Deepfake Detection Framework via Spectral-Spatial DenseNet and Temporal ResNeXt-LSTM",
      description: "Peer-reviewed research paper published in IEEE ICMLAS-2026.",
      linkLabel: "Read on IEEE Xplore",
      linkUrl: "https://ieeexplore.ieee.org/document/11483887"
    },
    {
      badge: "NASSCOM Gold Category",
      title: "Python Full Stack with DSA and Generative AI",
      description: "Awarded Gold Category Certification after scoring 89% in the technical assessment.",
      linkLabel: "Score: 89%",
      linkUrl: ""
    }
  ]
};
