// lib/data.ts – All site content as typed data objects

import {
  Globe,
  Smartphone,
  Bot,
  Cloud,
  Pencil,
  ShoppingCart,
  Megaphone,
  Gem,
  Users,
  Briefcase,
  Trophy,
  Mail,
  MapPin,
  Phone,
  Lightbulb,
  Target,
  Heart,
  Zap,
  Shield,
  TrendingUp,
  Cpu,
  Layers,
  Code2,
  Compass,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react";

// ─── Navigation ──────────────────────────────────────────────────────────────

export interface NavLink {
  label: string;
  href: string;
  hasDropdown?: boolean;
}

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/portfolio" },
  { label: "Insights", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

// ─── Stats ────────────────────────────────────────────────────────────────────

export interface Stat {
  value: string;
  label: string;
  icon: LucideIcon;
}

export const stats: Stat[] = [
  { value: "10+", label: "Solutions Delivered", icon: Briefcase },
  { value: "06+", label: "Flagship Projects", icon: Trophy },
  { value: "100%", label: "Client Commitment", icon: CheckCircle2 },
  { value: "06", label: "Current Members", icon: Users },
];

// ─── Landing Services (4 Core Pillars) ────────────────────────────────────────

export interface HomeService {
  id: string;
  title: string;
  category: string;
  description: string;
  highlights: string[];
  icon: LucideIcon;
  href: string;
}

export const homeServices: HomeService[] = [
  {
    id: "ai",
    title: "AI & Automation",
    category: "Intelligent Systems",
    description:
      "Intelligent systems that automate repetitive business operations.",
    highlights: [
      "Custom LLM & AI agents",
      "Autonomous workflow pipelines",
      "Document & data extraction",
    ],
    icon: Cpu,
    href: "/services#ai",
  },
  {
    id: "digital-products",
    title: "Digital Products",
    category: "Web & Platforms",
    description:
      "Web platforms and applications designed for real business needs.",
    highlights: [
      "Next.js & React web apps",
      "Cross-platform mobile apps",
      "Conversion-focused UI/UX",
    ],
    icon: Layers,
    href: "/services#web",
  },
  {
    id: "software-solutions",
    title: "Software Solutions",
    category: "Core Engineering",
    description:
      "Scalable and reliable software built for performance and growth.",
    highlights: [
      "Cloud-native architecture",
      "Real-time APIs & telemetry",
      "Enterprise-grade security",
    ],
    icon: Code2,
    href: "/services#cloud",
  },
  {
    id: "digital-transformation",
    title: "Digital Transformation",
    category: "Modernization",
    description:
      "Helping businesses modernize the way they operate.",
    highlights: [
      "Legacy system upgrades",
      "Process & ERP digitization",
      "Technical strategy & scaling",
    ],
    icon: Compass,
    href: "/services#design",
  },
];

// ─── Landing Process Stages ───────────────────────────────────────────────────

export interface LandingProcessStage {
  step: string;
  title: string;
  description: string;
}

export const landingProcessStages: LandingProcessStage[] = [
  {
    step: "01",
    title: "Discover",
    description: "Understand the business problem and opportunity.",
  },
  {
    step: "02",
    title: "Design",
    description: "Design the right solution and experience.",
  },
  {
    step: "03",
    title: "Build",
    description: "Develop and integrate the technology.",
  },
  {
    step: "04",
    title: "Scale",
    description: "Deploy, optimize and continuously improve.",
  },
];

// ─── Services ────────────────────────────────────────────────────────────────

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  longDescription?: string;
  features?: string[];
}

export const services: Service[] = [
  {
    id: "web",
    title: "Web Development",
    description:
      "Fast, responsive and SEO-friendly websites that represent your brand perfectly.",
    icon: Globe,
    longDescription:
      "We craft custom web applications and websites using modern technologies like Next.js, React, and TypeScript. Every project is built with performance, scalability and SEO at its core.",
    features: [
      "Custom React / Next.js Applications",
      "SEO Optimization & Core Web Vitals",
      "Responsive & Mobile-First Design",
      "CMS Integration (WordPress, Sanity, etc.)",
      "E-Commerce & Payment Integration",
      "Performance Auditing & Optimization",
    ],
  },
  {
    id: "mobile",
    title: "Mobile App Development",
    description:
      "Android & iOS apps that deliver seamless performance and great user experience.",
    icon: Smartphone,
    longDescription:
      "From idea to App Store — we build cross-platform and native mobile applications that feel fast, look polished, and keep users coming back.",
    features: [
      "React Native Cross-Platform Apps",
      "Native Android & iOS Development",
      "App Store & Play Store Publishing",
      "Push Notifications & Offline Mode",
      "Real-Time Features & Sync",
      "App Maintenance & Updates",
    ],
  },
  {
    id: "ai",
    title: "AI & Automation",
    description:
      "Smart automation solutions to save time, reduce costs and scale faster.",
    icon: Bot,
    longDescription:
      "We integrate AI and machine learning into your workflows to automate repetitive tasks, gain actionable insights, and make your business smarter.",
    features: [
      "AI Chatbots & Virtual Assistants",
      "Workflow & Process Automation",
      "Predictive Analytics & ML Models",
      "OpenAI / Gemini API Integration",
      "Document Processing & OCR",
      "Custom AI Tool Development",
    ],
  },
  {
    id: "cloud",
    title: "Cloud Solutions",
    description:
      "Reliable cloud infrastructure and DevOps to keep your business running smoothly.",
    icon: Cloud,
    longDescription:
      "We design, deploy and manage cloud infrastructure on AWS, GCP, and Azure — ensuring your applications are secure, scalable, and always available.",
    features: [
      "AWS / GCP / Azure Architecture",
      "CI/CD Pipeline Setup",
      "Docker & Kubernetes Deployments",
      "Monitoring & Alerting",
      "Database Administration",
      "Cost Optimization & Security",
    ],
  },
  {
    id: "design",
    title: "UI/UX Design",
    description:
      "Beautiful, user-centric designs that create memorable digital experiences.",
    icon: Pencil,
    longDescription:
      "Our design team creates intuitive interfaces that look stunning and convert visitors into customers. We follow a research-first approach to ensure every pixel has purpose.",
    features: [
      "User Research & Personas",
      "Wireframing & Prototyping",
      "Brand-Consistent UI Systems",
      "Figma / Adobe XD Design",
      "Usability Testing",
      "Design Handoff & Documentation",
    ],
  },
  {
    id: "ecommerce",
    title: "E-Commerce Solutions",
    description:
      "Secure, scalable and conversion-focused online stores that drive sales.",
    icon: ShoppingCart,
    longDescription:
      "From Shopify customizations to full custom storefronts, we build e-commerce experiences that maximize conversions and make managing your store effortless.",
    features: [
      "Shopify / WooCommerce Development",
      "Custom Storefront Development",
      "Payment Gateway Integration",
      "Inventory & Order Management",
      "Multi-Currency & Multi-Language",
      "Conversion Rate Optimization",
    ],
  },
  {
    id: "marketing",
    title: "Digital Marketing",
    description:
      "Grow your brand with SEO, social media, content and performance marketing.",
    icon: Megaphone,
    longDescription:
      "Data-driven digital marketing strategies that attract, engage, and convert your ideal customers across all digital channels.",
    features: [
      "Search Engine Optimization (SEO)",
      "Google & Meta Ads Management",
      "Social Media Marketing",
      "Content Strategy & Creation",
      "Email Marketing Campaigns",
      "Analytics & Reporting",
    ],
  },
  {
    id: "branding",
    title: "Branding & Design",
    description:
      "Build a strong brand identity that connects, inspires and stands out.",
    icon: Gem,
    longDescription:
      "We craft memorable brand identities — from logo and color palette to brand guidelines — that help your business tell its story consistently across every touchpoint.",
    features: [
      "Logo Design & Brand Mark",
      "Color Palette & Typography System",
      "Brand Guidelines Document",
      "Business Collateral Design",
      "Social Media Visual Kit",
      "Brand Refresh & Rebranding",
    ],
  },
];

// ─── Process Steps ────────────────────────────────────────────────────────────

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Discovery & Scoping",
    description:
      "We start with a deep-dive into your goals, target audience and challenges. This shapes every decision we make.",
  },
  {
    step: "02",
    title: "Strategy & Design",
    description:
      "Our team crafts wireframes, prototypes and a technical blueprint tailored to your specific needs.",
  },
  {
    step: "03",
    title: "Build & Iterate",
    description:
      "We develop in agile sprints with regular demos, so you're always informed and in control.",
  },
  {
    step: "04",
    title: "Launch & Support",
    description:
      "We deploy your product, monitor performance, and stay on hand for ongoing support and improvements.",
  },
];

