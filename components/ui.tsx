import Link from "next/link";
import { Activity, ArrowDownRight, ArrowRight, ArrowUpRight, BookOpen, Brain, CalendarCheck, Check, CircleHelp, Clock3, Flame, GraduationCap, Lightbulb, ListChecks, LockKeyhole, NotebookPen, Settings2, Sparkles, Target, Trophy, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export function Brand({ compact = false }: { compact?: boolean }) {
  return <Link className="brand" href="/" aria-label="EduMind AI home"><span className="brand-mark"><BookOpen size={18}/><i/></span>{!compact && <span className="brand-word">EduMind<span>AI</span></span>}</Link>;
}
export const navItems: { label: string; href: string; icon: LucideIcon; group?: string }[] = [
  { label: "Overview", href: "/dashboard", icon: ListChecks, group: "WORKSPACE" },
  { label: "AI Tutor", href: "/dashboard/tutor", icon: Brain },
  { label: "My Courses", href: "/dashboard/courses", icon: BookOpen },
  { label: "Quiz Center", href: "/dashboard/quizzes", icon: CircleHelp },
  { label: "Learning Gaps", href: "/dashboard/insights", icon: Target },
  { label: "Study Planner", href: "/dashboard/planner", icon: CalendarCheck, group: "YOUR TOOLKIT" },
  { label: "Smart Notes", href: "/dashboard/notes", icon: NotebookPen },
  { label: "Flashcards", href: "/dashboard/flashcards", icon: CircleHelp },
  { label: "Mock Tests", href: "/dashboard/mock-tests", icon: Clock3 },
  { label: "Analytics", href: "/dashboard/analytics", icon: Activity },
  { label: "Achievements", href: "/dashboard/achievements", icon: Trophy },
];
export function Eyebrow({ children }: { children: ReactNode }) { return <div className="eyebrow"><span className="eyebrow-dot"/>{children}</div>; }
export function PageHeading({ eyebrow, title, description, action }: { eyebrow: string; title: string; description: string; action?: ReactNode }) { return <div className="page-heading"><div><Eyebrow>{eyebrow}</Eyebrow><h1>{title}</h1><p>{description}</p></div>{action}</div>; }
export function Panel({ title, subtitle, action, children, className = "" }: { title?: ReactNode; subtitle?: string; action?: ReactNode; children: ReactNode; className?: string }) { return <section className={`panel ${className}`}><div className="panel-top">{title && <div><h3>{title}</h3>{subtitle && <p>{subtitle}</p>}</div>}{action}</div>{children}</section>; }
export function Button({ children, href, variant = "primary", onClick, type = "button", className = "" }: { children: ReactNode; href?: string; variant?: "primary" | "secondary" | "ghost" | "small"; onClick?: () => void; type?: "button" | "submit"; className?: string }) { const cls = `button button-${variant} ${className}`; return href ? <Link className={cls} href={href}>{children}</Link> : <button className={cls} type={type} onClick={onClick}>{children}</button>; }
export function ProgressBar({ value, tone = "violet" }: { value: number; tone?: string }) { return <div className={`progress-track tone-${tone}`}><span style={{ width: `${Math.min(100, Math.max(0, value))}%` }}/></div>; }
export function MasteryRing({ value, size = 118 }: { value: number; size?: number }) { return <div className="mastery-ring" style={{ width: size, height: size, background: `conic-gradient(#a78bfa ${value * 3.6}deg, #242b42 0deg)` }}><div className="mastery-ring-inner"><strong>{value}</strong><small>MASTERY</small></div></div>; }
export function Avatar({ name, size = "normal" }: { name: string; size?: "normal" | "large" }) { const initials = name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase(); return <span className={`avatar avatar-${size}`}>{initials || "A"}</span>; }
export function SparkleIcon() { return <Sparkles size={16} className="violet-icon"/>; }
export const ArrowUp = ArrowUpRight; export const ArrowDown = ArrowDownRight; export const Forward = ArrowRight; export const Tick = Check; export const FlameIcon = Flame; export const LightbulbIcon = Lightbulb; export const LockIcon = LockKeyhole; export const SettingsIcon = Settings2; export const SchoolIcon = GraduationCap;
