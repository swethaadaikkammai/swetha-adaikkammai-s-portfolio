import { useState, useEffect, useLayoutEffect, useRef } from "react";
import {
  Linkedin, ExternalLink, Github, ArrowLeft, ArrowRight, MapPin,
  BookOpen, Code2, Heart, Award, GraduationCap,
  Briefcase, Layers, Contrast, Menu, X,
  Database, Brain, PenTool, TrendingUp, ShieldAlert, Presentation, Cpu, Globe, Wrench,
  Users, Trophy, Headphones, Palette, Sparkles, Languages, HeartHandshake,
} from "lucide-react";
import myPhoto from "./assets/me2.png";
import logo from "./assets/logo.png";
import vitMeritScholarship from "./assets/vit-merit-scholarship.jpg";
import harvardCs50Certificate from "./assets/harvard-cs50-certificate.jpg";
import harvardCybersecurityCertificate from "./assets/harvard-cybersecurity-certificate.jpg";
import starpupilaward from "./assets/star-pupil-award.jpg";
import courseraBusinessAnalysisCertificate from "./assets/coursera-business-analysis-certificate.jpg";
import commonwealthbank from "./assets/commonwealth-bank-certificate.jpg";
import standardchartered from "./assets/standard-chartered-certificate.jpg";
import wellsfargo from "./assets/wells-fargo-certificate.jpg";
import awssolutionsarchitect from "./assets/aws-solutions-architecture.jpg";
import aipendo from "./assets/aipendo.jpg";

// ─── Design tokens ──────────────────────────────────────────────────────────
// One typeface (system SF on Apple devices, Inter elsewhere), no italics,
// two corner radii (cards + inner tiles); pills stay fully round.
const FONT = "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'Inter', 'Helvetica Neue', Arial, sans-serif";
const MONO = FONT;
const HAND = FONT;
// Signature-style script font, used to match the logo
const SCRIPT = "'Mrs Saint Delafield', 'Snell Roundhand', cursive";
const RADIUS = 24;
const RADIUS_SM = 12;

// ─── Color mode ─────────────────────────────────────────────────────────────
// "Professional mode" drops a grayscale filter over the whole page.
type Mode = "actual" | "pro";
interface Pal {
  page: string; card: string; cardFg: string; muted: string;
  dark: string; darkFg: string; accent: string; accentFg: string;
  border: string; folder: string[];
}

// Deep red · black · white · off-white
const RED_DEEP = "#5C0F1B";
const RED_WINE = "#7B1626";
const RED_BRIGHT = "#A3202F";
const BLACK = "#140709";
const NIGHT = "#0B0506";
const OFFWHITE = "#F3ECE3";
const ACCENT_LIGHT = "#D2475B";

const FOLDERS = ["#7B1626", "#1A0A0D", "#A3202F", "#4A0B16", "#5C0F1B", "#2A0D12", "#8E1B2D", "#3B0A12"];

// Palette used on light sections
const LIGHT: Pal = {
  page: "#FFFFFF",
  card: "#FFFFFF",
  cardFg: "#1A0A0D",
  muted: "#6E5F62",
  dark: "#2A0D12",
  darkFg: OFFWHITE,
  accent: "#A3202F",
  accentFg: OFFWHITE,
  border: "rgba(26,10,13,0.10)",
  folder: FOLDERS,
};
// Palette used on dark sections
const DARK: Pal = {
  page: NIGHT,
  card: "#150A0C",
  cardFg: "#F5EFE8",
  muted: "#A39497",
  dark: "#F5EFE8",
  darkFg: BLACK,
  accent: ACCENT_LIGHT,
  accentFg: OFFWHITE,
  border: "rgba(245,239,232,0.12)",
  folder: FOLDERS,
};
const CREAM = OFFWHITE;
const INK = BLACK;
const NAV_H = 48; // fixed nav height in px (full-width glass bar)

// mixed dark + light cards (projects, work, KPIs)
const CARD_COLORS = ["#7B1626", "#1A0A0D", "#F3ECE3", "#5C0F1B", "#A3202F", "#EADFD3", "#2A0D12", "#E7D8CC", "#4A0B16"];

// ─── Color helpers ──────────────────────────────────────────────────────────
const lum = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
};
const isDark = (hex: string) => lum(hex) < 0.5;
const fgOn = (hex: string) => (isDark(hex) ? OFFWHITE : INK); // readable text color
const grad = (hex: string, a = 145) => // any solid -> gradient
  `linear-gradient(${a}deg, ${hex} 0%, color-mix(in srgb, ${hex} ${isDark(hex) ? 58 : 84}%, ${isDark(hex) ? "#000" : "#8E1B2D"}) 100%)`;
const chipBg = (hex: string) => (isDark(hex) ? "rgba(243,236,227,0.14)" : "rgba(20,7,9,0.08)");

// ─── Data ───────────────────────────────────────────────────────────────────
const about = {
  name: "Swetha Adaikkammai",
  role: "Student | Aspiring Data / Business Analyst & Product Designer | ML Enthusiast | Community Builder",
  headline: "Creating things that matter, at the intersection of business, design & tech.",
  bio: "Passionate Student, aspiring Data / Business Analyst, Product Designer, ML Enthusiast and a Community Builder with a keen interest in solving real-world problems through innovation, user-centric design, and strategic thinking. I enjoy building meaningful projects, creating impactful experiences, and contributing to communities that drive positive change.",
  location: "Bangalore, India",
  email: "swethaadaikks@gmail.com",
  linkedin: "https://www.linkedin.com/in/swetha-adaikkammai-aba99428a",
  phone: "+91 7010734009",
  instagram: "swethaa.29",
  resume: "https://drive.google.com/file/d/1sPMXtWq0CI2MeNiQPnqyoCQlK-2gyWgP/view?usp=sharing",
  stat1val: "4+", stat1label: "Projects",
  stat2val: "5+", stat2label: "Months of Working Experience",
  stat3val: "6+", stat3label: "Years of Coding",
};

const EDUCATION = [
  { id: 1, institution: "Vellore Institute of Technology", degree: "Integrated M.Tech Software Engineering", year: "2023 – 2028", score: "9.42 / 10", details: "Relevant coursework: Machine Learning, AI, Data Structures, Algorithms, Web Development, Database Systems, Requirement Analysis" },
  { id: 2, institution: "Christ Junior College", degree: "Higher Secondary: Science (PCM + CS)", year: "2021 – 2023", score: "95.4%", details: "Relevant coursework: Physics, Chemistry, Mathematics, Computer Science, Languages" },
  { id: 3, institution: "Christ School ICSE", degree: "High School", year: "2011 – 2021", score: "98.2%", details: "Relevant coursework: Sciences, Computer Science, Social, Mathematics" },
];

const WORK_EXPERIENCE = [
  { id: 1, title: "Toyota Kirloskar Motor Pvt. Ltd", tech: "Power BI · Power Apps · Python · Jupyter · HTML · CSS · JavaScript", description: "Collaborated with stakeholders to analyze business requirements, derive data-driven insights, and develop Power Apps solutions that streamlined workflows and improved productivity.", link: "https://drive.google.com/file/d/1RppIGxtVAnBZ9v0QtSGPyy6R1Xp4YvNe/view?usp=sharing", year: "2026", tag: "Intern" },
  { id: 2, title: "DARIS", tech: "Figma · PRD", description: "Contributed to IIHS website redevelopment with UI/UX and responsive design improvements, and worked with luxury furniture brand The August Company on social media creatives and website design.", link: "https://drive.google.com/file/d/1HDTJzccPqEhlQj0R02OvJNeFjVOMd0_F/view?usp=sharing", year: "2026", tag: "Interface Specialist Intern" },
  { id: 3, title: "Samsung Research and Development Centre", tech: "Python · Image Processing · ML · AI", description: "Currently working on a Image Classification of Mobile UI Screenshots using ML", link: "https://drive.google.com/file/d/1HDTJzccPqEhlQj0R02OvJNeFjVOMd0_F/view?usp=sharing", year: "2026", tag: "Research and Development Intern" },
];

const SKILLS = [
  { id: 1, category: "Data & Analytics", skills: ["Python", "Jupyter", "SQL", "PostgreSQL", "MySQL", "MongoDB", "Power BI", "Tableau", "Excel"] },
  { id: 2, category: "Machine Learning & AI", skills: ["Pandas", "NumPy", "Scikit-learn", "PyTorch", "TensorFlow", "Reinforcement Learning", "LLM", "RAG", "NLP"] },
  { id: 3, category: "Design & Product", skills: ["Figma", "Product Analysis", "PRD Writing", "UI/UX", "Wireframing"] },
  { id: 4, category: "Business & Risk", skills: ["Risk Assessment", "Financial Modeling", "Business Communication", "PowerPoint"] },
  { id: 5, category: "Core CS", skills: ["Java", "C/C++", "OOPs", "DBMS", "Networking"] },
  { id: 6, category: "Web", skills: ["HTML", "CSS", "JavaScript", "React"] },
  { id: 7, category: "Tools & Platforms", skills: ["Git", "GitHub", "Power Apps", "Docker", "Kubernetes"] },
  { id: 8, category: "Languages", skills: ["English", "Tamil", "Hindi", "Kannada", "Korean"] },
];

