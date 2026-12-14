// ============================================================
//  সব লেখা/তথ্য এখানে — কিছু বদলাতে চাইলে শুধু এই ফাইল এডিট করুন
// ============================================================
import hero from "./assets/hero.webp";
import aboutSuit from "./assets/about-suit.webp";
import workspace from "./assets/workspace.webp";
import greenSuit from "./assets/green-suit.webp";
import smile from "./assets/smile.webp";
import nightWork from "./assets/night-work.webp";

export const images = {
  hero,
  aboutSuit,
  workspace,
  greenSuit,
  smile,
  nightWork,
};

export const profile = {
  firstName: "Mehedi Hasan",
  lastName: "Riyad",
  shortName: "Riyad",
  roles: [
    "Full-Stack Web Developer",
    "UI/UX Designer",
    "Data Science Researcher",
  ],
  headline:
    "Top-Rated Freelance Full-Stack Web Developer, UI/UX Designer & Data Science Researcher.",
  location: "Mirpur, Dhaka, Bangladesh",
  hometown: "Brahmanbaria",
  about:
    "I'm a Software Engineering graduate specializing in Data Science and a Top-Rated Seller on Fiverr, with extensive experience as a full-stack web developer and UI/UX designer. I lead a dedicated development team, building modern, scalable web applications, crafting clean, intuitive user interfaces, and conducting applied machine learning research.",
  email: "riyadhasan787@gmail.com",
  phone: "01627648079",
  phoneIntl: "+8801627648079",
  facebook: "https://www.facebook.com/share/19nLcoyvCj/?mibextid=wwXIfr",
};

export const stats = [
  { value: "Top", suffix: "Rated", label: "Seller on Fiverr" },
  { value: 2, suffix: "", label: "ML research projects" },
  { value: 15, suffix: "", label: "Tools & technologies" },
  { value: 2026, suffix: "", label: "B.Sc. Graduated" },
];

export const skills = [
  {
    key: "design",
    title: "UI/UX & No-Code",
    blurb:
      "Interfaces that feel obvious — from wireframe to pixel-perfect build.",
    items: ["Figma", "Framer", "Webflow", "WordPress"],
  },
  {
    key: "frontend",
    title: "Frontend",
    blurb: "Fast, responsive, animated interfaces with modern React tooling.",
    items: ["JavaScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    key: "backend",
    title: "Backend",
    blurb: "Clean APIs and scalable services that hold up in production.",
    items: ["Node.js", "Express", "Python", "Django", "FastAPI"],
  },
  {
    key: "data",
    title: "Data Science & ML",
    blurb:
      "High-dimensional genomic data analysis and computer-vision robustness.",
    items: ["LASSO", "Random Forest", "SVM-RFE", "XGBoost"],
  },
  {
    key: "tools",
    title: "Dev Environment",
    blurb: "A tidy, reproducible workflow.",
    items: ["VS Code", "PowerShell", "Python venv"],
  },
];

export const marqueeWords = [
  "Figma",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Node.js",
  "Express",
  "Python",
  "Django",
  "FastAPI",
  "Framer",
  "Webflow",
  "WordPress",
  "XGBoost",
  "Random Forest",
];

export const experience = [
  {
    role: "Top-Rated Freelance Full-Stack Web Developer & UI/UX Designer",
    org: "Fiverr — Top-Rated Seller",
    period: "Present",
    points: [
      "Designing user interfaces that are clean, intuitive and conversion-focused.",
      "Developing full-stack web applications from database to deployment.",
      "Leading a small development team to deliver high-quality client projects globally.",
    ],
  },
];

export const education = {
  degree: "B.Sc. in Software Engineering",
  major: "Major in Data Science",
  institution: "Daffodil International University (DIU)",
  year: "2026",
};

export const projects = [
  {
    name: "CinemaBuzz",
    date: "January 2026",
    role: "UI/UX & Brand Designer",
    description:
      "Designed the complete user-experience layouts, brand logos and digital profile assets for a social media identity platform.",
    tags: ["UX Layouts", "Brand Identity", "Logo Design", "Social Assets"],
  },
];

export const research = [
  {
    no: "01",
    kind: "genomics",
    title:
      "Integrating Machine Learning for High-Dimensional Genomic Data Analysis in Personalized Medicine",
    focus:
      "Evaluating feature-selection and classification models on high-dimensional genomic datasets for precision healthcare applications.",
    tags: [
      "LASSO",
      "Random Forest",
      "SVM-RFE",
      "XGBoost",
      "Precision Healthcare",
    ],
  },
  {
    no: "02",
    kind: "vision",
    title:
      "Beyond Clean Accuracy: Controlled Synthetic Corruption Evaluation and Corruption-Aware Training for Plant Disease Classification",
    focus:
      "Investigating model robustness under real-world visual degradations through controlled synthetic corruption benchmarks and corruption-aware training for automated plant-disease detection.",
    tags: ["Computer Vision", "Robustness", "Benchmarking", "Agri-AI"],
  },
];

export const interests = [
  {
    title: "AI & Emerging Web",
    text: "Exploring where machine learning meets the modern web.",
  },
  {
    title: "Game Development",
    text: "A long-term technical aspiration — building worlds, not just pages.",
  },
  {
    title: "Global Collaboration",
    text: "English communication and working with clients across time zones.",
  },
];

export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "research", label: "Research" },
  { id: "contact", label: "Contact" },
];
