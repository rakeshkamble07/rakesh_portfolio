/**
 * TechIcon — maps technology names to their react-icons Simple Icons (Si*)
 * Usage: <TechIcon name="React.js" className="w-4 h-4" />
 */
import {
  SiReact,
  SiTypescript,
  SiNextdotjs,
  SiJavascript,
  SiHtml5,
  SiRedux,
  SiTailwindcss,
  SiSass,
  SiMui,
  SiFramer,
  SiGit,
  SiGithub,
  SiJest,
  SiPostman,
  SiNodedotjs,
  SiWebpack,
  SiVite,
  SiDocker,
  SiFigma,
  SiGraphql,
  SiFirebase,
  SiVercel,
  SiNpm,
  SiEslint,
  SiPrettier,
  SiStorybook,
  SiAxios,
} from "react-icons/si";
import { FaAccessibleIcon, FaMicrosoft, FaCss3Alt, FaBrain } from "react-icons/fa";
import { IconType } from "react-icons";

/* ── Master mapping: keyword → icon component ── */
const ICON_MAP: Array<{ keywords: string[]; icon: IconType; color: string }> = [
  { keywords: ["react.js", "react", "reactjs"], icon: SiReact, color: "#61DAFB" },
  { keywords: ["typescript", "ts"], icon: SiTypescript, color: "#3178C6" },
  { keywords: ["next.js", "nextjs", "next"], icon: SiNextdotjs, color: "#6366f1" },
  { keywords: ["javascript", "js", "es6"], icon: SiJavascript, color: "#F7DF1E" },
  { keywords: ["html5", "html", "semantic"], icon: SiHtml5, color: "#E34F26" },
  { keywords: ["css3", "css"], icon: FaCss3Alt, color: "#1572B6" },
  { keywords: ["redux toolkit", "redux", "rtk query", "rtk"], icon: SiRedux, color: "#764ABC" },
  { keywords: ["axios", "fetch interceptor"], icon: SiAxios, color: "#5A29E4" },
  { keywords: ["tailwind", "tailwindcss"], icon: SiTailwindcss, color: "#06B6D4" },
  { keywords: ["scss", "sass"], icon: SiSass, color: "#CC6699" },
  { keywords: ["material ui", "mui", "material"], icon: SiMui, color: "#007FFF" },
  { keywords: ["framer motion", "framer"], icon: SiFramer, color: "#0055FF" },
  { keywords: ["git"], icon: SiGit, color: "#F05032" },
  { keywords: ["github"], icon: SiGithub, color: "#181717" },
  { keywords: ["azure devops", "devops", "azure app service", "azure"], icon: FaMicrosoft, color: "#0078D4" },
  { keywords: ["jest", "testing library"], icon: SiJest, color: "#C21325" },
  { keywords: ["postman"], icon: SiPostman, color: "#FF6C37" },
  { keywords: ["node", "nodejs"], icon: SiNodedotjs, color: "#339933" },
  { keywords: ["openai", "chatgpt", "ai chat", "generative ai", "ai streaming", "streaming api", "readablestream"], icon: FaBrain, color: "#7c3aed" },
  { keywords: ["webpack"], icon: SiWebpack, color: "#8DD6F9" },
  { keywords: ["vite"], icon: SiVite, color: "#646CFF" },
  { keywords: ["docker"], icon: SiDocker, color: "#2496ED" },
  { keywords: ["figma"], icon: SiFigma, color: "#F24E1E" },
  { keywords: ["graphql"], icon: SiGraphql, color: "#E10098" },
  { keywords: ["firebase"], icon: SiFirebase, color: "#FFCA28" },
  { keywords: ["vercel"], icon: SiVercel, color: "#000000" },
  { keywords: ["npm"], icon: SiNpm, color: "#CB3837" },
  { keywords: ["eslint"], icon: SiEslint, color: "#4B32C3" },
  { keywords: ["prettier"], icon: SiPrettier, color: "#F7B93E" },
  { keywords: ["storybook"], icon: SiStorybook, color: "#FF4785" },
  { keywords: ["wcag", "accessibility"], icon: FaAccessibleIcon, color: "#005A9C" },
];

interface TechIconProps {
  /** Technology name — case-insensitive, partial matching supported */
  name: string;
  /** Optional className for the SVG element */
  className?: string;
  /** Override icon color */
  color?: string;
  /** If true, use the brand color; if false, inherit current color */
  branded?: boolean;
}

export function TechIcon({ name, className = "w-4 h-4", color, branded = true }: TechIconProps) {
  const lower = name.toLowerCase();
  const match = ICON_MAP.find(({ keywords }) =>
    keywords.some((kw) => lower.includes(kw))
  );

  if (!match) return null;

  const Icon = match.icon;
  const iconColor = color ?? (branded ? match.color : "currentColor");

  return <Icon className={className} style={{ color: iconColor, flexShrink: 0 }} />;
}

/** Returns true if a tech icon exists for the given name */
export function hasTechIcon(name: string): boolean {
  const lower = name.toLowerCase();
  return ICON_MAP.some(({ keywords }) => keywords.some((kw) => lower.includes(kw)));
}

export default TechIcon;