// ─── FAQ ──────────────────────────────────────────────────────────────────────

export interface FAQ {
  question: string;
  answer: string;
}

export const faqs: FAQ[] = [
  {
    question: "How long does a typical project take?",
    answer:
      "Project timelines vary based on complexity. A standard website takes 2–4 weeks. Mobile apps and custom platforms typically take 6–12 weeks. We'll provide a detailed timeline in our proposal.",
  },
  {
    question: "Do you work with early-stage startups?",
    answer:
      "Absolutely. We love working with founders to turn ideas into products. We offer flexible engagement models for startups, including MVP-focused builds and phased rollouts.",
  },
  {
    question: "What technologies do you use?",
    answer:
      "Our primary stack is React, Next.js, TypeScript, Node.js, and React Native. For AI, we use Python, OpenAI, and LangChain. For cloud, we work across AWS, GCP, and Azure.",
  },
  {
    question: "Do you provide post-launch support?",
    answer:
      "Yes. All projects include a 30-day post-launch support window. We also offer ongoing maintenance and support retainers for clients who need continued assistance.",
  },
  {
    question: "How do you handle project communication?",
    answer:
      "We use a dedicated Slack channel or WhatsApp group for daily communication. You'll get weekly progress reports and access to a live project dashboard.",
  },
];