const PROJECTS = [
  { id: 1, title: "DC Studios", tech: "React · TypeScript · FastAPI · PostgreSQL · Capacitor", description: "Built a full-stack studio reservation portal and Android APK with role-based permissions, approval workflows, and rolling 72-hour conflict-free slot scheduling for VIT dance teams.", link: "https://github.com/swethaadaikkammai/dc-studios", year: "2026", tag: "Full-Stack · Web & Android App" },
  { id: 2, title: "Uplift Modeling for Targeted Marketing", tech: "Python · Scikit-learn · CausalML · Pandas", description: "Built an uplift model to identify persuadable customers, directing marketing spend toward users who convert because of the campaign rather than those who'd convert anyway — maximizing incremental revenue.", link: "https://github.com", year: "2026", tag: "Marketing Analytics · Causal Inference" },
  { id: 3, title: "Price Elasticity Estimation Under Confounding", tech: "Python · Statsmodels · Instrumental Variables", description: "Estimated price elasticity of demand while correcting for confounding factors using instrumental variable and causal inference techniques, avoiding biased elasticity estimates from naive regression.", link: "https://github.com", year: "2026", tag: "Econometrics · Pricing Strategy" },
  { id: 4, title: "Regime-Dependent Correlation Breakdown Detector", tech: "Python · Pandas · Rolling Correlation · Regime-Switching Models", description: "Detects periods where asset correlations spike during market stress, exposing the 'diversification illusion' — portfolios that look diversified in calm markets but collapse together in a crisis.", link: "https://github.com", year: "2026", tag: "Quantitative Finance · Risk Management" },
  { id: 5, title: "Prediction Market for Corporate Events", tech: "Python · Financial Ratios · Governance Data · Classification Models", description: "Built a model estimating the probability of specific corporate events — dividend cuts, credit downgrades, CEO departures — using financial ratios and governance data.", link: "https://github.com", year: "2026", tag: "Corporate Finance · Predictive Modeling" },
  { id: 6, title: "High-Frequency Competitor Price Matching Engine", tech: "Python · Deep Q-Networks · Reinforcement Learning · Simulation", description: "Developed a dynamic pricing agent using DQN, with state space covering inventory, time-to-expiration, and competitor prices, trained to maximize gross margin instead of just matching competitor moves.", link: "https://github.com", year: "2026", tag: "Reinforcement Learning · Dynamic Pricing" },
  { id: 7, title: "Graph Analytics for Financial Fraud & AML", tech: "Python · NetworkX · Neo4j · PyTorch Geometric", description: "Modeled financial transactions as a directed graph to catch multi-hop money laundering networks and mule accounts using PageRank, Louvain community detection, and GNNs — patterns row-by-row SQL misses.", link: "https://github.com", year: "2026", tag: "Graph Analytics · Financial Forensics" },
  { id: 8, title: "Motor Company Sales War Room with a What-If Simulator", tech: "Power BI · Python · Scenario Simulation", description: "Interactive sales war room with a what-if simulator for a motor company — enabling stakeholders to model business outcomes across pricing, volume, and channel mix levers.", link: "https://github.com", year: "2026", tag: "Business Analytics · Simulation" },
  { id: 9, title: "NYC Airbnb Analytics", tech: "Jupyter · Python · MySQL · Power BI", description: "An interactive dashboard web application that solves a real business problem. Gives business insights and improvements for success.", link: "https://github.com", year: "2026", tag: "Business Analytics" },
  { id: 10, title: "Zepto PRD and Freshness Badge Indicator", tech: "Figma · PRD", description: "Product requirements document and UI/UX design for Zepto's freshness badge indicator feature — communicating produce quality to shoppers at a glance.", link: "https://github.com", year: "2026", tag: "UI/UX · Product Design" },
];
const PROJECT_COLORS = CARD_COLORS;

const VOLUNTEERING = [
  { id: 1, org: "YFS — Youth For Seva", role: "Programme Volunteer", period: "2024 – Present", description: "Participated in 10+ online community outreach events including literacy drives, cleanliness campaigns, and health awareness programs reaching 500+ beneficiaries." },
  { id: 2, org: "Connect For", role: "Teaching and Study Material Preparation Volunteer", period: "2025 – Present", description: "Mentored underprivileged students. Made audiobooks for blind children." },
];

const EXTRAS = [
  { id: 1, title: "Vice Chairperson", org: "VIT Dance Club", period: "2025 – Present", description: "Led a team of 300 to participate in nationwide fests, organize workshops and events. Grew membership by 30%." },
  { id: 2, title: "Senior Core", org: "Pixelate", period: "2024 – 2025", description: "Learned and managed design activities for the club." },
  { id: 3, title: "Design Coordinator", org: "Gravitas-2025, VIT Vellore", period: "2025", description: "Social media and merch designs for college tech fest Gravitas'25." },
];

const ACHIEVEMENTS = [
  { id: 1, num: "01", tag: "Award", title: "Star Pupil of the Batch", org: "Christ School, ICSE", description: "Awarded for outstanding academic and extracurricular performance across the graduating batch.", link: null as string | null, image: starpupilaward as string | null },
  { id: 2, num: "02", tag: "Certificate", title: "Merit Scholarship Holder", org: "Vellore Institute of Technology", description: "Awarded for consistently maintaining a top 6 CGPA (9.42) ranking in my batch through every semester to date.", link: "https://drive.google.com/file/d/1GBknM4d2qpZbCHBVaQjMAxzzUrmcNCPb/view?usp=sharing", image: vitMeritScholarship as string | null },
  { id: 3, num: "03", tag: "Certificate", title: "Introduction to Computer Science", org: "Harvard", description: "Completed Harvard's CS50 course, building a foundation in algorithms, data structures, and problem-solving across C, Python, SQL, and web development.", link: "https://drive.google.com/file/d/1GfMIjuwxPXD_bPt_nUF9An8uVX8d5cXP/view?usp=sharing", image: harvardCs50Certificate as string | null },
  { id: 4, num: "04", tag: "Certificate", title: "CyberSecurity", org: "Harvard", description: "Completed Harvard's CyberSecurity course, gaining foundational knowledge in cybersecurity principles and practices.", link: "https://drive.google.com/file/d/14hN8GaGFF0OEf0CSZ4zL7JYzbHMuZB5M/view?usp=sharing", image: harvardCybersecurityCertificate as string | null },
  { id: 5, num: "05", tag: "Certificate", title: "Business Analysis & Process Management", org: "Coursera", description: "Completed a comprehensive course on business analysis and process management.", link: "https://drive.google.com/file/d/1kURTYlWs9es02VHJ9FZ6R35O4TJ4P8p7/view?usp=sharing", image: courseraBusinessAnalysisCertificate as string | null },
  { id: 6, num: "06", tag: "Certificate", title: "Introduction to Data Science", org: "Commonwealth Bank", description: "Completed a intensive data analysis job simulation in a Commonwealth Bank environment.", link: "https://drive.google.com/file/d/1c5JVZr9r1fFxmzdTysHywDkqsmJ9nHEE/view?usp=sharing", image: commonwealthbank as string | null },
  { id: 7, num: "07", tag: "Certificate", title: "Credit Analysis", org: "Standard Chartered", description: "Completed a comprehensive job simulation on credit data analytics and its applications in fintech.", link: "https://drive.google.com/file/d/1VLIvh4AUCnMBsAHmNiRY0WQHKZPXniE4/view?usp=sharing", image: standardchartered as string | null },
  { id: 8, num: "08", tag: "Certificate", title: "Software Engineering", org: "Wells Fargo", description: "Completed a comprehensive course on software engineering principles and practices.", link: "https://drive.google.com/file/d/1_y93YZGDNKXAtKtChk81T7pQA2AHkwTV/view?usp=sharing", image: wellsfargo as string | null },
  { id: 9, num: "09", tag: "Certificate", title: "AWS Solutions Architect", org: "Amazon Web Services", description: "Completed a comprehensive course on AWS solutions architecture principles and practices.", link: "https://drive.google.com/file/d/1IiVlxJqvqYkOVvdhedr0EMszkc9tvZg3/view?usp=sharing", image: awssolutionsarchitect as string | null },
  { id: 10, num: "10", tag: "Certificate", title: "AI for Product Management", org: "Google Cloud", description: "Completed a comprehensive course on AI and its use in product management.", link: "https://drive.google.com/file/d/1rI7sdZjCRcLwCnkXYw33Hk9NqSKehaw4/view?usp=sharing", image: aipendo as string | null },
];

// Shared content width for every section.
const CONTAINER = "w-full max-w-[1280px] mx-auto px-6 lg:px-12";

// ─── Motion system ──────────────────────────────────────────────────────────
const MOTION = {
  ease: "cubic-bezier(0.22, 1, 0.36, 1)",
  fast: "180ms",
  normal: "350ms",
  slow: "650ms",
  reveal: "750ms",
};

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return reduced;
}

function useInView<T extends HTMLElement>(rootMargin = "0px 0px -10% 0px") {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15, rootMargin }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [rootMargin]);
  return { ref, inView };
}

function Reveal({
  children, delay = 0, y = 26, className = "", style = {},
}: {
  children: React.ReactNode; delay?: number; y?: number; className?: string; style?: React.CSSProperties;
}) {
  const reduced = usePrefersReducedMotion();
  const { ref, inView } = useInView<HTMLDivElement>();
  const shown = inView || reduced;
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? "translateY(0)" : `translateY(${y}px)`,
        filter: shown ? "blur(0px)" : "blur(4px)",
        transition: reduced
          ? `opacity ${MOTION.normal} ${MOTION.ease}`
          : `opacity ${MOTION.reveal} ${MOTION.ease} ${delay}ms, transform ${MOTION.reveal} ${MOTION.ease} ${delay}ms, filter ${MOTION.reveal} ${MOTION.ease} ${delay}ms`,
        willChange: "opacity, transform",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function useContainerPointer<T extends HTMLElement>(disabled = false) {
  const ref = useRef<T | null>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const el = ref.current;
    if (!el || disabled) return;
    let raf = 0;
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setPos({ x, y }));
    };
    const onLeave = () => setPos({ x: 0, y: 0 });
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, [disabled]);
  return { ref, pos };
}

function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const doc = document.documentElement;
        const max = doc.scrollHeight - doc.clientHeight;
        setProgress(max > 0 ? Math.min(1, Math.max(0, doc.scrollTop / max)) : 0);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);
  return progress;
}

function useScrolled(threshold = 28) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0] ?? "");
  const key = ids.join("|");
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const obs = new IntersectionObserver(
      (entries) => { entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); }); },
      { rootMargin: "-42% 0px -50% 0px", threshold: [0, 1] }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return active;
}

