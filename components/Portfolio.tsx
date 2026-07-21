"use client";

import { FormEvent, useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowRight, ArrowUp, Award, BriefcaseBusiness, Check, ChevronRight, Code2, Command, Download, Github, GraduationCap, LayoutDashboard, Linkedin, Mail, MapPin, Menu, Moon, Send, Sparkles, Sun, X, Zap } from "lucide-react";

const nav = ["about", "experience", "projects", "skills", "education", "contact"];
const experience = [
  { company: "SUH Tech Pvt. Ltd.", role: "Product Manager", date: "Aug 2025 — Present", body: "Leading client discovery and end-to-end delivery across AI automation, EMS, and admin products.", bullets: ["Translate business goals into PRDs, user flows, wireframes and feature specifications", "Coordinate design, development and QA through sprint planning and task breakdowns", "Own UAT, quality checks and feedback-led workflow improvements"], tags: ["BotBridge", "Orga", "Dhanganga"] },
  { company: "Farmershop", role: "Full Stack Developer & QA Tester", date: "July 2025", body: "Combined responsive frontend delivery with structured product quality assurance.", bullets: ["Developed responsive React.js pages", "Identified UI/UX and API issues through manual and functional testing", "Created clear bug reports to accelerate resolution"], tags: ["React", "QA", "APIs"] },
  { company: "Rarity Metrix", role: "Full Stack Developer", date: "Sep 2024 — Feb 2025", body: "Built and improved e-commerce modules, dashboards and automation workflows.", bullets: ["Rebuilt e-commerce modules and integrated custom APIs", "Created full-stack features with React, Node.js and MongoDB", "Improved website performance and CI/CD workflow efficiency"], tags: ["E-commerce", "Node.js", "MongoDB"] },
];
const projects = [
  { no: "01", title: "Property Listing Platform", label: "DISCOVERY TO DELIVERY", problem: "Help people find relevant property listings without slow, frustrating search.", solution: "A real-estate platform with authentication, search and listing modules backed by indexed queries.", impact: "45% faster search", role: "Product & engineering", tech: ["Laravel", "MySQL", "System Design"] },
  { no: "02", title: ".exe to .apk Converter", label: "SYSTEMS PRODUCT", problem: "Windows applications are not natively usable on Android environments.", solution: "A compatibility concept using SMALI and system-call mapping to bridge platform differences.", impact: "Cross-platform compatibility", role: "Builder", tech: ["C++", "Python", "System Design"] },
  { no: "03", title: "IoT Air Monitoring", label: "CONNECTED PRODUCT", problem: "Fire and pollution events need timely, location-aware visibility.", solution: "A sensor-based monitoring system with real-time alerts and GPS tracking.", impact: "Real-time alerts", role: "Product & engineering", tech: ["Raspberry Pi", "AWS", "IoT"] },
];
const skillGroups = [
  ["Product", "PRDs", "User stories", "Roadmapping", "MoSCoW", "RICE", "Sprint planning", "User research", "A/B testing"],
  ["AI & Analytics", "Prompt engineering", "OpenAI API", "Autonomous agents", "GA4", "Mixpanel", "Power BI", "Tableau"],
  ["Technical", "SQL", "Python", "C++", "JavaScript", "React.js", "MongoDB", "APIs", "Postman"],
  ["Design & Tools", "Figma", "Wireframing", "User flows", "Jira", "Notion", "Git", "Excel"],
];
const certs = [["Google", "AI Essentials"], ["IBM", "Machine Learning with Apache Spark"], ["Google", "Automate Cybersecurity Tasks with Python"], ["ICETE 2024", "Research Paper Presentation"]];

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) { return <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: .65 }}>{children}</motion.div>; }