// ─── Projects ────────────────────────────────────────────────────────────────

export interface Project {
  title: string;
  description: string;
  image: string;
  link: string;
  tag: string;
  technologies?: string[];
}

export const selectedWorkProjects: Project[] = [
  {
    title: "Smart Traffic Management System",
    description: "AI-powered traffic monitoring and emergency response.",
    image: "/images/project-traffic.jpg",
    link: "/case-studies/smart-traffic-management",
    tag: "AI & Infrastructure",
    technologies: ["Computer Vision", "AI", "Cloud"],
  },
  {
    title: "InternShield",
    description: "AI-powered internship verification platform.",
    image: "/images/project-internshield.jpg",
    link: "/case-studies/internshield",
    tag: "Trust & Verification",
    technologies: ["AI", "NLP", "Web App"],
  },
  {
    title: "Synapse AI Intelligence",
    description: "Autonomous support triage and real-time sentiment analytics.",
    image: "/images/project-ai-crm.jpg",
    link: "/case-studies/ai-customer-intelligence",
    tag: "AI & Automation",
    technologies: ["LLM", "RAG", "Next.js"],
  },
  {
    title: "LogisTrack Fleet Engine",
    description: "Real-time IoT fleet telemetry and dynamic route optimization.",
    image: "/images/project-logistics.jpg",
    link: "/case-studies/fleet-logistics-tracker",
    tag: "Cloud & IoT",
    technologies: ["IoT", "Cloud", "Telemetry"],
  },
];

export const projects: Project[] = [
  ...selectedWorkProjects,
  {
    title: "School Management System",
    description:
      "A complete school management solution to manage students, attendance, exams, fees and communication.",
    image: "/images/project-school-v2.png",
    link: "/case-studies/school-management",
    tag: "Enterprise",
  },
  {
    title: "Task Management App",
    description:
      "A productivity mobile app that helps teams collaborate, manage tasks and track progress in real-time.",
    image: "/images/project-task-v2.png",
    link: "/case-studies/task-management",
    tag: "Mobile",
  },
  {
    title: "Synapse AI Customer Intelligence",
    description:
      "Intelligent conversational AI engine with sentiment analysis, autonomous support triage, and real-time revenue analytics.",
    image: "/images/project-ai-crm.jpg",
    link: "/case-studies/ai-customer-intelligence",
    tag: "AI & Automation",
  },
  {
    title: "Aurora Luxury E-Commerce Engine",
    description:
      "High-conversion headless retail store with sub-second checkout, multi-currency support, and live inventory sync.",
    image: "/images/project-ecommerce.jpg",
    link: "/case-studies/luxury-ecommerce-platform",
    tag: "E-Commerce",
  },
  {
    title: "MediLink Telehealth & EHR Suite",
    description:
      "HIPAA-ready telemedicine platform with HD WebRTC consultations, digital prescription generation, and clinic workflows.",
    image: "/images/project-telehealth.jpg",
    link: "/case-studies/telehealth-ehr-platform",
    tag: "Healthcare",
  },
  {
    title: "LogisTrack Real-Time Fleet & Logistics",
    description:
      "Enterprise IoT fleet tracking and route optimization dashboard with live GPS telemetry, geofencing, and dispatch alerts.",
    image: "/images/project-logistics.jpg",
    link: "/case-studies/fleet-logistics-tracker",
    tag: "Cloud & SaaS",
  },
];

// ─── Case Studies ─────────────────────────────────────────────────────────────

