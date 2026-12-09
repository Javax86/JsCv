export interface Profile {
  network: string;
  username: string;
  url: string;
}

export interface Education {
  institution: string;
  studyType: string;
  area: string;
  endDate: string;
  gpa?: string;
  location?: string;
}

export interface SkillGroup {
  name: string;
  keywords: string[];
}

export interface Project {
  name: string;
  description: string;
  highlights: string[];
  keywords: string[];
  domain?: string;
  status?: 'Prototype Completed' | 'WIP' | 'Archived' | 'Team Hackathon Project';
  category?: 'project' | 'hackathon';
}

export interface Leadership {
  role: string;
  organization: string;
  context: string;
  keywords: string[];
  highlights: string[];
}

export interface Certificate {
  name: string;
  issuer: string;
}

export interface Language {
  language: string;
  fluency: string;
}

export interface CVData {
  basics: {
    name: string;
    label: string;
    url?: string;
    email: string;
    phone: string;
    summary: string;
    location: {
      region: string;
      countryCode: string;
    };
    profiles: Profile[];
  };
  education: Education[];
  skills: SkillGroup[];
  leadership: Leadership[];
  projects: Project[];
  certificates: Certificate[];
  languages: Language[];
}

export const cvData: CVData = {
  basics: {
    name: "Javed Shariyar Mandal",
    label: "Computer Science Student & Aspiring AI & Systems Engineer",
    url: "https://javax86.github.io/JsCv/",
    email: "jshariyar67895@gmail.com",
    phone: "+91 8388807147",
    summary: "Computer Science undergraduate focused on scalable cloud infrastructure, backend architectures, and multi-agent AI workflows. Experienced in shipping full-stack web apps, embedded IoT firmware, and quantitative data pipelines with a strong emphasis on clean system design.",
    location: {
      region: "West Bengal",
      countryCode: "IN"
    },
    profiles: [
      {
        network: "GitHub",
        username: "Javax86",
        url: "https://github.com/Javax86"
      },
      {
        network: "LinkedIn",
        username: "javax86",
        url: "https://www.linkedin.com/in/javax86/"
      }
    ]
  },
  education: [
    {
      institution: "Sripat Singh College, Kalyani University",
      studyType: "B.Sc.",
      area: "Computer Science",
      endDate: "2028",
      gpa: "Up to 8.45 SGPA (Semester 3)",
      location: "West Bengal, India"
    }
  ],
  skills: [
    {
      name: "AI & Data Science",
      keywords: [
        "Google GenAI SDK",
        "Multi-Agent Workflows",
        "Prompt Engineering",
        "Structured JSON",
        "Multilingual NLP",
        "Pandas",
        "NumPy"
      ]
    },
    {
      name: "Languages",
      keywords: [
        "Java",
        "C++",
        "Rust",
        "Go",
        "Python",
        "JavaScript",
        "TypeScript",
        "Bash",
        "Google Apps Script",
        "SQL"
      ]
    },
    {
      name: "Frameworks & UI",
      keywords: [
        "Node.js",
        "React",
        "Next.js",
        "FastAPI",
        "Flutter",
        "Tailwind CSS"
      ]
    },
    {
      name: "Cloud, DB & DevOps",
      keywords: [
        "PostgreSQL",
        "Supabase",
        "SQLite3",
        "Google Cloud Platform (GCP)",
        "Docker",
        "Linux (SSH / Systemd)",
        "GitHub Actions",
        "Git"
      ]
    }
  ],
  leadership: [
    {
      role: "Team Leader (Team Gamma) & Python Instructor",
      organization: "CodeHack",
      context: "College Coding Community",
      keywords: [
        "Python",
        "DSA",
        "Object-Oriented Programming",
        "Technical Mentorship"
      ],
      highlights: [
        "Led Team Gamma and taught Python fundamentals, syntax, Data Structures & Algorithms, File I/O, and OOP to 1st- and 2nd-year students across all community teams."
      ]
    }
  ],
  projects: [
    {
      name: "Algorithmic Trading & Backtesting Engine (DhanHQ)",
      category: "project",
      domain: "Quantitative FinTech & Backend",
      description: "Backtesting and live execution engine integrated with DhanHQ for automated order routing, real-time market ingestion, and quantitative strategy evaluation.",
      highlights: [
        "Architected a backtesting and live execution engine integrated with DhanHQ for automated order routing, real-time market ingestion, and RESTful strategy state management.",
        "Built vectorized technical indicator pipelines to evaluate historical drawdowns, Sharpe ratios, and risk-adjusted returns prior to live deployment."
      ],
      keywords: ["Python", "FastAPI", "DhanHQ API", "Pandas", "NumPy"]
    },
    {
      name: "Uppp — Financial Video & Stock Call Analyzer",
      category: "project",
      status: "Archived",
      domain: "AI Pipeline & Data Engineering",
      description: "Multi-agent AI pipeline that discovers financial YouTube videos, transcribes bilingual commentary, and extracts structured stock calls into Google Sheets.",
      highlights: [
        "Built a discovery scraper filtering financial YouTube videos by subscriber count and bilingual (English/Hindi) keyword lists, queuing targets in Supabase.",
        "Orchestrated sequential AI agents to transcribe, translate, and extract stock tickers, Buy/Sell/Hold price ranges, and confidence grades into Google Sheets."
      ],
      keywords: ["Python", "Multi-Agent AI APIs", "Supabase", "Structured JSON", "Google Sheets"]
    },
    {
      name: "Jiyon Kathi — Universal Smart Remote",
      category: "project",
      status: "Prototype Completed",
      domain: "Embedded Firmware & IoT",
      description: "Multi-protocol ESP32 smart remote controlling Wi-Fi/UDP bulbs, IR appliances, sub-1GHz RF devices, and MQTT-TLS smart ACs with a 60 FPS OLED UI.",
      highlights: [
        "Engineered ESP32 firmware controlling Wi-Fi/UDP bulbs, IR appliances, and sub-1GHz RF devices (CC1101) with standalone HTTPS/MQTT-TLS auth for Panasonic MirAIe ACs.",
        "Implemented /24 ARP discovery with MAC-anchored NVS persistence to self-heal IPs across DHCP changes, paired with a 60 FPS OLED UI (SSD1309) and EC11 encoder (hardware prototype complete; custom 3D enclosure pending)."
      ],
      keywords: ["C++", "ESP32", "PlatformIO", "MQTT/TLS", "UDP", "IR / Sub-1GHz RF", "Python"]
    },
    {
      name: "Epcoach — AI Study & Schedule Planner",
      category: "project",
      status: "WIP",
      domain: "AI Productivity & Calendar Sync",
      description: "AI-assisted study and schedule planner with real-time multi-calendar synchronization, focus sessions, and visual streak tracking.",
      highlights: [
        "Built real-time multi-calendar sync paired with AI-assisted study scheduling, distraction-free focus sessions, and visual streak tracking."
      ],
      keywords: ["TypeScript", "Google GenAI SDK", "Google Apps Script", "Multi-Calendar API"]
    },
    {
      name: "Art Commission Platform",
      category: "project",
      domain: "Interactive Intake & CI/CD",
      description: "Interactive client intake portal featuring real-time pricing estimation, automated data dispatching, and dynamic slot management.",
      highlights: [
        "Architected a real-time quote calculator, live slot inventory tracker, automated Google Forms/Sheets intake sync, and GitHub Actions static deployment."
      ],
      keywords: ["React", "TypeScript", "CSS", "Google Apps Script", "GitHub Actions"]
    },
    {
      name: "FinLit Co-Pilot",
      category: "hackathon",
      status: "Team Hackathon Project",
      domain: "AI Behavioral Finance",
      description: "AI behavioral finance friction engine that intercepts panic-driven SIP pauses or withdrawals and coaches investors with compounding-aware alternatives.",
      highlights: [
        "Built an AI behavioral finance friction engine that intercepts panic-driven SIP pauses or withdrawals, calculating real-time compounding drag and missed units.",
        "Integrated prompt-engineered AI coaching with actionable alternatives (step-down SIP, 1-month skip) inside an interactive net-worth and portfolio health dashboard."
      ],
      keywords: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "Google GenAI SDK"]
    }
  ],
  certificates: [
    {
      name: "Meta Front-End Developer (React Specialization)",
      issuer: "Coursera / Meta"
    },
    {
      name: "Go Fundamentals",
      issuer: "ShipThatCode"
    },
    {
      name: "SQL Advanced",
      issuer: "ShipThatCode"
    },
    {
      name: "SQL Intermediate",
      issuer: "ShipThatCode"
    },
    {
      name: "SQL Fundamentals",
      issuer: "ShipThatCode"
    }
  ],
  languages: [
    {
      language: "English",
      fluency: "Full professional / bilingual proficiency"
    },
    {
      language: "Bengali",
      fluency: "Conversational proficiency"
    },
    {
      language: "Hindi",
      fluency: "Conversational proficiency"
    }
  ]
};