export default function Portfolio() {
  const [dark, setDark] = useState(true), [menu, setMenu] = useState(false), [palette, setPalette] = useState(false), [sent, setSent] = useState<"idle" | "loading" | "success" | "fallback" | "error">("idle");
  const { scrollYProgress } = useScroll(); const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  useEffect(() => { const saved = localStorage.getItem("theme"); setDark(saved ? saved === "dark" : !matchMedia("(prefers-color-scheme: light)").matches); }, []);
  useEffect(() => { document.documentElement.dataset.theme = dark ? "dark" : "light"; localStorage.setItem("theme", dark ? "dark" : "light"); }, [dark]);
  useEffect(() => { const key = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key === "k") { e.preventDefault(); setPalette(v => !v); } if (e.key === "Escape") setPalette(false); }; addEventListener("keydown", key); return () => removeEventListener("keydown", key); }, []);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sent === "loading" || sent === "success") return;
    setSent("loading");
    const formElement = e.currentTarget;
    const fields = Object.fromEntries(new FormData(formElement)) as Record<string, string>;
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(fields) });
      const result = await res.json();
      if (result.fallback) {
        setSent("fallback");
        const subject = encodeURIComponent(`Portfolio enquiry from ${fields.name}`);
        const body = encodeURIComponent(`Name: ${fields.name}\nEmail: ${fields.email}\nCompany: ${fields.company || "Not provided"}\n\n${fields.message}`);
        window.location.href = `mailto:${result.email}?subject=${subject}&body=${body}`;
        return;
      }
      if (!res.ok || !result.ok) throw new Error(result.error);
      setSent("success");
      formElement.reset();
    } catch { setSent("error"); }
  }
  const go = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setMenu(false); setPalette(false); };

  return <>
    <motion.div className="scroll-progress" style={{ scaleX: progress }} />
    <header className="nav"><a href="#home" className="brand" aria-label="Home"><span>S</span> Soumya.</a><nav>{nav.map(x => <a key={x} href={`#${x}`}>{x}</a>)}</nav><div className="nav-actions"><button aria-label="Open command menu" onClick={() => setPalette(true)} className="icon-btn command"><Command size={16} /><small>⌘K</small></button><button className="icon-btn" aria-label="Toggle theme" onClick={() => setDark(!dark)}>{dark ? <Sun size={18} /> : <Moon size={18} />}</button><button className="icon-btn mobile" aria-label="Toggle menu" onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button></div>{menu && <div className="mobile-menu">{nav.map(x => <button key={x} onClick={() => go(x)}>{x}</button>)}</div>}</header>
    <main>
      <section id="home" className="hero"><div className="aurora a1"/><div className="aurora a2"/><div className="grid-bg"/><div className="hero-copy"><motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="availability"><i/> Available for product opportunities</motion.div><motion.h1 initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .12 }}>I turn complex ideas into<br/><span>products people choose.</span></motion.h1><motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .25 }} className="hero-lede">I’m <b>Soumya Sindhu</b> — a Product Manager at the intersection of AI, technology and user experience.</motion.p><motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .35 }} className="actions"><button className="button primary" onClick={() => go("projects")}>Explore my work <ArrowRight size={17}/></button><a className="button secondary" href="/soumya-sindhu-resume.txt" download><Download size={17}/> Download resume</a></motion.div><div className="trust"><span>EXPERIENCE ACROSS</span><b>AI AUTOMATION</b><b>EDTECH</b><b>EMS</b><b>E-COMMERCE</b></div></div><motion.div className="hero-panel" initial={{ opacity: 0, x: 35 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .3, duration: .7 }}><div className="panel-top"><span>PRODUCT / IMPACT</span><span className="live"><i/> LIVE</span></div><div className="metric"><small>Search performance</small><strong>+45%</strong><div><i style={{width:"86%"}}/></div></div><div className="mini-grid"><div><LayoutDashboard/><small>PRODUCTS</small><strong>AI · EMS · COMMERCE</strong></div><div><Zap/><small>FROM IDEA TO</small><strong>LAUNCH</strong></div></div><div className="flow"><span>DISCOVER</span><ChevronRight/><span>DEFINE</span><ChevronRight/><span>DELIVER</span></div></motion.div><button className="scroll-cue" onClick={() => go("about")}><span/> Scroll to discover</button></section>

      <section id="about" className="section about"><Reveal><div className="section-tag">01 / ABOUT</div><h2>Product thinking,<br/><span>technical depth.</span></h2></Reveal><div className="about-grid"><Reveal className="about-copy"><p className="big-copy">I connect customer needs, business goals and engineering reality to shape products that are useful, feasible and ready to scale.</p><p>Currently working as a Product Manager at SUH Tech, I lead discovery, product definition and cross-functional execution across AI automation, EMS platforms and admin experiences. My foundation in full-stack development helps me collaborate fluently with technical teams.</p><div className="location"><MapPin size={17}/> Noida, India · Working remotely</div></Reveal><Reveal className="principles"><article><span>01</span><div><b>Start with the problem</b><p>Clear problem statements before feature lists.</p></div></article><article><span>02</span><div><b>Make it legible</b><p>PRDs, flows and prototypes align teams early.</p></div></article><article><span>03</span><div><b>Ship, learn, improve</b><p>UAT and feedback turn delivery into outcomes.</p></div></article></Reveal></div><div className="stats"><div><strong>3</strong><span>Industry roles</span></div><div><strong>3</strong><span>Named products led</span></div><div><strong>7+</strong><span>Product capabilities</span></div><div><strong>4</strong><span>Industry domains</span></div></div></section>

      <section id="experience" className="section"><Reveal><div className="section-tag">02 / EXPERIENCE</div><h2>From code to <span>product leadership.</span></h2><p className="section-intro">A technical foundation, evolved into end-to-end product ownership.</p></Reveal><div className="timeline">{experience.map((job, i) => <Reveal key={job.company} className="job"><div className="timeline-dot">{i+1}</div><div className="job-head"><div><span>{job.company}</span><h3>{job.role}</h3></div><time>{job.date}</time></div><p>{job.body}</p><ul>{job.bullets.map(x => <li key={x}><Check size={15}/>{x}</li>)}</ul><div className="tags">{job.tags.map(x => <span key={x}>{x}</span>)}</div></Reveal>)}</div></section>

      <section id="projects" className="section projects"><Reveal><div className="section-tag">03 / SELECTED WORK</div><h2>Products built around<br/><span>real problems.</span></h2></Reveal><div className="project-list">{projects.map((p, i) => <Reveal key={p.title} className="project"><div className={`project-visual visual-${i}`}><span>{p.no}</span><div className="mock-window"><div/><div/><div/></div><Code2/></div><div className="project-content"><div className="project-label">{p.label}</div><h3>{p.title}</h3><dl><div><dt>Problem</dt><dd>{p.problem}</dd></div><div><dt>Solution</dt><dd>{p.solution}</dd></div></dl><div className="impact"><Sparkles/><div><small>PRODUCT OUTCOME</small><strong>{p.impact}</strong></div></div><div className="project-meta"><span>{p.role}</span>{p.tech.map(x=><span key={x}>{x}</span>)}</div></div></Reveal>)}</div><p className="project-note">Live demos and repositories are shared when available; no links are invented.</p></section>

      <section id="skills" className="section"><Reveal><div className="section-tag">04 / CAPABILITIES</div><h2>A versatile <span>product toolkit.</span></h2></Reveal><div className="skill-grid">{skillGroups.map((g, i) => <Reveal key={g[0]} className="skill-card"><div className="skill-icon">{[<BriefcaseBusiness key="a"/>,<Sparkles key="b"/>,<Code2 key="c"/>,<LayoutDashboard key="d"/>][i]}</div><h3>{g[0]}</h3><div>{g.slice(1).map(x=><span key={x}>{x}</span>)}</div></Reveal>)}</div></section>

      <section id="education" className="section credentials"><Reveal><div className="section-tag">05 / CREDENTIALS</div><h2>Learning is part of<br/><span>the operating system.</span></h2></Reveal><div className="edu-grid"><Reveal className="education"><h3><GraduationCap/> Education</h3><article><time>PRESENT</time><h4>AI Agentic & Product Management</h4><p>IIT Patna</p></article><article><time>JUNE 2025</time><h4>B.E. Computer Science</h4><p>Chandigarh University</p></article></Reveal><Reveal className="education"><h3><Award/> Certifications & recognition</h3>{certs.map(c=><article className="cert" key={c[1]}><div><time>{c[0]}</time><h4>{c[1]}</h4></div><Award size={18}/></article>)}</Reveal></div></section>

      <section className="section quote"><div className="section-tag">WORKING STYLE</div><blockquote>“Clear thinking. Thoughtful execution.<br/><span>Products that earn their place.</span>”</blockquote><p>Testimonials will be added after client approval.</p></section>

      <section id="contact" className="section contact"><div className="contact-copy"><div className="section-tag">06 / CONTACT</div><h2>Let’s build something<br/><span>worth choosing.</span></h2><p>Hiring for a product role, shaping an early-stage idea, or looking for someone who can bridge product and technology? Let’s talk.</p><div className="socials"><a href="mailto:soumyasindhu47@gmail.com"><Mail/>Email</a><a href="https://linkedin.com/in/soumyasindhu" target="_blank"><Linkedin/>LinkedIn</a><a href="https://github.com/soumyasindhu" target="_blank"><Github/>GitHub</a></div></div><form onSubmit={submit}><div className="field-row"><label>Name<input required name="name" placeholder="Your name"/></label><label>Email<input required type="email" name="email" placeholder="you@company.com"/></label></div><label>Company <span>(optional)</span><input name="company" placeholder="Company or startup"/></label><label>How can I help?<textarea required name="message" maxLength={3000} rows={5} placeholder="Tell me a little about the role or project..."/></label><input className="honeypot" name="website" tabIndex={-1} autoComplete="off"/><button disabled={sent==="loading" || sent==="success"} className="button primary" type="submit">{sent==="loading" ? "Sending…" : sent==="success" ? "Message sent" : sent==="fallback" ? "Open email app again" : "Send message"}<Send size={17}/></button>{sent==="fallback"&&<p className="form-status">Your email app was opened with the message filled in. Send it there to complete delivery.</p>}{sent==="error"&&<p className="form-status">Couldn’t send right now. <a href="mailto:soumyasindhu47@gmail.com">Email me directly instead.</a></p>}</form></section>
    </main>
    <footer><a href="#home" className="brand"><span>S</span> Soumya.</a><p>Product Manager · AI & technology · Noida, India</p><button onClick={() => scrollTo({top:0, behavior:"smooth"})}>Back to top <ArrowUp size={15}/></button></footer>
    <AnimatePresence>{palette && <motion.div className="palette-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setPalette(false)}><motion.div className="palette" initial={{opacity:0,scale:.96,y:-10}} animate={{opacity:1,scale:1,y:0}} exit={{opacity:0,scale:.96}} onClick={e=>e.stopPropagation()}><div><Command/> Jump to… <kbd>ESC</kbd></div>{nav.map(x=><button onClick={()=>go(x)} key={x}><span>{x}</span><ArrowRight/></button>)}</motion.div></motion.div>}</AnimatePresence>
  </>;
}