export interface CaseStudy {
  slug: string;
  title: string;
  subtitle: string;
  tag: string;
  image: string;
  challenge: string;
  solution: string;
  results: string[];
  techStack: string[];
  duration: string;
  client: string;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "smart-traffic-management",
    title: "Smart Traffic Management System",
    subtitle: "AI-powered traffic monitoring, signal optimization, and emergency vehicle corridor response.",
    tag: "Computer Vision / AI / Cloud",
    image: "/images/project-traffic.jpg",
    client: "Smart Mobility Initiative",
    duration: "16 Weeks",
    challenge:
      "Urban intersections suffer from static signal timings and blind congestion bottlenecks, delaying emergency vehicles during critical golden-hour response windows and increasing overall commuter emissions.",
    solution:
      "We engineered a real-time computer vision pipeline using edge inference and cloud telemetry to analyze live intersection density, dynamically adjust signal phases, and automatically clear green-wave corridors for ambulances and emergency responders.",
    results: [
      "38% faster emergency vehicle corridor clearance across monitored intersections",
      "Real-time multi-lane vehicle classification and queue density telemetry",
      "24% reduction in peak-hour intersection idle times",
      "Automated incident detection alerts dispatched in under 2 seconds",
    ],
    techStack: ["Computer Vision", "Python / PyTorch", "Edge AI", "Next.js", "Cloud Telemetry", "WebSockets"],
  },
  {
    slug: "internshield",
    title: "InternShield",
    subtitle: "AI-powered internship verification platform protecting students and institutions from fraudulent offers.",
    tag: "AI / NLP / Web App",
    image: "/images/project-internshield.jpg",
    client: "EdTech & Academic Partners",
    duration: "12 Weeks",
    challenge:
      "Students and placement cells increasingly face deceptive internship offers, unverified stipends, and spoofed corporate domains, resulting in wasted effort, data exposure, and reputational risk.",
    solution:
      "We built InternShield — an NLP and domain-intelligence verification engine that cross-checks offer letters, analyzes language anomalies, validates corporate registry signatures, and issues cryptographically verifiable trust reports in seconds.",
    results: [
      "96%+ accuracy flagging fraudulent and spoofed internship listings",
      "Under 3-second automated document and domain risk scoring",
      "Unified verification portal adopted by academic placement coordinators",
      "Cryptographic audit trail for verified student placement records",
    ],
    techStack: ["AI / NLP", "Next.js", "TypeScript", "FastAPI", "PostgreSQL", "Document OCR"],
  },
  {
    slug: "school-management",
    title: "School Management System",
    subtitle: "A full-stack ERP platform for modern educational institutions.",
    tag: "Enterprise",
    image: "/images/project-school-v2.png",
    client: "Private School, Hyderabad",
    duration: "14 Weeks",
    challenge:
      "The school was managing student records, attendance, fees and exam results across paper registers and multiple disconnected spreadsheets — leading to errors, delays, and frustrated staff and parents.",
    solution:
      "We built a comprehensive web-based ERP system that digitizes every aspect of school administration. Admins, teachers and parents each get role-specific dashboards. Attendance is marked digitally, fee payments are tracked in real time, and exam results are published instantly. Parents receive automated SMS and email notifications.",
    results: [
      "80% reduction in administrative paperwork",
      "Real-time fee collection tracking (100% digital)",
      "Parent satisfaction improved significantly with instant updates",
      "Exam result publishing time reduced from 3 days to 10 minutes",
      "Attendance accuracy increased to 99.8%",
    ],
    techStack: ["Next.js", "Node.js", "PostgreSQL", "Prisma", "AWS", "Twilio"],
  },
  {
    slug: "task-management",
    title: "Task Management App",
    subtitle: "A cross-platform productivity app built for remote teams.",
    tag: "Mobile",
    image: "/images/project-task-v2.png",
    client: "Tech Startup, Bangalore",
    duration: "10 Weeks",
    challenge:
      "A fast-growing remote startup was struggling to coordinate work across teams in different time zones. Tasks were tracked in multiple tools — Notion, WhatsApp, and email — making it impossible to get a single view of progress.",
    solution:
      "We designed and built a unified task management mobile app with real-time collaboration, Kanban boards, time tracking, and role-based access. The app integrates Slack notifications and generates weekly productivity reports automatically.",
    results: [
      "Team productivity improved by 40% in the first month",
      "Onboarding time for new tasks reduced by 60%",
      "Cross-team visibility into project status achieved for the first time",
      "App rated 4.8/5 by internal users in the first month",
      "Weekly report automation saved 3+ hours per manager per week",
    ],
    techStack: [
      "React Native",
      "Expo",
      "Node.js",
      "MongoDB",
      "Socket.io",
      "Slack API",
    ],
  },
  {
    slug: "ai-customer-intelligence",
    title: "Synapse AI Customer Intelligence Engine",
    subtitle: "Autonomous AI-driven customer support triage, sentiment monitoring, and predictive analytics.",
    tag: "AI & Automation",
    image: "/images/project-ai-crm.jpg",
    client: "SaaS Enterprise, Singapore",
    duration: "12 Weeks",
    challenge:
      "The client was receiving thousands of inbound support inquiries daily across email, WhatsApp, and live chat. Support representatives were overloaded, leading to response delays exceeding 18 hours and missed enterprise sales opportunities.",
    solution:
      "We architected an intelligent multi-agent AI system powered by GPT-4o and custom retrieval-augmented generation (RAG). The system autonomously resolves 70%+ of tier-1 support tickets, analyzes customer sentiment in real time, and alerts account executives whenever high-value churn signals or upgrade intents are detected.",
    results: [
      "68% reduction in first-response time (from 18 hours to under 30 seconds)",
      "72% of recurring tier-1 tickets resolved fully autonomously",
      "Customer CSAT score increased from 3.6/5 to 4.85/5",
      "Saved an estimated $140,000+ in annual customer support overhead",
      "Real-time sentiment anomaly detection with 99.4% accuracy",
    ],
    techStack: ["Next.js 15", "Python / FastAPI", "OpenAI GPT-4o", "Pinecone Vector DB", "PostgreSQL", "Tailwind CSS"],
  },
  {
    slug: "luxury-ecommerce-platform",
    title: "Aurora Luxury Headless E-Commerce Platform",
    subtitle: "A sub-second luxury storefront with omnichannel POS sync and real-time inventory management.",
    tag: "E-Commerce",
    image: "/images/project-ecommerce.jpg",
    client: "Luxury Retail Group, Mumbai",
    duration: "16 Weeks",
    challenge:
      "A high-end retail brand was experiencing 45% mobile cart abandonment due to sluggish legacy monolithic CMS infrastructure, clunky checkout flows, and inventory sync mismatches between flagship physical stores and their web boutique.",
    solution:
      "We built a bespoke headless e-commerce store with edge-rendered Next.js components, instant optimistic cart updates, seamless multi-gateway payments (Stripe & Razorpay), and automated bi-directional inventory synchronization with warehouse ERPs.",
    results: [
      "Sub-400ms global page load speeds on mobile and desktop",
      "Mobile checkout conversion rate jumped by 210%",
      "Zero stock reconciliation errors across 8 flagship boutiques",
      "Handled 45,000+ concurrent shoppers during festive flash sales with 100% uptime",
      "Average order value (AOV) increased by 34% with dynamic bundle recommendations",
    ],
    techStack: ["Next.js", "Shopify Storefront API", "Node.js", "Redis Cache", "Tailwind CSS", "AWS CloudFront"],
  },
  {
    slug: "telehealth-ehr-platform",
    title: "MediLink Telehealth & Clinical EHR Suite",
    subtitle: "HIPAA-ready telehealth platform with live WebRTC video consultations and digital prescription workflows.",
    tag: "Healthcare",
    image: "/images/project-telehealth.jpg",
    client: "Healthcare Network, Delhi",
    duration: "18 Weeks",
    challenge:
      "A multi-speciality healthcare network needed a secure, compliant platform allowing patients to book video consultations with verified specialists, access encrypted medical records, and receive digital signed prescriptions seamlessly on any device.",
    solution:
      "We developed a comprehensive telemedicine ecosystem with encrypted peer-to-peer WebRTC video calls, interactive clinical dashboards, automated slot booking, instant WhatsApp appointment reminders, and digital PDF prescription signing.",
    results: [
      "Over 65,000+ remote video consultations successfully conducted",
      "No-show rate dropped by 78% due to automated SMS/WhatsApp reminders",
      "Doctors saved 15+ minutes per patient using streamlined EHR charting",
      "100% compliant with healthcare data security and privacy guidelines",
      "99.98% video call connection reliability across low-bandwidth 4G networks",
    ],
    techStack: ["React", "Next.js", "WebRTC", "Node.js", "PostgreSQL", "Docker", "Twilio Video"],
  },
  {
    slug: "fleet-logistics-tracker",
    title: "LogisTrack Real-Time Fleet & Logistics Engine",
    subtitle: "IoT fleet dispatch telemetry, dynamic GPS routing, and automated maintenance intelligence.",
    tag: "Cloud & SaaS",
    image: "/images/project-logistics.jpg",
    client: "National Logistics Provider, Hyderabad",
    duration: "14 Weeks",
    challenge:
      "A national transport provider managing 1,400+ commercial vehicles suffered from high fuel wastage, untracked route diversions, and unexpected vehicle breakdowns due to lack of real-time GPS and engine telemetry tracking.",
    solution:
      "We built a cloud-native logistics command center that ingests high-frequency IoT GPS and OBD-II sensor data. The platform visualizes live vehicle fleets on interactive Mapbox maps, calculates optimal fuel-efficient routes, triggers automated maintenance warnings, and dispatches driver route updates in real time.",
    results: [
      "26% average reduction in monthly fleet fuel consumption",
      "99.9% real-time GPS tracking uptime across 1,400+ active trucks",
      "On-time delivery rate improved from 82% to 96.5%",
      "Vehicle maintenance downtime decreased by 38% with predictive alerts",
      "Dispatch scheduling time reduced from 2 hours to 10 minutes per shift",
    ],
    techStack: ["React", "Next.js", "Golang", "Mapbox GL", "TimescaleDB", "WebSockets", "AWS IoT Core"],
  },
];

