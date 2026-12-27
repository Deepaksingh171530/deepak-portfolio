/* ==========================================================================
   Portfolio Content File (Single Source of Truth)
   Edit your details, projects, skills, and certifications right here!
   Save the file and refresh your browser (or use VS Code Live Server).
   ========================================================================== */

const PORTFOLIO_DATA = {
  profile: {
    name: "Deepak Kumar",
    email: "ddeeppaakk2004@gmail.com",
    phone: "+91 9334233368",
    whatsapp: "919334233368",
    whatsappMessage: "Hi Deepak, I visited your portfolio and would like to connect.",
    linkedin: "https://www.linkedin.com/in/softwareengineerdeepakkumar",
    roles: [
      "Aspiring Software Developer",
      "B.Tech CSE Undergraduate",
      "Full-Stack Web Learner",
      "DSA & Problem Solver"
    ],
    summary: `I am a Computer Science and Engineering student at Bihar Engineering University with a deep interest in building scalable, data-driven solutions. My academic journey has been defined by a strong focus on core CS fundamentals, including Database Management Systems (DBMS), Automata Theory, and Machine Learning.

Beyond the classroom, I am committed to continuous learning and industry application. I have earned an Elite NPTEL certification in DBMS from IIT Kharagpur and completed the Deloitte Cyber Job Simulation, which sharpened my understanding of real-world technical workflows and security.

I pride myself on being a disciplined professional. My background in administrative and public service roles has equipped me with a strong sense of responsibility, organizational skills, and the ability to work under pressure—traits I bring to every engineering project.

Technical Toolkit:
• Languages: Python, Java, C++, SQL
• Specializations: DBMS, Machine Learning, Theory of Computation
• Tools: Git, VS Code, Linux

I am currently looking for internship or entry-level software engineering roles where I can contribute to meaningful projects. Let’s connect!`
  },

  softSkills: [
    "Analytical Thinking",
    "Team Collaboration",
    "Clear Communication",
    "Quick Learner",
    "Time Management"
  ],

  education: [
    {
      period: "2023 – 2027",
      degree: "B.Tech in Computer Science & Engineering",
      institution: "Govt. Engineering College, Sheikhpura • Bihar Engineering University (BEU)",
      score: "CGPA: 7.63 / 10"
    },
    {
      period: "2020 – 2022",
      degree: "Higher Secondary (Class XII – CBSE)",
      institution: "St. Paul Public School, Teghra",
      score: "Percentage: 71.6%"
    }
  ],

  skills: [
    {
      category: "languages",
      icon: "{ }",
      title: "Languages & Scripting",
      description: "Core programming and scripting languages used for problem solving and web development.",
      items: ["C", "C++", "Python", "JavaScript"]
    },
    {
      category: "core",
      icon: "CS",
      title: "Core CS Fundamentals",
      description: "Academic foundations supporting efficient software design and systems thinking.",
      items: [
        "Data Structures & Algorithms (DSA)",
        "Operating Systems",
        "Computer Networks",
        "Compiler Design",
        "Computer Organization & Architecture (COA)",
        "DBMS"
      ]
    },
    {
      category: "web",
      icon: "</>",
      title: "Frontend & Database",
      description: "Building responsive interfaces and structured relational data workflows.",
      items: ["HTML5", "CSS3", "Responsive Web Design", "MySQL"]
    },
    {
      category: "tools",
      icon: "AI",
      title: "Tools & AI Workflows",
      description: "Daily engineering utilities for version control, editing, and AI-assisted productivity.",
      items: ["Git", "GitHub", "VS Code", "MS Office", "LLM Prompting"]
    }
  ],

  projects: [
    {
      id: "student-job-portal",
      category: "fullstack",
      categoryLabel: "Full-Stack",
      title: "Student & Job Portal Responsive Web Application",
      summary:
        "A responsive web-based management system engineered to organize student records and streamline real-time information delivery.",
      highlights: [
        "Engineered a responsive web-based management system to organize student records and streamline information delivery.",
        "Implemented dedicated modules for latest government vacancies, exam results, admit cards, and informational blog updates.",
        "Structured relational storage with MySQL for fast categorization and retrieval across portal sections."
      ],
      tech: ["HTML5", "CSS3", "JavaScript", "MySQL"],
      // Add your real links when hosted on GitHub or Netlify/Vercel:
      githubUrl: "",
      liveUrl: ""
    },
    {
      id: "developer-portfolio",
      category: "frontend",
      categoryLabel: "Frontend",
      title: "Personal Developer Portfolio Website",
      summary:
        "A mobile-first developer portfolio designed for recruiter accessibility, clean navigation, and effortless customization in VS Code.",
      highlights: [
        "Designed and built a mobile-friendly personal portfolio showcasing software projects, certifications, and technical skills.",
        "Structured clean UI navigation, light/dark theming, filterable sections, and interactive contact actions for recruiter accessibility.",
        "Modularized content in a single data file so future projects and credentials can be added in seconds."
      ],
      tech: ["HTML5", "CSS3", "JavaScript"],
      githubUrl: "",
      liveUrl: ""
    }
    /* To add a new project, copy one object above and paste it here! */
  ],

  certifications: [
    {
      title: "Database Management Systems",
      badge: "Elite",
      badgeType: "gold",
      issuer: "NPTEL • IIT Kharagpur",
      tags: ["iit"],
      focus: "Relational modeling, SQL, normalization, and transactions"
    },
    {
      title: "Theory of Computation",
      badge: "Elite",
      badgeType: "gold",
      issuer: "NPTEL • IIT Hyderabad",
      tags: ["iit"],
      focus: "Automata, formal languages, grammars, and computability"
    },
    {
      title: "Python for Machine Learning",
      badge: "IIT Bombay",
      badgeType: "blue",
      issuer: "EduPyramids • IIT Bombay",
      tags: ["iit", "ai"],
      focus: "Applied Python workflows and foundational ML concepts"
    },
    {
      title: "Introduction to Modern AI & Python Essentials",
      badge: "Cisco",
      badgeType: "blue",
      issuer: "Cisco Networking Academy",
      tags: ["ai", "industry"],
      focus: "Modern AI fundamentals alongside core Python scripting"
    },
    {
      title: "Cyber Job Simulation",
      badge: "Forage",
      badgeType: "blue",
      issuer: "Deloitte (via Forage)",
      tags: ["industry"],
      focus: "Practical cybersecurity analysis and incident simulation"
    },
    {
      title: "YUVA AI For All",
      badge: "IndiaAI",
      badgeType: "blue",
      issuer: "IndiaAI & TCS iON",
      tags: ["ai", "industry"],
      focus: "AI literacy, responsible usage, and practical foundations"
    }
  ],

  activities: [
    {
      tag: "National Hackathon",
      title: "Smart India Hackathon (SIH)",
      description:
        "Participated in collaborative problem-solving and rapid prototyping under national hackathon standards."
    },
    {
      tag: "Coding Events",
      title: "College Tech Fest",
      description:
        "Actively participated in technical coding and engineering events, applying CS fundamentals under timed challenges."
    },
    {
      tag: "Leadership",
      title: "Event Volunteering",
      description:
        "Volunteered in organizing and coordinating college-level academic and cultural events with student teams."
    }
  ]
};
