export interface Project {
  id: string;
  title: string;
  category: "Enterprise" | "AI & Real-time" | "Backend & Cloud" | "Performance & UI";
  tagline: string;
  summary: string;
  impactMetrics: { label: string; value: string }[];
  bulletPoints: string[];
  techStack: string[];
  featured: boolean;
  demoType: "ai-stream" | "rbac-sim" | "interactive-showcase";
  architectureHighlights: { title: string; desc: string }[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface SkillCategory {
  name: string;
  iconName: string;
  description: string;
  skills: {
    name: string;
    level: number; // 0 - 100
    tag: string;
    highlight?: boolean;
  }[];
}

export interface WorkExperience {
  company: string;
  role: string;
  period: string;
  location: string;
  isCurrent: boolean;
  department: string;
  achievements: string[];
  technologies: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  location: string;
  details: string[];
}

export const PORTFOLIO_DATA = {
  personal: {
    name: "Rakesh Kamble",
    role: "Full Stack Developer",
    subRole: "React.js | TypeScript | Python | Django | FastAPI",
    tagline: "Building Scalable Enterprise Platforms, AI/RAG Pipelines & High-Performance Full-Stack Systems",
    bio: "Full Stack Developer with 3 years of experience building scalable enterprise applications using React.js, TypeScript, Python, Django, and FastAPI. Experienced in REST APIs, Microservices, RBAC, PostgreSQL, Azure, Docker, and CI/CD. Hands-on experience with RAG, Generative AI, vector embeddings, and real-time AI applications.",
    email: "rakeshk15105@gmail.com",
    phone: "+91-9353919340",
    location: "Bangalore, India",
    linkedin: "https://linkedin.com/in/rakesh-kamble-b33796233",
    github: "https://github.com/rakeshkamble",
    status: "Available for high-impact Full Stack & Senior Engineering roles",
    yearsOfExp: "3",
    totalUsersServed: "8,000+",
  },

  stats: [
    { label: "Experience", value: "3 Yrs", sub: "Enterprise Full Stack (2023 - Present)" },
    { label: "Enterprise Users", value: "8,000+", sub: "Scalable Enterprise Apps" },
    { label: "AI Platform Users", value: "3,000+", sub: "RAG & Token Streaming System" },
    { label: "DB Optimization", value: "40%", sub: "PostgreSQL & Azure SQL Load Cut" },
    { label: "Frontend Speed", value: "+35%", sub: "Virtualization & Code Splitting" },
    { label: "Max File Ingestion", value: "2 GB", sub: "Chunked & Resumable Upload" },
  ],

  skillCategories: [
    {
      name: "Programming Languages",
      iconName: "Code2",
      description: "Core typed and dynamic programming languages for full-stack engineering.",
      skills: [
        { name: "JavaScript", level: 95, tag: "Expert", highlight: true },
        { name: "TypeScript", level: 92, tag: "Expert", highlight: true },
        { name: "Python", level: 92, tag: "Expert", highlight: true },
        { name: "SQL", level: 90, tag: "Advanced", highlight: true },
        { name: "HTML5", level: 95, tag: "Expert" },
        { name: "CSS3", level: 90, tag: "Advanced" },
      ],
    },
    {
      name: "Frontend Development",
      iconName: "Layers",
      description: "Modern component architectures, state management, and responsive styling.",
      skills: [
        { name: "React.js", level: 95, tag: "Expert", highlight: true },
        { name: "Next.js", level: 90, tag: "Advanced", highlight: true },
        { name: "Redux Toolkit", level: 94, tag: "Expert", highlight: true },
        { name: "RTK Query", level: 90, tag: "Advanced", highlight: true },
        { name: "Tailwind CSS", level: 95, tag: "Expert", highlight: true },
        { name: "SCSS", level: 88, tag: "Advanced" },
        { name: "Material UI", level: 85, tag: "Proficient" },
        { name: "Responsive Design", level: 96, tag: "Expert", highlight: true },
      ],
    },
    {
      name: "Backend & Frameworks",
      iconName: "Cpu",
      description: "Asynchronous APIs, microservices architectures, and secure auth gateways.",
      skills: [
        { name: "FastAPI", level: 92, tag: "Expert", highlight: true },
        { name: "Django", level: 90, tag: "Advanced", highlight: true },
        { name: "REST API", level: 95, tag: "Expert", highlight: true },
        { name: "WebSockets", level: 90, tag: "Advanced", highlight: true },
        { name: "Microservices", level: 90, tag: "Advanced", highlight: true },
        { name: "API Gateway", level: 88, tag: "Advanced" },
        { name: "JWT", level: 94, tag: "Expert", highlight: true },
        { name: "OAuth 2.0", level: 88, tag: "Advanced" },
        { name: "Swagger", level: 92, tag: "Expert" },
      ],
    },
    {
      name: "AI & GenAI",
      iconName: "Sparkles",
      description: "RAG pipelines, vector embeddings, LLM streaming, and agentic workflows.",
      skills: [
        { name: "Generative AI", level: 92, tag: "Expert", highlight: true },
        { name: "RAG", level: 94, tag: "Expert", highlight: true },
        { name: "LLM Integration", level: 92, tag: "Expert", highlight: true },
        { name: "AI Agents / Agentic AI", level: 88, tag: "Advanced", highlight: true },
        { name: "Vector Embeddings", level: 90, tag: "Advanced", highlight: true },
        { name: "Prompt Engineering", level: 90, tag: "Advanced" },
        { name: "AI Chat Applications", level: 94, tag: "Expert", highlight: true },
        { name: "Azure OpenAI", level: 90, tag: "Advanced", highlight: true },
      ],
    },
    {
      name: "Databases & Messaging",
      iconName: "Zap",
      description: "Relational, document, and vector-capable databases with query tuning.",
      skills: [
        { name: "PostgreSQL", level: 92, tag: "Expert", highlight: true },
        { name: "Azure SQL", level: 90, tag: "Advanced", highlight: true },
        { name: "MongoDB", level: 85, tag: "Proficient" },
        { name: "Query Optimization", level: 94, tag: "Expert", highlight: true },
        { name: "Indexing & Performance", level: 92, tag: "Expert", highlight: true },
      ],
    },
    {
      name: "Cloud & DevOps",
      iconName: "Wrench",
      description: "Containerization, orchestration, continuous delivery, and cloud infrastructure.",
      skills: [
        { name: "Microsoft Azure", level: 90, tag: "Advanced", highlight: true },
        { name: "Docker", level: 92, tag: "Expert", highlight: true },
        { name: "Kubernetes", level: 85, tag: "Proficient", highlight: true },
        { name: "CI/CD", level: 92, tag: "Expert", highlight: true },
        { name: "Azure DevOps", level: 90, tag: "Advanced", highlight: true },
        { name: "Git", level: 95, tag: "Expert" },
        { name: "Environment Management", level: 90, tag: "Advanced" },
      ],
    },
    {
      name: "Software Engineering & Practices",
      iconName: "Layers",
      description: "System design, requirement traceability, enterprise security, and agile methodologies.",
      skills: [
        { name: "System Design", level: 92, tag: "Expert", highlight: true },
        { name: "Secure Coding (RBAC)", level: 95, tag: "Expert", highlight: true },
        { name: "Requirement Analysis", level: 94, tag: "Expert" },
        { name: "Requirements & Traceability", level: 90, tag: "Advanced" },
        { name: "Effort Estimation", level: 88, tag: "Advanced" },
        { name: "Software Metrics", level: 90, tag: "Advanced" },
        { name: "Technical Documentation", level: 92, tag: "Expert" },
        { name: "Agile / Scrum", level: 95, tag: "Expert" },
      ],
    },
    {
      name: "Tools & Methodologies",
      iconName: "Wrench",
      description: "Testing frameworks, API tooling, IDEs, and UI design utilities.",
      skills: [
        { name: "Jest", level: 90, tag: "Advanced", highlight: true },
        { name: "React Testing Library", level: 90, tag: "Advanced", highlight: true },
        { name: "Postman", level: 94, tag: "Expert" },
        { name: "VS Code", level: 96, tag: "Expert" },
        { name: "Figma", level: 88, tag: "Advanced" },
        { name: "Swagger / OpenAPI", level: 92, tag: "Expert" },
      ],
    },
  ] as SkillCategory[],

  experience: [
    {
      company: "Yokogawa India Limited",
      role: "Full Stack Developer (React.js, Python)",
      period: "Aug 2023 – Present",
      location: "Bangalore, India",
      isCurrent: true,
      department: "Enterprise Industrial & AI Cloud Solutions",
      achievements: [
        "Built scalable enterprise applications using React.js, TypeScript, Python, and Django for 8,000+ users using REST APIs.",
        "Developed RAG-based AI features using Python, vector embeddings, and semantic search for document search and automated insights.",
        "Implemented RBAC, JWT authentication, and OTP-based secure login for role-based enterprise workflows.",
        "Improved PostgreSQL and Azure SQL performance through indexing and query optimization, reducing database load by 40%.",
        "Developed microservices, API Gateway integrations, and Swagger-documented REST APIs for user management, document processing, and analytics.",
        "Improved frontend performance by 35% using code splitting, lazy loading, memoization, and virtualization for 100K+ records.",
        "Built reusable components, cutting UI dev time by 30%; wrote unit tests with Jest and React Testing Library (80%+ coverage).",
        "Deployed applications using Azure, Docker, Kubernetes, and CI/CD, while collaborating with clients on requirements, system design, and delivery.",
        "Communicated directly with clients and stakeholders for requirement gathering, system design, and feature delivery in Agile/Scrum.",
      ],
      technologies: [
        "React.js",
        "TypeScript",
        "Python",
        "Django",
        "FastAPI",
        "PostgreSQL",
        "Azure SQL",
        "RAG & Vector Embeddings",
        "Azure OpenAI",
        "Docker",
        "Kubernetes",
        "Azure DevOps",
        "Microservices",
        "Jest / RTL",
      ],
    },
  ] as WorkExperience[],

  projects: [
    {
      id: "rbac-enterprise",
      title: "Enterprise Role-Based Management Platform",
      category: "Enterprise",
      tagline: "Scalable enterprise platform for 5,000+ users with granular RBAC, 2GB chunked file uploads, and microservices.",
      summary: "High-concurrency enterprise system built with React.js, TypeScript, Redux Toolkit, PostgreSQL, and Azure SQL, supporting user management, multi-tier approvals, events, and document workflows.",
      impactMetrics: [
        { label: "Active Users", value: "5,000+" },
        { label: "Max File Chunking", value: "2 GB" },
        { label: "DB Load Cut", value: "-40%" },
        { label: "UI Dev Speed", value: "+30%" },
      ],
      bulletPoints: [
        "Built scalable React.js applications for 5,000+ users, covering user management, approvals, events, and document workflows.",
        "Developed 2GB chunked & resumable file uploads with real-time transfer progress tracking.",
        "Built real-time analytics dashboards and integrated REST APIs with backend microservices.",
        "Implemented Azure DevOps CI/CD and Docker-based frontend and backend deployment pipelines.",
        "Engineered fine-grained RBAC, JWT authentication, and OTP-based secure login workflows.",
      ],
      techStack: ["React.js", "TypeScript", "Redux Toolkit", "PostgreSQL", "Azure SQL", "Microservices", "Docker", "Azure DevOps"],
      featured: true,
      demoType: "rbac-sim",
      architectureHighlights: [
        {
          title: "Permission Matrix & Route Guards",
          desc: "Dynamic role evaluation (Admin, Manager, Lead, Member, Auditor) mapped to secure UI permission states and API Gateway route guards.",
        },
        {
          title: "Resumable 2GB Chunking Engine",
          desc: "Multi-threaded binary slicing via Web Workers with SHA-256 validation and network disconnect recovery.",
        },
      ],
    },
    {
      id: "ai-streaming-chat",
      title: "AI-Powered Chat & Admin Analytics Platform (RAG Pipeline)",
      category: "AI & Real-time",
      tagline: "Real-time AI chat application for 3,000+ users with RAG pipelines, Azure OpenAI, vector embeddings & streaming UI.",
      summary: "Enterprise contextual AI platform integrating React.js, Python, Django, RAG, vector embeddings, and PostgreSQL for document search, automated insights, and real-time streaming chat.",
      impactMetrics: [
        { label: "Active Chat", value: "3,000+" },
        { label: "Token Latency", value: "<90ms" },
        { label: "AI Pipeline", value: "RAG Vector" },
        { label: "Cloud LLM", value: "Azure OpenAI" },
      ],
      bulletPoints: [
        "Built real-time AI chat application using React.js, RAG, and Azure OpenAI for 3,000+ users.",
        "Developed ChatGPT-like streaming UI using Fetch API and WebSockets for instantaneous token delivery.",
        "Integrated RAG, vector embeddings, semantic search, and PostgreSQL for contextual AI responses.",
        "Built real-time admin analytics dashboards and microservice API integrations.",
        "Engineered document ingestion pipeline allowing automated synthesis across enterprise knowledge repositories.",
      ],
      techStack: ["React.js", "Python", "Django", "RAG", "Azure OpenAI", "PostgreSQL", "WebSockets", "Vector Embeddings"],
      featured: true,
      demoType: "ai-stream",
      architectureHighlights: [
        {
          title: "RAG & Vector Search Pipeline",
          desc: "Semantic retrieval using high-dimensional vector embeddings with PostgreSQL pgvector and Azure OpenAI LLMs.",
        },
        {
          title: "Token Stream Decoding (SSE/WebSockets)",
          desc: "Decoupled buffered stream reader converting incoming token chunks into smooth typing visual cadence.",
        },
      ],
    },
    {
      id: "backend-microservices-gateway",
      title: "FastAPI & Django Enterprise Microservices",
      category: "Backend & Cloud",
      tagline: "High-throughput asynchronous REST APIs & microservices with Swagger documentation, JWT auth & 40% DB load reduction.",
      summary: "Modular backend microservices ecosystem handling user management, document processing, and telemetry reporting with database indexing and API Gateway integration.",
      impactMetrics: [
        { label: "DB Optimization", value: "-40% Load" },
        { label: "Auth Flow", value: "JWT + OTP" },
        { label: "API Docs", value: "Swagger" },
        { label: "Containerization", value: "Docker / K8s" },
      ],
      bulletPoints: [
        "Developed microservices, API Gateway integrations, and Swagger-documented REST APIs for user management, document processing, and analytics.",
        "Improved PostgreSQL and Azure SQL performance through indexing and query optimization, reducing database load by 40%.",
        "Implemented RBAC, JWT authentication, and OTP-based secure login for role-based enterprise workflows.",
        "Deployed containerized microservices using Azure, Docker, Kubernetes, and Azure DevOps CI/CD pipelines.",
      ],
      techStack: ["FastAPI", "Django", "Python", "PostgreSQL", "Azure SQL", "Docker", "Kubernetes", "Swagger", "JWT"],
      featured: false,
      demoType: "interactive-showcase",
      architectureHighlights: [
        {
          title: "Query Optimization & Indexing",
          desc: "Optimized complex relational joins and indexing strategies in PostgreSQL and Azure SQL to cut query execution latency.",
        },
        {
          title: "Microservices Orchestration",
          desc: "Decoupled services communicating via asynchronous REST endpoints and API Gateway with centralized authentication.",
        },
      ],
    },
    {
      id: "frontend-perf-virtualization",
      title: "High-Performance Reusable UI Component System & 100K+ Grid",
      category: "Performance & UI",
      tagline: "35% faster frontend performance with 100K+ record virtualization, reusable component library & 80%+ Jest/RTL coverage.",
      summary: "Enterprise frontend architecture cutting UI development time by 30% with reusable modular components, 80%+ Jest/RTL coverage, and 60 FPS virtualization for massive data feeds.",
      impactMetrics: [
        { label: "Records Rendered", value: "100,000+" },
        { label: "Test Coverage", value: "80%+ Jest/RTL" },
        { label: "Dev Time Cut", value: "-30%" },
        { label: "Speed Boost", value: "+35%" },
      ],
      bulletPoints: [
        "Improved frontend performance by 35% using code splitting, lazy loading, memoization, and virtualization for 100K+ records.",
        "Built reusable components, cutting UI development turnaround by 30%.",
        "Wrote comprehensive unit and integration test suites with Jest and React Testing Library (80%+ coverage).",
        "Engineered responsive designs with Tailwind CSS, SCSS, and Material UI with WCAG AA compliance.",
      ],
      techStack: ["React.js", "TypeScript", "Tailwind CSS", "Jest", "React Testing Library", "Virtualization", "Web Workers"],
      featured: false,
      demoType: "interactive-showcase",
      architectureHighlights: [
        {
          title: "Virtualization & Windowing",
          desc: "Maintains 60 FPS under 100K+ records by dynamically calculating viewport offsets and rendering only visible DOM nodes.",
        },
        {
          title: "Reusable Design System",
          desc: "Standardized component contracts with TypeScript props, reducing UI dev time across business teams by 30%.",
        },
      ],
    },
  ] as Project[],

  education: [
    {
      degree: "Bachelor of Technology in Computer Science",
      institution: "Dayananda Sagar University",
      period: "07/2019 – 07/2023",
      location: "Bangalore, India",
      details: [
        "Core Coursework: Data Structures & Algorithms, Object-Oriented Software Engineering, Database Management Systems, Web Architecture, Computer Networks, Operating Systems.",
        "Comprehensive foundations in full-stack architecture, distributed systems, REST APIs, and database engineering.",
        "Active participant in technical hackathons, algorithmic coding competitions, and open-source software sprints.",
      ],
    },
  ] as Education[],

  certificationsAndHighlights: [
    "3 Years Experience building scalable enterprise apps for 8,000+ users",
    "Hands-on expertise with RAG, Generative AI, Vector Embeddings & Azure OpenAI",
    "Full-stack mastery: React.js, TypeScript, Python, Django, FastAPI, PostgreSQL & Azure SQL",
    "Production DevOps & Containerization: Microsoft Azure, Docker, Kubernetes & CI/CD",
  ],
};