// ─── Founders & Team ──────────────────────────────────────────────────────────

export interface Founder {
  name: string;
  role: string;
  image: string;
  linkedin: string;
  github: string;
  email: string;
  bio?: string;
}

export const founders: Founder[] = [
  {
    name: "L. Devendra",
    role: "Co-Founder & Chairman",
    image: "/images/team-devendra.jpg",
    linkedin: "#",
    github: "#",
    email: "devendralenka26@gmail.com",
    bio: "Guides overall vision, technical architecture, and strategic growth at DHM Solutions.",
  },
  {
    name: "P. Meghanadh",
    role: "Co-Founder & CEO",
    image: "/images/team-meghanadh.jpg",
    linkedin: "#",
    github: "#",
    email: "meghanadhpotupureddi2006@gmail.com",
    bio: "Leads executive execution, client partnerships, and business operations across projects.",
  },
  {
    name: "K. Harish Kumar",
    role: "Co-Founder & CTO",
    image: "/images/team-harish-v2.jpg",
    linkedin: "#",
    github: "#",
    email: "kurakulaharishkumar@gmail.com",
    bio: "Oversees engineering standards, AI systems architecture, and product delivery.",
  },
];

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  email?: string;
  bio: string;
}

export const teamMembers: TeamMember[] = [
  {
    name: "L. Devendra",
    role: "Co-Founder & Chairman",
    image: "/images/team-devendra.jpg",
    email: "devendralenka26@gmail.com",
    bio: "Guides company vision, long-term strategy, and technical direction across DHM Solutions.",
  },
  {
    name: "P. Meghanadh",
    role: "Co-Founder & CEO",
    image: "/images/team-meghanadh.jpg",
    email: "meghanadhpotupureddi2006@gmail.com",
    bio: "Leads executive strategy, client partnerships, and end-to-end delivery excellence.",
  },
  {
    name: "K. Harish Kumar",
    role: "Co-Founder & CTO",
    image: "/images/team-harish-v2.jpg",
    email: "kurakulaharishkumar@gmail.com",
    bio: "Architects scalable software systems, AI integrations, and modern product experiences.",
  },
  {
    name: "P. Venkatesh",
    role: "CCO",
    image: "/images/team-venkatesh.jpg",
    bio: "Drives client communication, stakeholder alignment, and commercial relationship growth.",
  },
  {
    name: "J. Kumar",
    role: "Finance Manager",
    image: "/images/team-kumar-v2.jpg",
    bio: "Manages financial planning, budgeting, and sustainable resource allocation across engagements.",
  },
  {
    name: "S. Nirmal Nanda",
    role: "CMO",
    image: "/images/team-nirmal.jpg",
    bio: "Leads brand positioning, digital outreach, and market growth initiatives for DHM Solutions.",
  },
];