function AnimatedCTA({
  href, onClick, children, bg, fg, className = "", external = true, as, style = {},
}: {
  href?: string; onClick?: () => void; children: React.ReactNode; bg: string; fg: string;
  className?: string; external?: boolean; as?: "button"; style?: React.CSSProperties;
}) {
  const Tag: any = as === "button" || !href ? "button" : "a";
  return (
    <Tag
      href={href}
      onClick={onClick}
      target={href && external ? "_blank" : undefined}
      rel={href && external ? "noopener noreferrer" : undefined}
      className={`group inline-flex items-center gap-2 font-medium rounded-full active:scale-[0.98] hover:-translate-y-[2px] ${className}`}
      style={{ background: bg, color: fg, transitionProperty: "transform", transitionDuration: MOTION.normal, transitionTimingFunction: MOTION.ease, ...style }}
    >
      {children}
    </Tag>
  );
}

function UnderlineLink({
  href, children, color, className = "", external = true, style = {},
}: { href: string; children: React.ReactNode; color: string; className?: string; external?: boolean; style?: React.CSSProperties }) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`group relative inline-flex items-center gap-1.5 w-fit ${className}`}
      style={{ color, ...style }}
    >
      {children}
      <span
        className="absolute left-0 -bottom-0.5 h-px w-full origin-left scale-x-0 group-hover:scale-x-100"
        style={{ background: color, transition: `transform ${MOTION.normal} ${MOTION.ease}` }}
      />
    </a>
  );
}

