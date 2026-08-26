export interface Project {
  id: string;
  title: string;
  category: "Enterprise" | "AI & Real-time" | "UI / Design System" | "Performance";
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
    role: "Frontend Developer – React.js | TypeScript",
    tagline: "Crafting High-Performance Enterprise UIs & AI-Powered Real-time Experiences",
    bio: "Frontend Developer with 2.5+ years of experience building scalable, high-performance web applications using React.js, TypeScript, Next.js, and Redux Toolkit. Proven expertise in developing enterprise-grade platforms with role-based access control (RBAC), real-time streaming features, and AI-powered chat interfaces.",
    email: "rakeshk15105@gmail.com",
    phone: "+91 9353919340",
    location: "Bangalore, Karnataka, India",
    linkedin: "https://linkedin.com/in/rakesh-kamble-b33796233",
    github: "https://github.com/rakeshkamble",
    status: "Available for high-impact Frontend & Full-stack roles",
    yearsOfExp: "2.5+",
    totalUsersServed: "8,000+",
  },

  stats: [
    { label: "Experience", value: "2.5+ Yrs", sub: "Production Enterprise" },
    { label: "Enterprise Users", value: "5,000+", sub: "Daily Active RBAC Platform" },
    { label: "AI Platform Users", value: "3,000+", sub: "Token Streaming System" },
    { label: "Max File Ingestion", value: "2 GB", sub: "Chunked Resumable Upload" },
    { label: "Stream Latency", value: "<100ms", sub: "Fetch ReadableStream" },
    { label: "Bundle Reduction", value: "40%", sub: "Code Splitting & Lazy Load" },
  ],

  skillCategories: [
    {
      name: "Frontend Core",
      iconName: "Code2",
      description: "Modern component architectures, type safety, and modern rendering patterns.",
      skills: [
        { name: "React.js", level: 95, tag: "Expert", highlight: true },
        { name: "TypeScript", level: 92, tag: "Expert", highlight: true },
        { name: "Next.js (App Router)", level: 88, tag: "Advanced", highlight: true },
        { name: "JavaScript (ES6+)", level: 95, tag: "Expert" },
        { name: "HTML5 & Semantic Web", level: 95, tag: "Expert" },
        { name: "CSS3 & Modern Layouts", level: 90, tag: "Advanced" },
      ],
    },
    {
      name: "State & Data Flow",
      iconName: "Cpu",
      description: "Predictable state, caching layers, and real-time streaming pipes.",
      skills: [
        { name: "Redux Toolkit", level: 94, tag: "Expert", highlight: true },
        { name: "RTK Query", level: 90, tag: "Advanced", highlight: true },
        { name: "React Context API", level: 92, tag: "Expert" },
        { name: "Streaming APIs (ReadableStream)", level: 90, tag: "Advanced", highlight: true },
        { name: "Axios & Fetch Interceptors", level: 92, tag: "Expert" },
        { name: "Async/Await & Concurrency", level: 95, tag: "Expert" },
      ],
    },
    {
      name: "Styling & Design Systems",
      iconName: "Palette",
      description: "Pixel-perfect interfaces, smooth micro-interactions, and accessible styling.",
      skills: [
        { name: "Tailwind CSS", level: 95, tag: "Expert", highlight: true },
        { name: "SCSS / SASS", level: 88, tag: "Advanced" },
        { name: "Material UI (MUI)", level: 85, tag: "Proficient" },
        { name: "Framer Motion", level: 90, tag: "Advanced", highlight: true },
        { name: "Glassmorphism & Micro-animations", level: 92, tag: "Expert" },
        { name: "Responsive & Adaptive Layouts", level: 96, tag: "Expert" },
      ],
    },
    {
      name: "Performance & Architecture",
      iconName: "Zap",
      description: "Laser-focused runtime speed, minimal bundle footprints, and clean code.",
      skills: [
        { name: "Code Splitting & Lazy Loading", level: 92, tag: "Expert", highlight: true },
        { name: "Memoization (useMemo, useCallback, memo)", level: 95, tag: "Expert", highlight: true },
        { name: "Virtualized Lists & Infinite Feeds", level: 88, tag: "Advanced", highlight: true },
        { name: "Debouncing & Throttling", level: 94, tag: "Expert" },
        { name: "RBAC (Role-Based Access Control)", level: 95, tag: "Expert", highlight: true },
        { name: "Reusable Component Architecture", level: 96, tag: "Expert" },
      ],
    },
    {
      name: "AI & Innovation",
      iconName: "Sparkles",
      description: "Generative AI interfaces, real-time token stream rendering, and prompt pipelines.",
      skills: [
        { name: "Generative AI UI Integration", level: 90, tag: "Advanced", highlight: true },
        { name: "AI Chat Streaming (ChatGPT style)", level: 92, tag: "Advanced", highlight: true },
        { name: "Prompt Engineering & Templates", level: 88, tag: "Advanced" },
        { name: "Document Summarization UI", level: 88, tag: "Advanced" },
        { name: "Token Latency & TTFT Optimization", level: 89, tag: "Advanced" },
      ],
    },
    {
      name: "Cloud, Tools & Testing",
      iconName: "Wrench",
      description: "CI/CD automation, cloud deployment, and test-driven reliability.",
      skills: [
        { name: "Git & GitHub Workflows", level: 92, tag: "Expert" },
        { name: "Azure DevOps & CI/CD Pipelines", level: 85, tag: "Proficient", highlight: true },
        { name: "Azure App Service", level: 82, tag: "Proficient" },
        { name: "Jest & React Testing Library (RTL)", level: 88, tag: "Advanced", highlight: true },
        { name: "Postman & API Mocking", level: 90, tag: "Advanced" },
        { name: "WCAG 2.1 Accessibility & Cross-Browser", level: 90, tag: "Advanced" },
      ],
    },
  ] as SkillCategory[],

  experience: [
    {
      company: "Yokogawa India Limited",
      role: "Frontend Developer (React.js)",
      period: "Aug 2023 – Present",
      location: "Bangalore, India",
      isCurrent: true,
      department: "Enterprise Industrial & Cloud Solutions",
      achievements: [
        "Architected scalable enterprise web application supporting user management, multi-stage approvals, events, inquiries, and secure document workflows for 5,000+ active enterprise users across multiple departments.",
        "Engineered fine-grained Role-Based Access Control (RBAC) with dynamic UI permission rendering, token-based authentication (JWT + OTP validation), and guarded routes.",
        "Built resilient large-file upload architecture supporting files up to 2GB with chunked network streaming, optimistic progress bars, and pause/retry resilience.",
        "Implemented real-time AI-powered chat platform for 3,000+ users featuring token-by-token streaming response handling via Fetch ReadableStream with sub-100ms latency.",
        "Developed comprehensive admin analytics dashboards to visualize feature usage, user interaction telemetry, and system bottlenecks for executive decision-making.",
        "Reduced bundle size by 40% and eliminated jank through systematic code splitting, virtualized scrolling for massive datasets, and memoization (React.memo, useMemo, useCallback).",
        "Formulated modular reusable component library adopted across team features, cutting new UI development cycle turnaround by ~35%.",
        "Wrote comprehensive unit and integration test suites using Jest and React Testing Library (RTL), guaranteeing robust coverage across streaming and state transitions.",
      ],
      technologies: [
        "React.js",
        "TypeScript",
        "Redux Toolkit",
        "RTK Query",
        "Tailwind CSS",
        "Streaming APIs",
        "Azure App Service",
        "Jest / RTL",
      ],
    },
  ] as WorkExperience[],

  projects: [
    {
      id: "rbac-enterprise",
      title: "Enterprise Role-Based Management Platform",
      category: "Enterprise",
      tagline: "Scalable RBAC platform serving 5,000+ enterprise users with dynamic UI permissions & 2GB chunked uploads.",
      summary: "High-concurrency industrial web platform providing multi-tiered authorization, workflow approvals, document lifecycle management, and analytics for global department teams.",
      impactMetrics: [
        { label: "Active Users", value: "5,000+" },
        { label: "Max File Chunking", value: "2 GB" },
        { label: "Bundle Optimization", value: "-40%" },
        { label: "Permission Latency", value: "<15ms" },
      ],
      bulletPoints: [
        "Dynamic UI permission rendering engine mapping granular role definitions (Admin, Manager, Lead, Member, Auditor) directly to route guards and element-level states.",
        "Secure authentication pipeline incorporating token rotation, SMS/Email OTP verification, and automated session expiry handling.",
        "Chunked binary file uploader handling datasets up to 2GB with real-time transfer telemetry and background resume capability.",
        "Centralized state management with Redux Toolkit featuring normalized entity caching, optimistic UI updates, and RTK Query invalidation triggers.",
        "High-density data tables equipped with virtual scrolling to render 50,000+ records at a buttery 60 FPS.",
      ],
      techStack: ["React.js", "TypeScript", "Redux Toolkit", "RTK Query", "Tailwind CSS", "Axios", "Jest/RTL", "Azure"],
      featured: true,
      demoType: "rbac-sim",
      architectureHighlights: [
        {
          title: "Permission Matrix Interceptor",
          desc: "High-order components (HOCs) and custom hooks (`usePermission`) evaluate bitwise and matrix-based role policies before rendering interactive DOM nodes.",
        },
        {
          title: "Resumable Chunk Engine",
          desc: "Files sliced into 5MB chunks on Web Worker threads, dispatched concurrently with hash integrity validation.",
        },
      ],
    },
    {
      id: "ai-streaming-chat",
      title: "AI-Powered Chat & Admin Analytics Platform",
      category: "AI & Real-time",
      tagline: "ChatGPT-grade streaming assistant serving 3,000+ users with token-by-token rendering & document synthesis.",
      summary: "Next-gen intelligent chat workstation enabling contextual Q&A over enterprise knowledge bases, structured prompt pipelines, and administrative telemetry.",
      impactMetrics: [
        { label: "Active Chat Users", value: "3,000+" },
        { label: "Time To First Token", value: "<90ms" },
        { label: "Doc Ingestion Limit", value: "500 MB" },
        { label: "Telemetry Uptime", value: "99.9%" },
      ],
      bulletPoints: [
        "Engineered real-time token streaming client using Native Fetch ReadableStream and custom decoding buffers, achieving smooth typing visual cadence.",
        "Integrated document summarization pipelines allowing users to drag-and-drop PDFs/DOCs up to 500MB for instantaneous semantic extraction.",
        "Built dynamic prompt engineering builder enabling engineers to save, parameterize, and version query templates.",
        "Designed comprehensive analytics dashboard tracking token consumption, model response durations, prompt categorization, and user satisfaction.",
        "Constructed failover retry mechanisms with backoff logic to gracefully recover from network disconnects mid-stream.",
      ],
      techStack: ["React.js", "TypeScript", "ReadableStream", "Redux Toolkit", "Tailwind CSS", "Framer Motion", "Jest"],
      featured: true,
      demoType: "ai-stream",
      architectureHighlights: [
        {
          title: "Decoupled Stream Decoder",
          desc: "Buffered UTF-8 stream reader converting incoming SSE packets into state-safe token batches to prevent React render saturation.",
        },
        {
          title: "Optimistic State Hydration",
          desc: "Chat message history stored with localized ID caching and instant UI feedback prior to server ACK.",
        },
      ],
    },
    {
      id: "enterprise-design-system",
      title: "High-Performance UI Component System",
      category: "UI / Design System",
      tagline: "WCAG 2.1 AA accessible, themeable enterprise component library adopted across multiple business units.",
      summary: "Comprehensive design system containing 45+ atomic, molecule, and organism components tailored for enterprise data-heavy workflows with dark/light themes.",
      impactMetrics: [
        { label: "Components", value: "45+" },
        { label: "WCAG Level", value: "AA Compliant" },
        { label: "Dev Speed Boost", value: "+35%" },
        { label: "Zero-dependency", value: "Tailwind Native" },
      ],
      bulletPoints: [
        "Crafted accessible modal dialogs, drawer trays, multi-select dropdowns, data grids, and glowing telemetry gauges.",
        "Full keyboard navigation and ARIA attribute coverage adhering to WAI-ARIA authoring practices.",
        "Micro-animation presets powered by CSS hardware-accelerated transforms and Framer Motion layout transitions.",
        "Skeleton screens and shimmer state fallbacks delivering perceived instant load times across all network tiers.",
      ],
      techStack: ["React.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Storybook", "Jest"],
      featured: false,
      demoType: "interactive-showcase",
      architectureHighlights: [
        {
          title: "Compound Component Pattern",
          desc: "Flexible, declarative sub-component composition ensuring maximum developer ergonomic flexibility.",
        },
      ],
    },
    {
      id: "virtualized-data-grid",
      title: "Real-Time Virtualized Grid & Telemetry Explorer",
      category: "Performance",
      tagline: "60 FPS rendering grid handling 100,000+ records with real-time websocket updates and multi-facet filtering.",
      summary: "Industrial telemetry data browser supporting complex multi-column sorting, debounced regex filtering, export pipelines, and live delta feeds.",
      impactMetrics: [
        { label: "Rows Rendered", value: "100,000+" },
        { label: "Render Frame Rate", value: "60 FPS" },
        { label: "Filter Latency", value: "<8ms" },
        { label: "Memory Footprint", value: "<45 MB" },
      ],
      bulletPoints: [
        "Implemented windowing algorithm calculating viewport offsets to render only visible nodes in DOM.",
        "Debounced and throttled search pipeline preventing event loop blocking during rapid keystrokes.",
        "Optimistic inline editing with rollback capabilities on network conflict.",
      ],
      techStack: ["React.js", "TypeScript", "Tailwind CSS", "Redux Toolkit", "Web Workers"],
      featured: false,
      demoType: "interactive-showcase",
      architectureHighlights: [
        {
          title: "Web Worker Filtering",
          desc: "Heavy multi-attribute regex searches computed off the main UI thread to prevent UI freezing.",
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
        "Specialized in modern web technologies, distributed systems, and frontend optimization techniques.",
        "Participated in collegiate hackathons, algorithmic coding competitions, and open-source frontend sprints.",
      ],
    },
  ] as Education[],

  certificationsAndHighlights: [
    "Expertise in Real-time Streaming API handling (Fetch / ReadableStream)",
    "Deep knowledge of React 18/19 Concurrent features, Suspense, and Next.js App Router",
    "Production experience deploying on Microsoft Azure App Service & CI/CD Pipelines",
    "Proven track record delivering for 5,000+ concurrent enterprise users",
  ],
};