// ─── Company Values ───────────────────────────────────────────────────────────

export interface Value {
  title: string;
  description: string;
  icon: LucideIcon;
}

export const companyValues: Value[] = [
  {
    title: "Client First",
    description:
      "Every decision starts with your goals. We measure our success by the real impact we create for your business.",
    icon: Heart,
  },
  {
    title: "Innovative Thinking",
    description:
      "We stay ahead of the curve — constantly learning, experimenting, and bringing fresh ideas to every project.",
    icon: Lightbulb,
  },
  {
    title: "Precision & Quality",
    description:
      "We sweat the details. From pixel-perfect UI to optimized backend performance, we never compromise on quality.",
    icon: Target,
  },
  {
    title: "Speed with Purpose",
    description:
      "We move fast without breaking things. Agile sprints, rapid prototyping, and clear milestones keep projects on track.",
    icon: Zap,
  },
  {
    title: "Trust & Transparency",
    description:
      "Clear communication, honest timelines, and no surprise invoices. You always know exactly where your project stands.",
    icon: Shield,
  },
  {
    title: "Built to Scale",
    description:
      "We architect every solution to grow with your business — not just for today, but for where you're headed.",
    icon: TrendingUp,
  },
];

// ─── Milestones ───────────────────────────────────────────────────────────────

export interface Milestone {
  year: string;
  title: string;
  description: string;
}

export const milestones: Milestone[] = [
  {
    year: "2023",
    title: "DHM Solutions Founded",
    description:
      "Three founders with a shared vision — to build intelligent digital solutions for businesses in India and beyond.",
  },
  {
    year: "2024",
    title: "First Enterprise Project",
    description:
      "Delivered the School Management System — our first large-scale enterprise platform — to a private school in Hyderabad.",
  },
  {
    year: "2024",
    title: "Mobile Division Launched",
    description:
      "Expanded our service offering with the launch of our mobile app development practice. Built our first React Native app.",
  },
  {
    year: "2025",
    title: "AI & Automation Practice",
    description:
      "Launched our AI & Automation service line, integrating LLMs and workflow automation for clients across sectors.",
  },
  {
    year: "2026",
    title: "Scaling Up",
    description:
      "Growing the team, expanding to new markets, and building longer-term partnerships with clients across India.",
  },
];

