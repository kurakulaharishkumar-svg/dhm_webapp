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
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services", hasDropdown: true },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Blog", href: "/blog" },
  { label: "Careers", href: "/careers" },
  { label: "Contact Us", href: "/contact" },
];

// ─── Stats ────────────────────────────────────────────────────────────────────

export interface Stat {
  value: string;
  label: string;
  icon: LucideIcon;
}

export const stats: Stat[] = [
  { value: "10+", label: "Services", icon: Briefcase },
  { value: "2", label: "Projects", icon: Trophy },
  { value: "100%", label: "Client Focused", icon: Users },
  { value: "3", label: "Founders", icon: Users },
];

// ─── Services ────────────────────────────────────────────────────────────────

export interface Service {
  title: string;
  description: string;
  icon: LucideIcon;
}

export const services: Service[] = [
  {
    title: "Web Development",
    description:
      "Fast, responsive and SEO-friendly websites that represent your brand perfectly.",
    icon: Globe,
  },
  {
    title: "Mobile App Development",
    description:
      "Android & iOS apps that deliver seamless performance and great user experience.",
    icon: Smartphone,
  },
  {
    title: "AI & Automation",
    description:
      "Smart automation solutions to save time, reduce costs and scale faster.",
    icon: Bot,
  },
  {
    title: "Cloud Solutions",
    description:
      "Reliable cloud infrastructure and DevOps to keep your business running smoothly.",
    icon: Cloud,
  },
  {
    title: "UI/UX Design",
    description:
      "Beautiful, user-centric designs that create memorable digital experiences.",
    icon: Pencil,
  },
  {
    title: "E-Commerce Solutions",
    description:
      "Secure, scalable and conversion-focused online stores that drive sales.",
    icon: ShoppingCart,
  },
  {
    title: "Digital Marketing",
    description:
      "Grow your brand with SEO, social media, content and performance marketing.",
    icon: Megaphone,
  },
  {
    title: "Branding & Design",
    description:
      "Build a strong brand identity that connects, inspires and stands out.",
    icon: Gem,
  },
];

// ─── Projects ────────────────────────────────────────────────────────────────

export interface Project {
  title: string;
  description: string;
  image: string;
  link: string;
  tag: string;
}

export const projects: Project[] = [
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
];

// ─── Founders ────────────────────────────────────────────────────────────────

export interface Founder {
  name: string;
  role: string;
  image: string;
  linkedin: string;
  github: string;
  email: string;
}

export const founders: Founder[] = [
  {
    name: "Devendra Lenka",
    role: "Co-Founder & CTO",
    image: "/images/founder-devendra-v2.png",
    linkedin: "#",
    github: "#",
    email: "devendra@dhmtechnologies.com",
  },
  {
    name: "Harish Kumar",
    role: "Co-Founder & Creative Head",
    image: "/images/founder-harish-v2.png",
    linkedin: "#",
    github: "#",
    email: "harish@dhmtechnologies.com",
  },
  {
    name: "Meghnadh",
    role: "Co-Founder & COO",
    image: "/images/founder-meghnadh-v2.png",
    linkedin: "#",
    github: "#",
    email: "meghnadh@dhmtechnologies.com",
  },
];

// ─── Testimonials ────────────────────────────────────────────────────────────

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "DHM Technologies delivered an excellent solution that exceeded our expectations. Professional, creative and always supportive throughout the project.",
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
  { label: "Careers", href: "/careers" },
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
  { label: "Careers", href: "/careers" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];

export const footerContactItems: ContactItem[] = [
  { label: "+91 12345 67890", icon: Phone, href: "tel:+911234567890" },
  {
    label: "hello@dhmtechnologies.com",
    icon: Mail,
    href: "mailto:hello@dhmtechnologies.com",
  },
  {
    label: "Hyderabad, Telangana, India",
    icon: MapPin,
    href: "#",
  },
];