// Lift-on-hover card (no tilt: calmer, more product-page).
function PinboardCard({
  children, className = "", style = {},
}: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className={`group ${className}`}
      style={{
        transform: hover ? "translateY(-6px)" : "translateY(0px)",
        transition: `transform ${MOTION.slow} ${MOTION.ease}, box-shadow ${MOTION.slow} ${MOTION.ease}`,
        boxShadow: hover ? "0 28px 48px -20px rgba(20,7,9,0.45)" : "0 4px 24px -8px rgba(20,7,9,0.18)",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function FolderReveal({ open, children }: { open: boolean; children: React.ReactNode }) {
  return (
    <div style={{ display: "grid", gridTemplateRows: open ? "1fr" : "0fr", transition: `grid-template-rows ${MOTION.slow} ${MOTION.ease}` }}>
      <div style={{ overflow: "hidden", opacity: open ? 1 : 0, transform: open ? "translateY(0)" : "translateY(-6px)", transition: `opacity ${MOTION.normal} ${MOTION.ease} ${open ? "120ms" : "0ms"}, transform ${MOTION.normal} ${MOTION.ease} ${open ? "120ms" : "0ms"}` }}>
        {children}
      </div>
    </div>
  );
}

// ─── Shared bits ────────────────────────────────────────────────────────────

// Full-bleed section, at least one screen tall (minus nav).
// Content is TOP-aligned so every section heading lands at the same spot.
// Tones alternate light / dark like an Apple product page.
function Section({ id, p, tone = "white", children }: { id?: string; p: Pal; tone?: "white" | "cream" | "dark"; children: React.ReactNode }) {
  const bg =
    tone === "dark" ? `linear-gradient(180deg, ${NIGHT} 0%, #14090C 100%)`
    : tone === "cream" ? "linear-gradient(180deg, #F8F4EF 0%, #EFE7DD 100%)"
    : "#FFFFFF";
  return (
    <section
      id={id}
      className="w-full flex items-start"
      style={{
        background: bg,
        color: p.cardFg,
        minHeight: `calc(100vh - ${NAV_H}px)`,
        scrollMarginTop: NAV_H,
      }}
    >
      <div className={`${CONTAINER} pt-20 pb-20 lg:pt-28 lg:pb-28`}>{children}</div>
    </section>
  );
}

// One heading style for every section: large, tight, calm.
function SectionHeader({
  p, title, sub,
}: { p: Pal; icon?: React.ComponentType<any>; title: string; sub?: string }) {
  return (
    <div className="mb-12 lg:mb-14">
      <h2
        className="text-4xl lg:text-[56px] font-semibold mb-4 leading-[1.05]"
        style={{ letterSpacing: "-0.035em" }}
      >
        {title}
      </h2>
      {sub && <p style={{ color: p.muted }} className="text-lg lg:text-xl leading-relaxed max-w-2xl">{sub}</p>}
    </div>
  );
}

// ─── Professional-mode switch ───────────────────────────────────────────────
function ModeSwitch({ mode, setMode, p, dark = false }: { mode: Mode; setMode: (m: Mode) => void; p: Pal; dark?: boolean }) {
  const isPro = mode === "pro";
  const iconColor = dark ? "#FFFFFF" : p.cardFg;
  const trackOff = dark ? "rgba(255,255,255,0.18)" : `${p.cardFg}22`;
  const trackOn = dark ? ACCENT_LIGHT : p.dark;
  return (
    <button
      onClick={() => setMode(isPro ? "actual" : "pro")}
      className="flex items-center gap-1.5 pl-1 group"
      aria-label="Toggle professional (black & white) mode"
      title={isPro ? "Professional mode: on" : "Professional mode: off"}
    >
      <Contrast size={13} style={{ color: iconColor, opacity: isPro ? 1 : 0.5 }} />
      <span
        className="relative w-8 h-[18px] rounded-full transition-colors duration-300 flex items-center px-0.5"
        style={{ background: isPro ? trackOn : trackOff }}
      >
        <span
          className="w-3.5 h-3.5 rounded-full transition-transform duration-300"
          style={{ background: "#fff", transform: isPro ? "translateX(14px)" : "translateX(0)" }}
        />
      </span>
    </button>
  );
}

// ─── Navbar: full-width frosted glass bar, links centered via a 3-column grid
type NavItem = { id: string; label: string };

function NavBar({
  p, mode, setMode, nav, active, scrollTo, progress, scrolled, enter,
}: {
  p: Pal; mode: Mode; setMode: (m: Mode) => void; nav: NavItem[]; active: string;
  scrollTo: (id: string) => void; progress: number; scrolled: boolean;
  enter: (delayMs: number, y?: number) => React.CSSProperties;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [hoverId, setHoverId] = useState<string | null>(null);
  const [rect, setRect] = useState<{ left: number; width: number } | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const target = hoverId ?? active;

  useLayoutEffect(() => {
    const measure = () => {
      const btn = btnRefs.current[target];
      const row = rowRef.current;
      if (!btn || !row) { setRect(null); return; }
      const b = btn.getBoundingClientRect();
      const r = row.getBoundingClientRect();
      setRect({ left: b.left - r.left, width: b.width });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [target]);

  const go = (id: string) => { setMenuOpen(false); scrollTo(id); };

  return (
    <nav
      className="sticky top-0 z-50 w-full"
      style={{
        height: NAV_H,
        background: scrolled ? "rgba(11,5,6,0.82)" : "rgba(11,5,6,0.5)",
        backdropFilter: "saturate(180%) blur(20px)",
        WebkitBackdropFilter: "saturate(180%) blur(20px)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        transition: `background ${MOTION.normal} ${MOTION.ease}`,
        ...enter(0, -10),
      }}
    >
      <div className="relative h-full w-full max-w-[1280px] mx-auto px-5 lg:px-12 grid grid-cols-2 md:grid-cols-[1fr_auto_1fr] items-center gap-4">
        {/* left: logo */}
        <button onClick={() => go("intro")} className="flex items-center justify-self-start h-full" aria-label="Back to top">
          <img src={logo} alt="Logo" className="h-12 w-auto" />
        </button>

        {/* center: links */}
        <div
          ref={rowRef}
          onMouseLeave={() => setHoverId(null)}
          className="hidden md:flex items-center gap-0.5 relative justify-self-center"
        >
          {rect && (
            <span
              aria-hidden
              className="absolute top-1/2 -translate-y-1/2 h-7 rounded-full pointer-events-none"
              style={{
                left: rect.left,
                width: rect.width,
                background: hoverId && hoverId !== active ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.14)",
                transition: `left ${MOTION.normal} ${MOTION.ease}, width ${MOTION.normal} ${MOTION.ease}, background ${MOTION.normal} ${MOTION.ease}`,
              }}
            />
          )}
          {nav.map((n) => {
            const isTarget = target === n.id;
            return (
              <button
                key={n.id}
                ref={(el) => { btnRefs.current[n.id] = el; }}
                onClick={() => go(n.id)}
                onMouseEnter={() => setHoverId(n.id)}
                onFocus={() => setHoverId(n.id)}
                onBlur={() => setHoverId(null)}
                className="relative text-[13px] font-medium px-3.5 py-1.5 rounded-full whitespace-nowrap"
                style={{
                  color: isTarget ? "#fff" : "rgba(255,255,255,0.62)",
                  transition: `color ${MOTION.fast} ${MOTION.ease}`,
                }}
              >
                {n.label}
              </button>
            );
          })}
        </div>

        {/* right: mode, linkedin, burger */}
        <div className="flex items-center gap-3 justify-self-end">
          <ModeSwitch mode={mode} setMode={setMode} p={p} dark />
          <AnimatedCTA href={about.linkedin} bg={OFFWHITE} fg={INK} className="text-xs px-4 py-1.5">
            <Linkedin size={12} /> <span className="hidden sm:inline">LinkedIn</span>
          </AnimatedCTA>
          <button
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="md:hidden w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background: "rgba(255,255,255,0.10)", color: "#fff" }}
          >
            {menuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {/* scroll progress, hairline along the bottom edge */}
      <span
        aria-hidden
        className="absolute left-0 right-0 bottom-0 h-px pointer-events-none"
        style={{ background: "rgba(255,255,255,0.04)" }}
      >
        <span
          className="block h-full"
          style={{ width: `${progress * 100}%`, background: ACCENT_LIGHT, transition: "width 120ms linear" }}
        />
      </span>

      {/* mobile dropdown */}
      <div
        className="md:hidden absolute left-0 right-0 top-full overflow-hidden"
        style={{
          background: "rgba(11,5,6,0.96)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(255,255,255,0.10)",
          opacity: menuOpen ? 1 : 0,
          transform: menuOpen ? "translateY(0)" : "translateY(-8px)",
          pointerEvents: menuOpen ? "auto" : "none",
          transition: `opacity ${MOTION.normal} ${MOTION.ease}, transform ${MOTION.normal} ${MOTION.ease}`,
        }}
      >
        <div className="p-3 grid grid-cols-2 gap-1">
          {nav.map((n) => (
            <button
              key={n.id}
              onClick={() => go(n.id)}
              className="text-left text-sm px-4 py-3 rounded-[12px]"
              style={{
                color: active === n.id ? "#fff" : "rgba(255,255,255,0.7)",
                background: active === n.id ? "rgba(255,255,255,0.12)" : "transparent",
              }}
            >
              {n.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

// ─── Animated, count-up stat ────────────────────────────────────────────────
function StatCounter({ value, label, p }: { value: string; label: string; p: Pal }) {
  const ref = useRef<HTMLDivElement>(null);
  const [display, setDisplay] = useState(0);
  const [settled, setSettled] = useState(false);
  const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
  const target = match ? parseFloat(match[1]) : 0;
  const suffix = match ? match[2] : "";

  useEffect(() => {
    let started = false;
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started) {
            started = true;
            const start = performance.now();
            const duration = 1200;
            const tick = (now: number) => {
              const progress = Math.min((now - start) / duration, 1);
              setDisplay(Math.floor(progress * target));
              if (progress < 1) {
                requestAnimationFrame(tick);
              } else {
                setDisplay(target);
                setSettled(true);
                window.setTimeout(() => setSettled(false), 260);
              }
            };
            requestAnimationFrame(tick);
          }
        });
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [target]);

  return (
    <div ref={ref}>
      <p
        className="text-3xl font-semibold tracking-tight tabular-nums inline-block"
        style={{ transform: settled ? "scale(1.08)" : "scale(1)", transition: `transform 260ms ${MOTION.ease}` }}
      >
        {display}{suffix}
      </p>
      <p style={{ color: p.muted }} className="text-xs mt-0.5">{label}</p>
    </div>
  );
}

// ─── Fit-to-viewport helpers (desktop only) ────────────────────────────────
function useFitScale(refH = 860, maxScale = 0.85) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState({
    scale: 1, D: 1300, h: 0,
    on: typeof window !== "undefined" && window.innerWidth >= 1024,
  });
  useLayoutEffect(() => {
    const calc = () => {
      const outer = outerRef.current, inner = innerRef.current;
      if (!outer || !inner) return;
      if (window.innerWidth < 1024) { setFit((f) => (f.on ? { scale: 1, D: 1300, h: 0, on: false } : f)); return; }
      const cw = outer.clientWidth;
      const byHeight = (window.innerHeight - NAV_H - 80) / refH;
      const sc = Math.max(0.5, Math.min(maxScale, byHeight, cw / 1250));
      const D = cw / sc;
      const nh = inner.offsetHeight;
      setFit((f) => (f.on && Math.abs(f.scale - sc) < 0.001 && Math.abs(f.D - D) < 1 && Math.abs(f.h - nh * sc) < 1 ? f : { scale: sc, D, h: nh * sc, on: true }));
    };
    calc();
    const ro = new ResizeObserver(calc);
    if (outerRef.current) ro.observe(outerRef.current);
    if (innerRef.current) ro.observe(innerRef.current);
    window.addEventListener("resize", calc);
    return () => { ro.disconnect(); window.removeEventListener("resize", calc); };
  }, [refH, maxScale]);
  return { outerRef, innerRef, fit };
}

function FitStage({ children, refH, maxScale = 0.85, className = "" }: { children: React.ReactNode; refH: number; maxScale?: number; className?: string }) {
  const { outerRef, innerRef, fit } = useFitScale(refH, maxScale);
  return (
    <div ref={outerRef} className={`relative w-full ${className}`} style={fit.on ? { height: fit.h } : undefined}>
      <div
        ref={innerRef}
        style={fit.on ? { position: "absolute", top: 0, left: 0, width: fit.D, transformOrigin: "top left", transform: `scale(${fit.scale})` } : undefined}
      >
        {children}
      </div>
    </div>
  );
}

// ─── Landing: exactly one screen tall, "This is my PORTFOLIO" + 3 pills ────
function IntroBanner({ enter }: { enter: (delayMs: number, y?: number) => React.CSSProperties }) {
  return (
    <div
      className="relative w-full overflow-hidden flex items-center justify-center text-center"
      style={{
        height: "100svh",
        minHeight: 420,
        background: `radial-gradient(110% 80% at 50% 0%, ${RED_WINE} 0%, #2E0910 42%, ${NIGHT} 100%)`,
        // fade only (no slide) so no white strip shows above the landing on load
        opacity: enter(150).opacity,
        transition: `opacity 650ms ${MOTION.ease} 150ms`,
      }}
    >
      {/* thin outlined circles */}
      <div
        aria-hidden
        className="absolute rounded-full pointer-events-none"
        style={{
          width: "min(110vw, 120vh)", height: "min(110vw, 120vh)",
          left: "50%", top: "50%", transform: "translate(-50%, -50%)",
          border: "1px solid rgba(243,236,227,0.10)",
        }}
      />
      <div
        aria-hidden
        className="absolute rounded-full pointer-events-none"
        style={{
          width: "min(70vw, 80vh)", height: "min(70vw, 80vh)",
          left: "50%", top: "50%", transform: "translate(-50%, -50%)",
          border: "1px solid rgba(243,236,227,0.08)",
        }}
      />
      {/* soft red glow */}
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
        style={{ width: "min(80vw, 90vh)", height: "min(80vw, 90vh)", background: `radial-gradient(circle, ${RED_BRIGHT}40 0%, transparent 65%)`, filter: "blur(40px)" }}
      />

      <h1 className="relative px-4 flex flex-col items-center" style={{ color: OFFWHITE }}>
        <span
          style={{
            fontFamily: SCRIPT,
            fontWeight: 400,
            fontSize: "clamp(40px, 6vw, 96px)",
            letterSpacing: "0",
            lineHeight: 1,
            opacity: 0.95,
            marginBottom: "0.1em",
            ...enter(450, 16),
          }}
        >
          Swetha Adai<span style={{ display: "inline-block", marginLeft: "0.07em" }}>kkammai's</span>
        </span>
        <span
          className="font-extrabold whitespace-nowrap"
          style={{
            fontSize: "clamp(40px, min(14.5vw, 30vh), 260px)",
            letterSpacing: "-0.055em",
            lineHeight: 0.95,
            paddingRight: "0.06em",
            background: `linear-gradient(180deg, #FFFFFF 15%, #E9B9C0 100%)`,
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            color: "transparent",
            ...enter(650, 22),
          }}
        >
          PORTFOLIO
        </span>

        {/* Plain tagline: TECH . PRODUCT . DESIGN */}
        <span
          className="mt-6 md:mt-8 font-semibold"
          style={{
            fontSize: "clamp(13px, 1.6vw, 20px)",
            letterSpacing: "0.32em",
            color: OFFWHITE,
            WebkitTextFillColor: OFFWHITE,
            opacity: 0.9,
            ...enter(850, 14),
          }}
        >
          TECH <span style={{ opacity: 0.6 }}>.</span> PRODUCT <span style={{ opacity: 0.6 }}>.</span> DESIGN
        </span>
      </h1>
    </div>
  );
}

// ─── About ──────────────────────────────────────────────────────────────────
function AboutBoard({ p, photo }: { p: Pal; photo: string }) {
  // Order: Resume → LinkedIn → Mail → Instagram
  const socials = [
    { k: "cv", href: about.resume, t: "Resume" },
    { k: "in", href: about.linkedin, t: "LinkedIn" },
    { k: "@", href: `mailto:${about.email}`, t: "Email" },
    { k: "ig", href: `https://instagram.com/${about.instagram}`, t: "Instagram" },
  ];
  return (
    <Section id="about" p={p} tone="white">
      <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-16 items-center">
        {/* left */}
        <div>
          <Reveal y={36}>
            <h2
              className="font-bold"
              style={{ fontSize: "clamp(48px, 6.4vw, 96px)", lineHeight: 0.95, letterSpacing: "-0.045em" }}
            >
              Swetha<br />Adaikkammai
            </h2>
          </Reveal>

          <Reveal delay={120} y={24}>
            <p className="mt-8 max-w-[540px] text-[16px] leading-[1.7]" style={{ color: p.muted }}>{about.bio}</p>
            <p className="mt-4 max-w-[540px] text-[18px] leading-snug font-semibold">{about.headline}</p>

            <div className="mt-8 flex items-center gap-4">
              <div className="flex gap-2">
                {socials.map((s) => (
                  <a
                    key={s.k} href={s.href} title={s.t} aria-label={s.t}
                    target={s.k === "@" ? undefined : "_blank"} rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full flex items-center justify-center text-[12px] font-medium hover:-translate-y-0.5"
                    style={{ border: `1px solid ${p.cardFg}55`, transition: `transform ${MOTION.normal} ${MOTION.ease}` }}
                  >
                    {s.k}
                  </a>
                ))}
              </div>
              <span className="flex-1 h-px" style={{ background: p.border }} />
            </div>

            <div className="mt-8 grid grid-cols-3 gap-6 max-w-[560px]">
              {[[about.stat1val, about.stat1label], [about.stat2val, about.stat2label], [about.stat3val, about.stat3label]].map(([v, l]) => (
                <StatCounter key={l} value={v} label={l} p={p} />
              ))}
            </div>
          </Reveal>
        </div>

        {/* right: full-rectangle photo, no filter, no title text */}
        <Reveal delay={150} y={36} className="relative w-full max-w-[520px] mx-auto lg:ml-auto">
          <div
            className="relative overflow-hidden"
            style={{
              aspectRatio: "1 / 1.05",
              background: INK,
              borderRadius: RADIUS,
              boxShadow: "0 30px 60px -30px rgba(20,7,9,0.5)",
            }}
          >
            <img
              src={photo}
              alt={about.name}
              className="absolute inset-0 w-full h-full object-cover"
              style={{ objectPosition: "50% 28%" }}
            />
            <span
              className="absolute left-5 bottom-5 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12px] font-medium"
              style={{ background: CREAM, color: INK }}
            >
              <MapPin size={12} /> {about.location}
            </span>
          </div>

          {/* top-right: LinkedIn (was the globe icon) */}
          <a
            href={about.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
            className="absolute -top-3 -right-3 w-14 h-14 rounded-full flex items-center justify-center hover:-translate-y-0.5"
            style={{ background: INK, color: CREAM, border: "8px solid #FFFFFF", transition: `transform ${MOTION.normal} ${MOTION.ease}` }}
          >
            <Linkedin size={20} />
          </a>
          {/* bottom-right: Resume */}
          <a
            href={about.resume} target="_blank" rel="noopener noreferrer" aria-label="Resume"
            className="absolute bottom-4 right-4 w-14 h-14 rounded-full flex items-center justify-center hover:-translate-y-0.5"
            style={{ background: INK, color: CREAM, transition: `transform ${MOTION.normal} ${MOTION.ease}` }}
          >
            <ArrowRight size={20} style={{ transform: "rotate(-45deg)" }} />
          </a>
        </Reveal>
      </div>
    </Section>
  );
}

// ─── Education: stacked tabbed cards ───────────────────────────────────────
function EduCard({ edu, i, last }: { edu: typeof EDUCATION[number]; i: number; last: boolean }) {
  const THEMES = [
    { bg: "linear-gradient(145deg,#2A1317,#170B0E)", fg: OFFWHITE, soft: "rgba(243,236,227,0.72)", line: "rgba(243,236,227,0.12)" },
    { bg: "linear-gradient(145deg,#7B1626,#4A0B16)", fg: OFFWHITE, soft: "rgba(243,236,227,0.74)", line: "rgba(243,236,227,0.14)" },
    { bg: "linear-gradient(145deg,#F3ECE3,#D9C3BC)", fg: INK, soft: "rgba(20,7,9,0.7)", line: "rgba(20,7,9,0.10)" },
  ];
  const t = THEMES[i % THEMES.length];
  const m = edu.details.match(/^Relevant coursework:\s*(.*)$/);
  const chips = m ? m[1].split(",").map((x) => x.trim()) : null;

  return (
    <Reveal delay={i * 120} y={40} style={{ position: "relative", zIndex: i + 1, marginTop: i === 0 ? 36 : -24 }}>
      <div
        className="relative"
        style={{
          background: t.bg, color: t.fg, borderRadius: RADIUS,
          border: `1px solid ${t.line}`,
          boxShadow: "0 -12px 28px -18px rgba(0,0,0,0.6), 0 22px 40px -24px rgba(0,0,0,0.6)",
        }}
      >
        <div
          className="absolute flex items-center justify-center h-[32px] w-[170px] sm:w-[190px]"
          style={{ top: -31, left: `${3 + i * 14}%`, background: t.bg, clipPath: "polygon(0 100%, 9% 0, 91% 0, 100% 100%)" }}
        >
          <span className="text-[11px] tracking-[0.16em] uppercase font-medium" style={{ fontFamily: MONO, color: t.fg }}>
            Education {String(i + 1).padStart(2, "0")}
          </span>
        </div>

        <div className={`grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-8 items-center px-6 lg:px-12 pt-9 ${last ? "pb-10" : "pb-[76px]"}`}>
          <div>
            <p className="flex items-center gap-2 text-[12px] tracking-[0.12em] uppercase" style={{ fontFamily: MONO }}>
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: t.fg }} /> {edu.year}
            </p>
            <h3 className="font-semibold tracking-tight leading-[1.05] mt-4" style={{ fontSize: "clamp(26px, 3vw, 44px)", letterSpacing: "-0.03em" }}>
              {edu.institution}
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed max-w-md" style={{ color: t.soft }}>{edu.degree}</p>
            <span
              className="inline-block mt-5 text-[12px] tracking-[0.12em] uppercase pb-0.5"
              style={{ fontFamily: MONO, borderBottom: `1px solid ${t.fg}` }}
            >
              Score · {edu.score}
            </span>
          </div>

          <div
            className="relative p-5 lg:p-6"
            style={{
              background: "#FFFDF8", color: "#1A0A0D", borderRadius: RADIUS_SM,
              boxShadow: "0 18px 34px -14px rgba(0,0,0,0.55), 0 2px 4px rgba(0,0,0,0.15)",
            }}
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] tracking-[0.16em] uppercase" style={{ fontFamily: MONO, color: "#6B5558" }}>Result</span>
              <BookOpen size={16} style={{ opacity: 0.5 }} />
            </div>
            <p className="font-bold tracking-tight leading-none mt-2" style={{ fontSize: "clamp(38px, 4vw, 60px)", letterSpacing: "-0.04em" }}>{edu.score}</p>
            <div className="my-4" style={{ borderTop: "1px dashed rgba(26,10,13,0.25)" }} />
            {chips ? (
              <>
                <p className="text-[11px] tracking-[0.16em] uppercase mb-2.5" style={{ fontFamily: MONO, color: "#6B5558" }}>Coursework</p>
                <div className="flex flex-wrap gap-1.5">
                  {chips.map((c) => (
                    <span
                      key={c}
                      className="px-2.5 py-0.5 text-[12px] rounded-full"
                      style={{ fontFamily: MONO, background: "rgba(123,22,38,0.08)", color: RED_WINE, border: "1px solid rgba(123,22,38,0.22)" }}
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </>
            ) : (
              <p style={{ fontFamily: HAND }} className="text-[18px] leading-tight font-semibold">{edu.details}</p>
            )}
          </div>
        </div>
      </div>
    </Reveal>
  );
}

function Binder({ p }: { p: Pal }) {
  return (
    <Section id="education" p={p} tone="dark">
      <Reveal>
        <SectionHeader
          p={p}
          icon={GraduationCap}
          title="Education"
          sub="Academic excellence in software engineering, with focus on data analytics, business systems, and strategic thinking."
        />
      </Reveal>
      <FitStage refH={900} maxScale={0.85}>
        <div>
          {EDUCATION.map((edu, i) => (
            <EduCard key={edu.id} edu={edu} i={i} last={i === EDUCATION.length - 1} />
          ))}
        </div>
      </FitStage>
    </Section>
  );
}

// ─── Work: role cards ──────────────────────────────────────────────────────
function WorkExperience({ p }: { p: Pal }) {
  return (
    <Section id="workexperience" p={p} tone="cream">
      <Reveal>
        <SectionHeader
          p={p}
          icon={Briefcase}
          title="Work Experience"
          sub="Real-world experience translating business needs into data-driven solutions and strategic recommendations."
        />
      </Reveal>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {WORK_EXPERIENCE.map((e, i) => {
          const cardColor = CARD_COLORS[i % CARD_COLORS.length];
          const fg = fgOn(cardColor);
          return (
            <Reveal key={e.id} delay={140 + i * 130} y={20}>
              <PinboardCard
                className="relative rounded-[24px] p-8 h-full"
                style={{ background: grad(cardColor), color: fg, border: isDark(cardColor) ? "1px solid rgba(243,236,227,0.10)" : `1px solid ${p.border}` }}
              >
                <div className="flex items-center justify-end mb-4">
                  <span style={{ fontFamily: MONO }} className="text-[11px] tracking-[0.12em] uppercase opacity-60">{e.year}</span>
                </div>
                <h3 className="font-semibold text-xl leading-tight" style={{ letterSpacing: "-0.02em" }}>{e.title}</h3>
                <span className="inline-block text-[11px] tracking-[0.1em] uppercase mt-3 px-3 py-1.5 rounded-full" style={{ fontFamily: MONO, background: fg, color: cardColor }}>{e.tag}</span>
                <p style={{ fontFamily: MONO }} className="text-xs mt-4 opacity-70">{e.tech}</p>
                <p className="text-sm mt-3 leading-relaxed opacity-80">{e.description}</p>
                <UnderlineLink href={e.link} color={fg} style={{ fontFamily: MONO }} className="text-xs font-semibold mt-5">
                  <Award size={12} /> View Certificate
                </UnderlineLink>
              </PinboardCard>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

// ─── Skill folders ──────────────────────────────────────────────────────────
type PopItem = { label: string; icon: React.ComponentType<any>; src?: string; glyph?: string };

const DEVICON = (name: string, variant = "original") =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${name}/${name}-${variant}.svg`;

const POP_ITEMS: Record<string, PopItem[]> = {
  "Data & Analytics": [
    { label: "Python", icon: Database, src: DEVICON("python") },
    { label: "PostgreSQL", icon: Database, src: DEVICON("postgresql") },
    { label: "MongoDB", icon: Database, src: DEVICON("mongodb") },
  ],
  "Machine Learning & AI": [
    { label: "PyTorch", icon: Brain, src: DEVICON("pytorch") },
    { label: "TensorFlow", icon: Brain, src: DEVICON("tensorflow") },
    { label: "NumPy", icon: Cpu, src: DEVICON("numpy") },
  ],
  "Design & Product": [
    { label: "Figma", icon: PenTool, src: DEVICON("figma") },
    { label: "Illustrator", icon: PenTool, src: DEVICON("illustrator") },
    { label: "Photoshop", icon: PenTool, src: DEVICON("photoshop") },
  ],
  "Business & Risk": [
    { label: "Financial Modeling", icon: TrendingUp },
    { label: "Risk Assessment", icon: ShieldAlert },
    { label: "Presentations", icon: Presentation },
  ],
  "Core CS": [
    { label: "Java", icon: Code2, src: DEVICON("java") },
    { label: "C++", icon: Code2, src: DEVICON("cplusplus") },
    { label: "C", icon: Code2, src: DEVICON("c") },
  ],
  "Web": [
    { label: "HTML", icon: Globe, src: DEVICON("html5") },
    { label: "CSS", icon: Globe, src: DEVICON("css3") },
    { label: "React", icon: Globe, src: DEVICON("react") },
  ],
  "Tools & Platforms": [
    { label: "Git", icon: Wrench, src: DEVICON("git") },
    { label: "Docker", icon: Wrench, src: DEVICON("docker") },
    { label: "Kubernetes", icon: Wrench, src: DEVICON("kubernetes") },
  ],
  "Languages": [
    { label: "English", icon: Languages, glyph: "Aa" },
    { label: "Tamil", icon: Languages, glyph: "அ" },
    { label: "Hindi", icon: Languages, glyph: "अ" },
  ],
};

function PopCard({
  item, hover, i, p,
}: { item: PopItem; hover: boolean; i: number; p: Pal }) {
  const [failed, setFailed] = useState(false);
  const Icon = item.icon;
  const restRot = [-9, 2, 10][i];
  const hoverRot = [-14, 0, 14][i];
  const restY = [20, 8, 22][i];
  const hoverY = [-22, -38, -20][i];
  return (
    <div
      className="flex-shrink-0 rounded-[12px] flex items-center justify-center"
      title={item.label}
      style={{
        width: 74,
        height: 74,
        marginLeft: i === 0 ? 0 : -10,
        background: "#FFFFFF",
        border: `1px solid ${p.border}`,
        boxShadow: hover ? "0 16px 26px -10px rgba(20,7,9,0.55)" : "0 6px 12px -6px rgba(20,7,9,0.4)",
        transform: `translateY(${hover ? hoverY : restY}px) rotate(${hover ? hoverRot : restRot}deg) scale(${hover ? 1.08 : 1})`,
        transition: `transform ${MOTION.slow} ${MOTION.ease} ${i * 45}ms, box-shadow ${MOTION.slow} ${MOTION.ease}`,
        zIndex: i === 1 ? 2 : 1,
      }}
    >
      {item.src && !failed ? (
        <img
          src={item.src}
          alt={item.label}
          loading="lazy"
          draggable={false}
          onError={() => setFailed(true)}
          className="w-[46px] h-[46px] object-contain"
        />
      ) : item.glyph ? (
        <span className="text-[30px] font-semibold" style={{ color: p.cardFg }}>{item.glyph}</span>
      ) : (
        <Icon size={32} style={{ color: p.cardFg, opacity: 0.75 }} />
      )}
    </div>
  );
}

function SkillFolders({ p }: { p: Pal }) {
  const [open, setOpen] = useState<number | null>(null);
  const [hover, setHover] = useState<number | null>(null);

  return (
    <Section id="skills" p={p} tone="white">
      <Reveal>
        <SectionHeader
          p={p}
          icon={Layers}
          title="Skill Set"
          sub="Business analysis, data analytics, and visualization tools. Power BI, Python, SQL, and strategic frameworks."
        />
      </Reveal>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-12 pt-6">
        {SKILLS.map((cat, i) => {
          const isOpen = open === i;
          const isHover = hover === i || isOpen;
          const fColor = p.folder[i % p.folder.length];
          const items = POP_ITEMS[cat.category] ?? [];

          return (
            <Reveal key={cat.id} delay={i * 70} y={18} className="flex flex-col items-center">
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(null)}
                aria-expanded={isOpen}
                className="w-full max-w-[300px] focus:outline-none text-center"
              >
                <div className="relative w-full" style={{ height: 190 }}>
                  <div className="absolute left-0 right-0 bottom-0" style={{ top: 40 }}>
                    <div
                      className="absolute -top-[10px] left-0 w-[42%] h-[14px] rounded-t-[10px]"
                      style={{ background: grad(fColor, 160) }}
                    />
                    <div
                      className="absolute inset-0 rounded-[24px]"
                      style={{ background: grad(fColor, 160), filter: "brightness(0.85)" }}
                    />
                  </div>

                  <div className="absolute left-0 right-0 flex items-start justify-center" style={{ top: 6, height: 100 }}>
                    {items.map((it, k) => (
                      <PopCard key={it.label} item={it} hover={isHover} i={k} p={p} />
                    ))}
                  </div>

                  <div
                    className="absolute left-0 right-0 bottom-0 rounded-[24px]"
                    style={{
                      top: 82,
                      background: grad(fColor, 160),
                      boxShadow: "0 10px 20px -12px rgba(20,7,9,0.5), inset 0 1px 0 rgba(255,255,255,0.22)",
                      transform: isHover ? "translateY(2px)" : "translateY(0)",
                      transition: `transform ${MOTION.normal} ${MOTION.ease}`,
                    }}
                  />
                </div>

                <span className="block mt-3 text-[19px] font-semibold leading-tight" style={{ fontFamily: FONT, color: p.cardFg, letterSpacing: "-0.015em" }}>
                  {cat.category}
                </span>
              </button>

              <div className="w-full max-w-[300px]">
                <FolderReveal open={isOpen}>
                  <div className="mt-3 flex flex-wrap justify-center gap-2">
                    {cat.skills.map((item, si) => (
                      <span
                        key={item}
                        className="px-3 py-1.5 text-[11px] font-medium rounded-full"
                        style={{
                          fontFamily: MONO,
                          background: `${fColor}22`,
                          border: `1px solid ${fColor}`,
                          color: p.cardFg,
                          opacity: isOpen ? 1 : 0,
                          transform: isOpen ? "translateY(0)" : "translateY(6px)",
                          transition: `opacity ${MOTION.normal} ${MOTION.ease} ${isOpen ? 140 + si * 30 : 0}ms, transform ${MOTION.normal} ${MOTION.ease} ${isOpen ? 140 + si * 30 : 0}ms`,
                        }}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </FolderReveal>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

// ─── Project carousel ──────────────────────────────────────────────────────
function shortestOffset(index: number, cur: number, n: number) {
  let off = index - cur;
  if (off > n / 2) off -= n;
  if (off < -n / 2) off += n;
  return off;
}

const CARD_W = 280;
const CARD_H = 350;

function ProjectCarousel({ p }: { p: Pal }) {
  const [cur, setCur] = useState(0);
  const n = PROJECTS.length;
  const reduced = usePrefersReducedMotion();
  const goTo = (i: number) => setCur(((i % n) + n) % n);
  const prevProj = () => goTo(cur - 1);
  const nextProj = () => goTo(cur + 1);
  const proj = PROJECTS[cur];

  const stageRef = useRef<HTMLDivElement>(null);
  const [stageInView, setStageInView] = useState(false);
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => setStageInView(entry.isIntersecting), { threshold: 0.35 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  useEffect(() => {
    if (!stageInView) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prevProj();
      if (e.key === "ArrowRight") nextProj();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stageInView, cur]);

  const [dragging, setDragging] = useState(false);
  const [dragX, setDragX] = useState(0);
  const dragStart = useRef(0);
  const onPointerDown = (e: React.PointerEvent) => {
    setDragging(true);
    dragStart.current = e.clientX;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging) return;
    setDragX(e.clientX - dragStart.current);
  };
  const endDrag = () => {
    if (dragging) {
      if (dragX > 70) prevProj();
      else if (dragX < -70) nextProj();
    }
    setDragging(false);
    setDragX(0);
  };

  const { ref: tiltRef, pos: tiltPos } = useContainerPointer<HTMLDivElement>(reduced || dragging);

  return (
    <Section id="projects" p={p} tone="dark">
      <Reveal>
        <SectionHeader
          p={p}
          icon={Code2}
          title="Projects"
          sub="Data-driven projects spanning business analytics, predictive modeling, and strategic optimization. Drag, swipe, or use the arrow keys."
        />
      </Reveal>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        {/* stage */}
        <div
          ref={stageRef}
          className="relative flex items-center justify-center select-none overflow-hidden"
          style={{ height: CARD_H + 70, cursor: dragging ? "grabbing" : "grab", touchAction: "pan-y" }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          {PROJECTS.map((proj_, i) => {
            const offset = shortestOffset(i, cur, n);
            if (Math.abs(offset) > 2) return null;
            const isActive = offset === 0;
            const color = PROJECT_COLORS[i % PROJECT_COLORS.length];
            const fg = fgOn(color);
            let x = 0, rotDeg = 0, scale = 0.7, opacity = 0, z = 0, yOff = 24;
            // side cards pulled in so they are no longer clipped by the stage
            if (offset === 0) { x = 0; rotDeg = reduced ? 0 : tiltPos.x * 5; scale = 1; opacity = 1; z = 5; yOff = 0; }
            else if (offset === -1) { x = -50; rotDeg = -7; scale = 0.86; opacity = 1; z = 2; yOff = 14; }
            else if (offset === 1) { x = 50; rotDeg = 7; scale = 0.86; opacity = 1; z = 2; yOff = 14; }
            else if (offset === -2) { x = -70; rotDeg = -12; scale = 0.74; opacity = 0; z = 1; yOff = 22; }
            else { x = 70; rotDeg = 12; scale = 0.74; opacity = 0; z = 1; yOff = 22; }
            const dragPx = isActive ? dragX : dragX * 0.12;
            const transform = `translate(-50%, -50%) translate(${x}%, ${yOff}px) translateX(${dragPx}px) rotate(${rotDeg}deg) scale(${scale})`;
            const isSlot = Math.abs(offset) === 1;

            return (
              <div
                key={proj_.id}
                ref={isActive ? tiltRef : undefined}
                onClick={() => { if (!isActive && isSlot) goTo(i); }}
                className="absolute left-1/2 top-1/2 overflow-hidden"
                style={{
                  width: CARD_W,
                  height: CARD_H,
                  borderRadius: RADIUS,
                  transform,
                  opacity,
                  zIndex: z,
                  pointerEvents: Math.abs(offset) <= 1 ? "auto" : "none",
                  cursor: isSlot ? "pointer" : dragging ? "grabbing" : "grab",
                  transition: dragging
                    ? "none"
                    : `transform ${MOTION.slow} ${MOTION.ease}, opacity ${MOTION.slow} ${MOTION.ease}`,
                  background: grad(color),
                  border: "1px solid rgba(243,236,227,0.14)",
                  boxShadow: isActive ? "0 30px 60px -22px rgba(0,0,0,0.8)" : "0 14px 28px -18px rgba(0,0,0,0.7)",
                }}
              >
                {isActive ? (
                  <div className="flex flex-col h-full" style={{ color: fg }}>
                    <div className="flex items-end gap-1 px-6 pt-6 h-16">
                      {[12, 20, 8, 28, 16, 24, 10, 20, 14, 18, 8, 22].map((h, hi) => (
                        <div key={hi} className="flex-1 rounded-sm" style={{ height: h, background: fg, opacity: 0.28 }} />
                      ))}
                    </div>
                    <div className="flex-1 px-6 pb-4 flex flex-col justify-end gap-2">
                      <span className="text-[11px] uppercase tracking-[0.12em] opacity-70" style={{ fontFamily: MONO, color: fg }}>{proj_.tag.split(" ·")[0]}</span>
                      <p className="font-semibold leading-tight text-[22px]" style={{ color: fg, letterSpacing: "-0.02em" }}>{proj_.title}</p>
                      <span className="text-xs opacity-60" style={{ fontFamily: MONO, color: fg }}>{proj_.year}</span>
                    </div>
                    <div className="mx-6 mb-5 h-1 rounded-full" style={{ background: isDark(color) ? "rgba(243,236,227,0.2)" : "rgba(20,7,9,0.18)" }}>
                      <div className="h-full rounded-full" style={{ width: `${((cur + 1) / n) * 100}%`, background: fg, opacity: 0.7, transition: `width ${MOTION.slow} ${MOTION.ease}` }} />
                    </div>
                  </div>
                ) : (
                  <div className={`p-5 flex flex-col gap-2 ${offset > 0 ? "items-end text-right" : "items-start text-left"}`} style={{ color: fg }}>
                    <span className="text-[10px] opacity-70 uppercase tracking-[0.12em]" style={{ fontFamily: MONO }}>{proj_.tag.split(" ·")[0]}</span>
                    <span className="font-semibold leading-tight text-[13px] max-w-[96px] break-words">{proj_.title}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* details */}
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-xs px-3 py-1 rounded-full" style={{ fontFamily: MONO, background: "rgba(245,239,232,0.08)", color: p.cardFg, border: `1px solid ${p.border}` }}>{proj.tag}</span>
            <span style={{ fontFamily: MONO, color: p.muted }} className="text-xs">{proj.year}</span>
          </div>
          <h3 className="font-semibold leading-tight text-2xl lg:text-4xl" style={{ letterSpacing: "-0.03em" }}>{proj.title}</h3>
          <p style={{ color: p.muted, fontFamily: MONO }} className="text-xs">{proj.tech}</p>
          <p style={{ color: p.muted }} className="text-base leading-relaxed">{proj.description}</p>
          <AnimatedCTA
            href={proj.link}
            bg={OFFWHITE}
            fg={INK}
            className="text-sm mt-1 w-fit"
            style={{ padding: "8px 18px" } as React.CSSProperties}
          >
            <Github size={14} /> View Code
          </AnimatedCTA>
          <div className="flex items-center gap-4 pt-4" style={{ borderTop: `1px solid ${p.border}` }}>
            <button onClick={prevProj} aria-label="Previous project" className="p-2 rounded-full transition-transform hover:-translate-y-0.5 hover:opacity-70" style={{ border: `1px solid ${p.border}`, transitionDuration: MOTION.fast }}><ArrowLeft size={14} /></button>
            <span style={{ fontFamily: MONO, color: p.muted }} className="text-xs">{cur + 1} / {n}</span>
            <button onClick={nextProj} aria-label="Next project" className="p-2 rounded-full transition-transform hover:-translate-y-0.5 hover:opacity-70" style={{ border: `1px solid ${p.border}`, transitionDuration: MOTION.fast }}><ArrowRight size={14} /></button>
            <div className="flex gap-1.5 ml-2">
              {PROJECTS.map((_, i) => (
                <button
                  key={i} onClick={() => goTo(i)} aria-label={`Go to project ${i + 1}`} className="rounded-full"
                  style={{ width: i === cur ? 16 : 6, height: 6, background: i === cur ? p.accent : p.border, transition: `all ${MOTION.normal} ${MOTION.ease}` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

// ─── Wall of Fame (Achievements & Certificates) ────────────────────────────
function AchievementsGrid({ p }: { p: Pal }) {
  const [hoverMedia, setHoverMedia] = useState<number | null>(null);
  const [hoverText, setHoverText] = useState<number | null>(null);

  const MediaCell = (item: typeof ACHIEVEMENTS[number], colorIdx: number, delay: number) => {
    const isHover = hoverMedia === item.id;
    const fColor = p.folder[colorIdx % p.folder.length];
    return (
      <Reveal key={`m-${item.id}`} delay={delay} y={16}>
        <div
          onMouseEnter={() => setHoverMedia(item.id)}
          onMouseLeave={() => setHoverMedia(null)}
          className="relative flex items-center justify-center min-h-[260px] h-full overflow-hidden p-3"
          style={{ background: item.image ? p.card : `${fColor}${isHover ? "33" : "1f"}`, border: `1px solid ${p.border}`, transition: `background ${MOTION.normal} ${MOTION.ease}` }}
        >
          {item.image ? (
            <img
              src={item.image}
              alt={item.title}
              className="max-w-full max-h-full w-auto h-auto object-contain rounded-[12px]"
              style={{ transform: isHover ? "scale(1.04)" : "scale(1)", transition: `transform ${MOTION.slow} ${MOTION.ease}`, boxShadow: "0 6px 18px rgba(20,7,9,0.16)" }}
            />
          ) : (
            <div
              className="absolute inset-3 rounded-[12px] flex flex-col items-center justify-center gap-2"
              style={{ border: `2px dashed ${p.cardFg}33` }}
            >
              <span
                style={{ fontFamily: MONO, color: p.cardFg, transform: isHover ? "translateY(-3px)" : "translateY(0)", transition: `transform ${MOTION.normal} ${MOTION.ease}` }}
                className="text-6xl font-bold opacity-20 select-none"
              >
                {item.num}
              </span>
              <Award size={26} className="absolute" style={{ color: p.cardFg, opacity: isHover ? 0.65 : 0.4, transition: `opacity ${MOTION.normal} ${MOTION.ease}` }} />
              <span style={{ fontFamily: MONO, color: p.cardFg }} className="absolute bottom-3 text-[9px] tracking-widest uppercase opacity-40">
                Add image
              </span>
            </div>
          )}
        </div>
      </Reveal>
    );
  };

  const TextCell = (item: typeof ACHIEVEMENTS[number], delay: number) => {
    const isHover = hoverText === item.id;
    return (
      <Reveal key={`t-${item.id}`} delay={delay} y={16}>
        <div
          onMouseEnter={() => setHoverText(item.id)}
          onMouseLeave={() => setHoverText(null)}
          className="min-h-[260px] h-full p-6 flex flex-col justify-center"
          style={{ background: p.card, border: `1px solid ${p.border}` }}
        >
          <span style={{ fontFamily: MONO, color: RED_WINE }} className="text-2xl font-bold mb-2">{item.num}</span>
          <h3 className="font-semibold text-base leading-snug" style={{ transform: isHover ? "translateX(2px)" : "translateX(0)", transition: `transform ${MOTION.normal} ${MOTION.ease}` }}>{item.title}</h3>
          <p style={{ color: p.muted }} className="text-xs font-medium mt-1">{item.org}</p>
          <p style={{ color: p.muted }} className="text-xs mt-2 leading-relaxed">{item.description}</p>
          {item.link && (
            <UnderlineLink href={item.link} color={p.cardFg} style={{ fontFamily: MONO }} className="text-[11px] font-semibold mt-3">
              <ExternalLink size={11} style={{ transform: isHover ? "translateX(2px)" : "translateX(0)", transition: `transform ${MOTION.normal} ${MOTION.ease}` }} /> View Certificate
            </UnderlineLink>
          )}
        </div>
      </Reveal>
    );
  };

  const cells = ACHIEVEMENTS.flatMap((item, i) => {
    const media = MediaCell(item, i, i * 110);
    const text = TextCell(item, i * 110 + 90);
    return i % 2 === 0 ? [media, text] : [text, media];
  });

  return (
    <Section id="achievements" p={p} tone="white">
      <Reveal>
        <SectionHeader
          p={p}
          icon={Trophy}
          title="Wall of Fame"
          sub="Moments that were recognized along the way — awards, ranks, and certificates earned through the work itself."
        />
      </Reveal>
      <div className="overflow-hidden grid grid-cols-2 lg:grid-cols-4" style={{ border: `1px solid ${p.border}`, borderRadius: RADIUS }}>
        {cells}
      </div>
    </Section>
  );
}

// ─── Community & Leadership: cards in rows of 3 ────────────────────────────
function KpiNumber({ value }: { value: string }) {
  const { ref, inView } = useInView<HTMLDivElement>("0px");
  const match = value.match(/^([+]?)(\d+(?:\.\d+)?)(.*)$/);
  const prefix = match ? match[1] : "";
  const target = match ? parseFloat(match[2]) : 0;
  const suffix = match ? match[3] : "";
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!match || !inView) return;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min((now - start) / 1300, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setN(Math.round(eased * target));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  return (
    <div
      ref={ref}
      className="font-bold tracking-[-0.05em] leading-[0.9] tabular-nums"
      style={{ fontSize: match ? "clamp(72px, 7vw, 104px)" : "clamp(48px, 5vw, 68px)" }}
    >
      {match ? `${prefix}${n}${suffix}` : value}
    </div>
  );
}

type Kpi = {
  id: number; chip: string; icon: React.ComponentType<any>;
  value: string; label: string;
  title: string; org: string; period: string; desc: string;
  tags: string[]; bg: string;
};

function CommunityKpiScroll({ p }: { p: Pal }) {
  const [yfs, connect] = VOLUNTEERING;
  const [vice, pixelate, gravitas] = EXTRAS;

  const KPIS: Kpi[] = [
    { id: 1, chip: "Leadership", icon: Users, value: "300+", label: "team members led", title: vice.title, org: vice.org, period: vice.period, desc: vice.description, tags: ["+30% membership", "Fests", "Workshops"], bg: "#7B1626" },
    { id: 2, chip: "Community", icon: Heart, value: "500+", label: "beneficiaries reached", title: yfs.org, org: yfs.role, period: yfs.period, desc: yfs.description, tags: ["10+ events", "Literacy", "Health"], bg: "#1A0A0D" },
    { id: 3, chip: "Community", icon: Headphones, value: "Audio", label: "books for blind children", title: connect.org, org: connect.role, period: connect.period, desc: connect.description, tags: ["Mentoring", "Study material"], bg: "#FFFFFF" },
    { id: 4, chip: "Leadership", icon: Palette, value: "Design", label: "club activities managed", title: pixelate.title, org: pixelate.org, period: pixelate.period, desc: pixelate.description, tags: ["Design", "Club ops"], bg: "#5C0F1B" },
    { id: 5, chip: "Leadership", icon: Sparkles, value: "'25", label: "Gravitas tech fest", title: gravitas.title, org: gravitas.org, period: gravitas.period, desc: gravitas.description, tags: ["Social media", "Merch"], bg: "#A3202F" },
    { id: 6, chip: "Impact", icon: HeartHandshake, value: "10+", label: "outreach events", title: "Impact at a glance", org: "Community & leadership", period: "2024 – Present", desc: "Across volunteering and club leadership: teams led, communities reached, and designs shipped.", tags: ["500+ reached", "300 led", "+30% growth"], bg: "#EADFD3" },
  ];

  return (
    <Section id="volunteering" p={p} tone="cream">
      <Reveal>
        <SectionHeader
          p={p}
          icon={HeartHandshake}
          title="Community & Leadership"
          sub="Using skills to drive social change, and organizing initiatives, teams and communities along the way."
        />
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {KPIS.map((k, i) => {
          const Icon = k.icon;
          const dark = isDark(k.bg);
          return (
            <Reveal key={k.id} delay={i * 90} y={24}>
              <article
                className="rounded-[24px] p-7 flex flex-col h-full hover:-translate-y-1.5"
                style={{
                  background: grad(k.bg), color: fgOn(k.bg), minHeight: 460,
                  border: dark ? "1px solid rgba(243,236,227,0.10)" : `1px solid ${p.border}`,
                  boxShadow: "0 4px 24px -8px rgba(20,7,9,0.25)",
                  transition: `transform ${MOTION.slow} ${MOTION.ease}`,
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-full text-[11px] tracking-[0.1em] uppercase" style={{ fontFamily: MONO, background: chipBg(k.bg) }}>{k.chip}</span>
                  <span className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: chipBg(k.bg) }}>
                    <Icon size={16} />
                  </span>
                </div>

                <div className="mt-8">
                  <KpiNumber value={k.value} />
                  <p className="mt-2 text-[13px] font-medium tracking-[0.06em] uppercase opacity-70" style={{ fontFamily: MONO }}>{k.label}</p>
                </div>

                <div className="my-6 h-px" style={{ background: dark ? "rgba(243,236,227,0.2)" : "rgba(20,7,9,0.15)" }} />

                <h3 className="text-[24px] leading-[1.1] font-semibold" style={{ letterSpacing: "-0.02em" }}>{k.title}</h3>
                <p className="mt-1.5 text-[13px] font-semibold opacity-75">{k.org}</p>
                <p className="mt-0.5 text-[11px] tracking-[0.12em] uppercase opacity-55" style={{ fontFamily: MONO }}>{k.period}</p>
                <p className="mt-3 text-[14px] leading-relaxed opacity-85">{k.desc}</p>

                <div className="mt-auto pt-5 flex flex-wrap gap-1.5">
                  {k.tags.map((t) => (
                    <span key={t} className="px-2.5 py-1 rounded-full text-[10px] tracking-wide uppercase" style={{ fontFamily: MONO, background: chipBg(k.bg) }}>{t}</span>
                  ))}
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

// ─── App ────────────────────────────────────────────────────────────────────
export default function App() {
  const [mode, setMode] = useState<Mode>("actual");
  const isPro = mode === "pro";
  const reducedMotion = usePrefersReducedMotion();

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const nav: NavItem[] = [
    { id: "about", label: "About" },
    { id: "education", label: "Education" },
    { id: "workexperience", label: "Experience" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "volunteering", label: "Community" },
    { id: "achievements", label: "Wall of Fame" },
  ];

  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const raf = requestAnimationFrame(() => setLoaded(true));
    return () => cancelAnimationFrame(raf);
  }, []);
  const enter = (delayMs: number, y = 14): React.CSSProperties => ({
    opacity: loaded ? 1 : 0,
    transform: loaded ? "translateY(0)" : `translateY(${y}px)`,
    transition: reducedMotion
      ? "opacity 400ms ease"
      : `opacity 650ms ${MOTION.ease} ${delayMs}ms, transform 650ms ${MOTION.ease} ${delayMs}ms`,
  });

  const scrollProgress = useScrollProgress();
  const scrolled = useScrolled(28);
  const activeSection = useActiveSection(["intro", ...nav.map((n) => n.id)]);

  return (
    <div
      className="min-h-screen relative"
      style={{
        background: NIGHT, color: LIGHT.cardFg, fontFamily: FONT,
        WebkitFontSmoothing: "antialiased",
        filter: isPro ? "grayscale(1) contrast(1.05)" : "none",
        transition: "filter 0.45s ease",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300..800&family=Mrs+Saint+Delafield&display=swap');
        ::-webkit-scrollbar{width:0;height:0}*{scrollbar-width:none}
        html { scroll-behavior: smooth; background: ${NIGHT}; }
        body { margin: 0; }
        *, *::before, *::after { font-style: normal !important; }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; }
        }
      `}</style>

      {/* Nav: sticky glass bar that overlays the top of the landing */}
      <div className="sticky top-0 z-50 w-full" style={{ height: 0 }}>
        <NavBar
          p={DARK}
          mode={mode}
          setMode={setMode}
          nav={nav}
          active={activeSection}
          scrollTo={scrollTo}
          progress={scrollProgress}
          scrolled={scrolled}
          enter={enter}
        />
      </div>

      {/* Landing: exactly one screen tall */}
      <section id="intro">
        <IntroBanner enter={enter} />
      </section>

      <AboutBoard p={LIGHT} photo={myPhoto} />
      <Binder p={DARK} />
      <WorkExperience p={LIGHT} />
      <SkillFolders p={LIGHT} />
      <ProjectCarousel p={DARK} />
      <CommunityKpiScroll p={LIGHT} />
      <AchievementsGrid p={LIGHT} />

      {/* Footer */}
      <footer className="relative w-full overflow-hidden" style={{ background: `linear-gradient(180deg, #14090C 0%, #050203 100%)`, color: DARK.cardFg }}>
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-[340px] pointer-events-none"
          style={{ background: `radial-gradient(60% 100% at 50% 0%, ${RED_WINE}55 0%, transparent 70%)` }}
        />

        <div className={`${CONTAINER} relative pt-24 pb-10`}>
          <Reveal y={40}>
            <div
              className="relative rounded-[24px] px-7 sm:px-10 pt-9 pb-7"
              style={{ background: "rgba(245,239,232,0.03)", border: `1px solid ${DARK.border}`, backdropFilter: "blur(12px)" }}
            >
              <div className="grid grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr_1fr_auto] gap-x-8 gap-y-8 items-start">
                {/* brand */}
                <div className="col-span-2 md:col-span-1">
                  <p className="font-semibold text-[26px] leading-none" style={{ letterSpacing: "-0.03em" }}>Swetha Adaikkammai</p>
                  <p className="text-[14px] font-medium mt-2.5">Product, Design, Tech</p>
                  <p className="flex items-center gap-1.5 text-xs mt-3" style={{ color: DARK.muted }}><MapPin size={12} /> {about.location}</p>
                </div>

                {[
                  { head: "Explore", links: [["About", "about"], ["Education", "education"], ["Experience", "workexperience"], ["Skills", "skills"]] },
                  { head: "Work", links: [["Projects", "projects"], ["Community", "volunteering"], ["Wall of Fame", "achievements"]] },
                ].map((col) => (
                  <div key={col.head}>
                    <p className="text-[12px] font-semibold mb-3">{col.head}</p>
                    <ul className="space-y-2">
                      {col.links.map(([label, id]) => (
                        <li key={id}>
                          <button onClick={() => scrollTo(id)} className="text-[12px] hover:underline underline-offset-2" style={{ color: DARK.muted }}>{label}</button>
                        </li>
                      ))}
                      {col.head === "Work" && (
                        <li><a href={about.resume} target="_blank" rel="noopener noreferrer" className="text-[12px] hover:underline underline-offset-2" style={{ color: DARK.muted }}>Resume</a></li>
                      )}
                    </ul>
                  </div>
                ))}

                <div>
                  <p className="text-[12px] font-semibold mb-3">Social media</p>
                  <ul className="space-y-2 text-[12px]" style={{ color: DARK.muted }}>
                    <li><a href={about.linkedin} target="_blank" rel="noopener noreferrer" className="hover:underline underline-offset-2">LinkedIn</a></li>
                    <li><a href={`https://instagram.com/${about.instagram}`} target="_blank" rel="noopener noreferrer" className="hover:underline underline-offset-2">Instagram</a></li>
                    <li><a href={`mailto:${about.email}`} className="hover:underline underline-offset-2">Email</a></li>
                    <li><a href={`tel:${about.phone.replace(/\s+/g, "")}`} className="hover:underline underline-offset-2">Phone</a></li>
                  </ul>
                </div>

                <div className="col-span-2 md:col-span-1 md:justify-self-end">
                  <a
                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${about.email}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-7 py-3 rounded-full text-[13px] font-medium hover:-translate-y-0.5"
                    style={{ background: OFFWHITE, color: INK, transition: `transform ${MOTION.normal} ${MOTION.ease}, background ${MOTION.normal} ${MOTION.ease}` }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = "#fff"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = OFFWHITE; }}
                  >
                    Contact me
                  </a>
                </div>
              </div>

              <div className="mt-14 pt-5 flex flex-col sm:flex-row sm:items-end justify-between gap-3 text-[12px]" style={{ color: DARK.muted, borderTop: `1px solid ${DARK.border}` }}>
                <div>
                  <p>© 2026 {about.name} · Portfolio</p>
                  <p>Integrated M.Tech Software Engineering · VIT Vellore</p>
                </div>
                <button onClick={() => scrollTo("intro")} className="inline-flex items-center gap-1.5 hover:underline underline-offset-2 w-fit" style={{ color: DARK.cardFg }}>
                  Back to top <ArrowRight size={12} style={{ transform: "rotate(-90deg)" }} />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </footer>
    </div>
  );
}