// ─── Blog Posts ───────────────────────────────────────────────────────────────

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  image?: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "why-your-business-needs-a-modern-website-in-2026",
    title: "Why Your Business Needs a Modern Website in 2026",
    excerpt:
      "A slow, outdated website is quietly costing you customers every day. Here's why a modern, performant website is your best marketing investment.",
    category: "Web Development",
    author: "Harish Kumar",
    date: "2026-07-15",
    readTime: "5 min read",
    image: "/images/blog-modern-website.jpg",
    content: `## The Hidden Cost of an Outdated Website

In 2026, your website is your storefront, your salesperson, and your first impression — all at once. Yet many businesses still run on websites that were built years ago, load slowly on mobile, and fail to convert visitors into customers.

**53% of mobile users abandon a site that takes more than 3 seconds to load.** That's potential revenue walking out the door every single day.

## What Makes a Website "Modern"?

A modern website isn't just about aesthetics. It's about performance, accessibility, and conversion.

### 1. Core Web Vitals
Google's ranking signals now include page speed, visual stability, and interactivity metrics. A slow site ranks lower — which means less organic traffic.

### 2. Mobile-First Design
Over 65% of web traffic in India comes from mobile devices. Your website must work flawlessly on a 5-inch screen.

### 3. SEO Architecture
A modern site uses semantic HTML, proper heading hierarchy, schema markup, and optimized metadata to rank on Google.

### 4. Conversion-Focused UX
Every element on the page should guide the visitor toward a specific action — a call, a form submission, a purchase.

## The ROI of a Redesign

Clients who've worked with us on website redesigns typically see:
- **40–60% increase in organic traffic** within 3 months
- **2–3x improvement in conversion rates**
- **Significant drop in bounce rate**

## Ready to Upgrade?

If your website was built more than 2 years ago, it's likely holding your business back. [Get in touch with us](/contact) for a free website audit and consultation.`,
  },
  {
    slug: "how-ai-automation-is-transforming-small-businesses",
    title: "How AI & Automation is Transforming Small Businesses",
    excerpt:
      "AI is no longer just for big corporations. Small and mid-sized businesses are using automation to cut costs, save time, and serve customers better.",
    category: "AI & Automation",
    author: "Devendra Lenka",
    date: "2026-06-28",
    readTime: "6 min read",
    image: "/images/blog-ai-automation.jpg",
    content: `## AI Has Crossed the Threshold for SMBs

Three years ago, deploying AI for a small business meant a significant investment in data science talent and infrastructure. Today, with APIs like OpenAI, Gemini, and Claude, any business with a developer can integrate powerful AI capabilities in weeks.

Here's how small and mid-sized businesses are putting AI to work:

## 1. Customer Support Automation

AI chatbots can now handle 70–80% of common customer queries — 24/7, in multiple languages, at near-zero marginal cost. This frees your team for high-value interactions.

**Real example:** A retail client reduced their customer support load by 68% after we deployed a GPT-4 powered chatbot trained on their product catalog and FAQs.

## 2. Document Processing

If your business processes invoices, forms, or contracts manually, AI-powered OCR and extraction can automate 90%+ of this work — eliminating errors and saving dozens of hours per week.

## 3. Personalized Marketing

AI can analyze customer behavior and generate personalized email campaigns, product recommendations, and ad copy at scale — things that previously required a full marketing team.

## 4. Workflow Automation

Tools like n8n, Zapier, and custom-built automation pipelines can connect your tools and automate repetitive workflows — from CRM updates to inventory alerts to reporting.

## Where to Start?

The best approach is to identify your biggest time-wasters. Where are your team members doing repetitive, rule-based tasks? That's almost always the right place to start with automation.

[Talk to our team](/contact) about a free automation audit for your business.`,
  },
  {
    slug: "react-native-vs-flutter-which-to-choose-in-2026",
    title: "React Native vs Flutter: Which to Choose in 2026?",
    excerpt:
      "Both are powerful cross-platform frameworks. But the right choice depends on your team, your product, and your timeline. Here's our honest take.",
    category: "Mobile Development",
    author: "Devendra Lenka",
    date: "2026-05-10",
    readTime: "7 min read",
    image: "/images/blog-mobile-frameworks.jpg",
    content: `## The Cross-Platform Mobile Landscape in 2026

Cross-platform mobile development has matured significantly. Both React Native and Flutter are production-ready, widely adopted, and backed by major tech companies (Meta and Google, respectively). So how do you choose?

## React Native: The Case For

**Best if:** You have a web team that knows React, or your app needs deep integration with existing web infrastructure.

- **JavaScript/TypeScript ecosystem** — your web developers can contribute
- **Huge npm ecosystem** — most third-party integrations already have RN support
- **Closer to native feel** on iOS with the New Architecture (JSI)
- **Expo** simplifies development and deployment dramatically

**Limitations:** Performance-heavy apps (heavy animations, complex graphics) can feel less smooth than Flutter.

## Flutter: The Case For

**Best if:** You want maximum UI consistency across platforms or are building a highly animated, design-forward app.

- **Pixel-perfect UI** across iOS, Android, Web, and Desktop
- **Better performance** for animation-heavy UIs
- **Dart is easy to learn** for most developers
- **Strong adoption** in fintech and consumer apps

**Limitations:** Dart is not widely known, and bridging to native platform APIs can be complex.

## Our Recommendation

At DHM Solutions, we default to **React Native with Expo** for most clients because:

1. Most clients already have web teams familiar with React
2. The ecosystem for third-party libraries is richer
3. Expo has solved most of the deployment complexity

We recommend **Flutter** when the client's primary concern is highly animated UI or they're also targeting Desktop.

Need help deciding? [Let's talk](/contact).`,
  },
  {
    slug: "building-a-brand-identity-for-your-tech-startup",
    title: "Building a Brand Identity for Your Tech Startup",
    excerpt:
      "Your logo is not your brand. Discover what a real brand identity means and how to build one that earns trust and drives growth.",
    category: "Branding",
    author: "Harish Kumar",
    date: "2026-04-22",
    readTime: "5 min read",
    image: "/images/blog-branding-identity.jpg",
    content: `## Your Logo is Just the Beginning

Many founders think branding means designing a logo. It doesn't. Your brand is the sum total of what people think and feel when they encounter your company — your visual identity, your voice, your values, and your product experience.

## The Elements of a Strong Brand Identity

### 1. Brand Strategy
Before any design work, you need to answer: Who are we for? What do we stand for? What makes us different? What's our tone of voice?

### 2. Visual Identity
- **Logo system:** Primary logo, icon mark, and wordmark variants
- **Color palette:** Primary, secondary, and neutral colors with usage rules
- **Typography:** One or two typefaces with clear hierarchy
- **Imagery style:** The kind of photos, illustrations, and graphics you use

### 3. Brand Voice
How do you write? Formal or conversational? Technical or accessible? Your brand voice should be consistent across your website, social media, emails, and documents.

### 4. Brand Guidelines
Document everything in a brand guide. This is what keeps your brand consistent as your team grows.

## Common Mistakes to Avoid

- **Copying competitors** — your brand should be distinctly yours
- **Too many colors** — stick to 2–3 primary brand colors
- **Skipping the strategy** — design without strategy is just decoration
- **Inconsistent application** — use your brand system consistently everywhere

## How We Help

At DHM Solutions, we offer end-to-end branding — from brand strategy workshops to full visual identity systems and brand guideline documents. [Start a conversation with us](/contact).`,
  },
];

// ─── Careers ──────────────────────────────────────────────────────────────────

export interface JobListing {
  id: string;
  title: string;
  type: "Full-Time" | "Part-Time" | "Internship" | "Contract";
  location: string;
  department: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  niceToHave?: string[];
}

export const jobListings: JobListing[] = [];

// ─── Testimonials ────────────────────────────────────────────────────────────

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "DHM Solutions delivered an excellent solution that exceeded our expectations. Professional, creative and always supportive throughout the project.",
    author: "Rajesh Verma",
    role: "CEO, BuildCraft Construction",
  },
];

export interface ClientLogo {
  name: string;
  tagline?: string;
}

export const clientLogos: ClientLogo[] = [
  { name: "EduLearn", tagline: "Learn · Grow" },
  { name: "UrbanMart", tagline: "Shop Smart" },
  { name: "FinServe", tagline: "Finance · Trust" },
  { name: "GreenFood", tagline: "Organic · Grow Fresh" },
];

// ─── Footer Links ─────────────────────────────────────────────────────────────

export interface FooterLink {
  label: string;
  href: string;
}

export interface ContactItem {
  label: string;
  icon: LucideIcon;
  href: string;
}

export const footerQuickLinks: FooterLink[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
];

export const footerServiceLinks: FooterLink[] = [
  { label: "Web Development", href: "/services#web" },
  { label: "Mobile App Development", href: "/services#mobile" },
  { label: "AI & Automation", href: "/services#ai" },
  { label: "Cloud Solutions", href: "/services#cloud" },
  { label: "UI/UX Design", href: "/services#design" },
  { label: "Digital Marketing", href: "/services#marketing" },
  { label: "E-Commerce Solutions", href: "/services#ecommerce" },
  { label: "Branding & Design", href: "/services#branding" },
];

export const footerCompanyLinks: FooterLink[] = [
  { label: "About Us", href: "/about" },
  { label: "Our Team", href: "/about#team" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];

export const footerContactItems: ContactItem[] = [
  { label: "+91 82473 11540", icon: Phone, href: "tel:+918247311540" },
  {
    label: "dhmsolutions9@gmail.com",
    icon: Mail,
    href: "mailto:dhmsolutions9@gmail.com",
  },
  {
    label: "Vizianagaram, Andhra Pradesh, India",
    icon: MapPin,
    href: "#",
  },
];
