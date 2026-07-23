"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowLeft, ArrowRight, Bot, Braces, Check, ChevronRight, CircleDot,
  Clock3, Code2, Database, ExternalLink, Github, Layers3, LockKeyhole,
  Network, Play, ShieldCheck, Sparkles, Users, WandSparkles, X, Zap,
} from "lucide-react";

type Project = {
  id: string; index: string; eyebrow: string; name: string; short: string;
  statement: string; accent: string; accent2: string; stats: [string, string][];
  features: string[]; stack: string[]; nodes: string[];
  challenge: string; decision: string; result: string; future: string[];
};

const projectData: Project[] = [
  {
    id: "botbridge", index: "01", eyebrow: "AI CUSTOMER EXPERIENCE", name: "BotBridge",
    short: "An AI conversation layer that turns support into scalable, qualified engagement.",
    statement: "Manual customer interactions were creating slow responses, inconsistent qualification, and a hard ceiling on support capacity.",
    accent: "#7c5cff", accent2: "#35d6ed",
    stats: [["24/7", "automated engagement"], ["Multi-step", "conversation logic"], ["API-first", "integration layer"]],
    features: ["AI chatbot platform", "Lead generation automation", "Multi-step workflows", "Prompt engineering", "Dashboard & analytics", "Responsive operator UI"],
    stack: ["React.js", "Next.js", "Node.js", "Express.js", "PostgreSQL", "Tailwind CSS", "OpenAI API", "TypeScript"],
    nodes: ["Customer", "Intent router", "LLM orchestrator", "Business tools", "Analytics"],
    challenge: "LLM responses needed to feel natural without losing business rules, context, or control across longer conversations.",
    decision: "Separated deterministic workflow state from generative responses, with structured prompts and API boundaries around every business action.",
    result: "A scalable foundation for always-on support, automated qualification, and measurable conversation performance.",
    future: ["RAG knowledge sources", "Human hand-off queues", "Conversation quality scoring"],
  },
  {
    id: "orga", index: "02", eyebrow: "ENTERPRISE OPERATIONS", name: "ORGA",
    short: "One calm operating system for the entire employee lifecycle.",
    statement: "Fragmented HR processes made routine operations slower, less transparent, and increasingly difficult to govern as teams grew.",
    accent: "#49a5ff", accent2: "#77f0c5",
    stats: [["10", "connected modules"], ["RBAC", "permission model"], ["Single", "source of truth"]],
    features: ["Employee management", "Attendance & leave", "Payroll operations", "Recruitment pipeline", "Performance tracking", "Dashboards & analytics"],
    stack: ["React.js", "Next.js", "Node.js", "Express.js", "PostgreSQL", "Tailwind CSS", "JWT", "TypeScript"],
    nodes: ["Workforce", "Next.js client", "REST services", "Policy engine", "PostgreSQL"],
    challenge: "Every module shared employee data while demanding different roles, approval paths, and audit-sensitive state changes.",
    decision: "Designed a modular SaaS architecture with normalized domain models, guarded service boundaries, indexed queries, and policy-driven authorization.",
    result: "A coherent enterprise HRMS that reduces operational fragmentation while staying extensible for new policies and modules.",
    future: ["Automated payroll compliance", "Predictive workforce insights", "Employee self-service mobile app"],
  },
  {
    id: "ai-pm", index: "03", eyebrow: "AGENTIC PRODUCT WORK", name: "AI Product Assistant",
    short: "A product copilot that turns ambiguity into structured, execution-ready artifacts.",
    statement: "Product teams repeatedly rebuild the same context across PRDs, stories, sprint plans, notes, and roadmap documentation.",
    accent: "#d966ff", accent2: "#ffb65c",
    stats: [["8+", "PM workflows"], ["Multi-agent", "orchestration"], ["RAG-ready", "context layer"]],
    features: ["AI PRD generator", "User stories & criteria", "Sprint planning", "Meeting intelligence", "Product roadmaps", "AI chat assistant"],
    stack: ["Next.js", "React.js", "Node.js", "Python", "OpenAI API", "LangChain", "PostgreSQL", "Tailwind CSS"],
    nodes: ["PM brief", "Planner agent", "Specialist agents", "Quality review", "Workspace"],
    challenge: "Outputs had to stay consistent across documents while specialized agents reasoned independently with incomplete product context.",
    decision: "Created a shared context model, explicit agent contracts, staged prompt chains, and a review pass before structured output generation.",
    result: "A reusable agentic workspace that accelerates product documentation while keeping the Product Manager in control.",
    future: ["Workspace RAG", "Jira & Notion sync", "Evidence-grounded product discovery"],
  },
];

const earlierProjects = [
  {
    no: "04", title: "Property Listing Platform", type: "DISCOVERY TO DELIVERY",
    description: "A real-estate platform with authentication, fast property search, and structured listing modules backed by indexed queries.",
    outcome: "45% faster search", stack: ["Laravel", "MySQL", "System Design"],
  },
  {
    no: "05", title: ".exe to .apk Converter", type: "SYSTEMS PRODUCT",
    description: "A cross-platform compatibility concept using SMALI and system-call mapping to bridge Windows applications and Android environments.",
    outcome: "Compatibility research", stack: ["C++", "Python", "SMALI"],
  },
  {
    no: "06", title: "IoT Air Monitoring", type: "CONNECTED PRODUCT",
    description: "A sensor-based air and fire monitoring system with real-time alerts, location awareness, and GPS tracking.",
    outcome: "Real-time alerts", stack: ["Raspberry Pi", "AWS", "IoT"],
  },
];

function ProductPreview({ project, compact = false }: { project: Project; compact?: boolean }) {
  return <div className={`product-preview ${compact ? "compact" : ""}`} style={{ "--accent": project.accent, "--accent2": project.accent2 } as React.CSSProperties}>
    <div className="preview-chrome"><span/><span/><span/><small>{project.id}.product</small></div>
    <div className="preview-shell">
      <aside><div className="preview-mark"><Sparkles/></div>{[1,2,3,4].map(x=><i key={x}/>)}</aside>
      <div className="preview-main">
        <header><span>Overview</span><div><i/><i/></div></header>
        <div className="preview-kicker">{project.eyebrow}</div>
        <strong>{project.name}</strong>
        <div className="preview-chart"><i/><i/><i/><i/><i/><i/><i/></div>
        <div className="preview-cards">{project.stats.map(([n,l])=><div key={l}><b>{n}</b><small>{l}</small></div>)}</div>
      </div>
    </div>
    <div className="preview-glow"/>
  </div>;
}

function Architecture({ project }: { project: Project }) {
  const icons = [Users, Network, Bot, Braces, Database];
  return <div className="architecture" style={{ "--accent": project.accent } as React.CSSProperties}>
    {project.nodes.map((node, i) => {
      const Icon = icons[i];
      return <div className="arch-step" key={node}>
        <motion.div initial={{ opacity: .3, scale: .85 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * .12 }}><Icon/><span>{node}</span></motion.div>
        {i < project.nodes.length - 1 && <motion.i initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ delay: .12 + i * .12 }}/>}
      </div>;
    })}
  </div>;
}

function CaseStudy({ project, close }: { project: Project; close: () => void }) {
  return <motion.div className="case-overlay" role="dialog" aria-modal="true" aria-label={`${project.name} case study`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
    <motion.div className="case-study" initial={{ y: "5%", scale: .985 }} animate={{ y: 0, scale: 1 }} exit={{ y: "4%", opacity: 0 }} transition={{ type: "spring", damping: 28, stiffness: 240 }}>
      <nav className="case-nav"><button onClick={close}><X/> Close</button><span>{project.index} / CASE STUDY</span><div><button aria-label="Request demo"><Play/> Demo</button><button aria-label="Private repository"><Github/> Private</button></div></nav>
      <section className="case-hero" style={{ "--accent": project.accent, "--accent2": project.accent2 } as React.CSSProperties}>
        <div className="case-orb"/>
        <div><div className="case-eyebrow">{project.eyebrow}</div><h2>{project.name}</h2><p>{project.short}</p><div className="case-actions"><a href="#case-story">Read the story <ArrowRight/></a><span><LockKeyhole/> Demo & repository available on request</span></div></div>
        <ProductPreview project={project}/>
      </section>
      <div id="case-story" className="case-body">
        <section className="story-intro"><span>THE PROBLEM</span><h3>{project.statement}</h3><p>Instead of treating this as a feature checklist, I framed the product around the job users needed done—and the operational constraints the system had to respect.</p></section>
        <section className="case-stats">{project.stats.map(([n,l],i)=><motion.div key={l} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.1}}><strong>{n}</strong><span>{l}</span></motion.div>)}</section>
        <section className="case-block"><div className="case-heading"><span>01 / SOLUTION</span><h3>Complex underneath.<br/>Calm on the surface.</h3><p>The experience gives users a focused interface while modular services handle workflow, data, intelligence, and analytics behind the scenes.</p></div><ProductPreview project={project} compact/></section>
        <section className="case-block architecture-block"><div className="case-heading"><span>02 / PRODUCT ARCHITECTURE</span><h3>A system designed as a flow, not a pile of screens.</h3></div><Architecture project={project}/></section>
        <section className="case-block"><div className="case-heading"><span>03 / CAPABILITIES</span><h3>Everything the user needs.<br/>Nothing they don’t.</h3></div><div className="feature-grid">{project.features.map((f,i)=>{const FeatureIcon=[WandSparkles,Zap,Layers3,CircleDot,ShieldCheck,Clock3][i];return <motion.article key={f} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:(i%3)*.08}}><small>0{i+1}</small><FeatureIcon size={22}/><h4>{f}</h4><p>Designed as a focused capability within one connected product workflow.</p></motion.article>})}</div></section>
        <section className="decision-section"><div><span>ENGINEERING DECISION</span><h3>{project.challenge}</h3></div><div className="decision-card"><Code2/><small>THE APPROACH</small><p>{project.decision}</p><pre><code>{`type ProductFlow = {\n  context: SharedContext;\n  guardrails: Policy[];\n  outcome: MeasurableResult;\n}`}</code></pre></div></section>
        <section className="case-block results"><div className="case-heading"><span>04 / RESULTS & IMPACT</span><h3>{project.result}</h3></div><div className="results-row"><div><Sparkles/><b>Product thinking</b><p>Problem framing translated into an intentional product system.</p></div><div><Zap/><b>Engineering depth</b><p>Architecture choices balanced speed, control, and scale.</p></div><div><Users/><b>User value</b><p>A clear experience reduces friction in complex workflows.</p></div></div></section>
        <section className="case-block stack-block"><div className="case-heading"><span>05 / TECHNOLOGY</span><h3>The build system.</h3></div><div className="stack-cloud">{project.stack.map(x=><span key={x}>{x}</span>)}</div></section>
        <section className="lesson-grid"><article><span>LESSON LEARNED</span><h3>Good architecture starts with product clarity.</h3><p>The strongest technical decisions came after mapping the user journey, state changes, and business rules—not before.</p></article><article><span>WHAT’S NEXT</span>{project.future.map(x=><p key={x}><Check/>{x}</p>)}</article></section>
        <section className="case-footer"><span>END OF CASE STUDY</span><h3>Want to see how it works?</h3><p>Live product access and source code are private. I’m happy to walk through the product, trade-offs, and implementation in a conversation.</p><a href="#contact" onClick={close}>Start a conversation <ArrowRight/></a></section>
      </div>
    </motion.div>
  </motion.div>;
}

export default function ProjectShowcase() {
  const [selected, setSelected] = useState<Project | null>(null);
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".project-chapter").forEach(chapter => {
        const visual = chapter.querySelector(".chapter-visual");
        gsap.fromTo(visual, { y: 60, rotateX: 5 }, { y: -25, rotateX: 0, ease: "none", scrollTrigger: { trigger: chapter, start: "top bottom", end: "bottom top", scrub: 1 } });
      });
    }, root);
    return () => context.revert();
  }, []);
  useEffect(() => {
    document.body.style.overflow = selected ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [selected]);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setSelected(null); };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  return <section id="projects" ref={root} className="projects projects-premium">
    <div className="projects-head">
      <div><div className="section-tag">03 / SELECTED WORK</div><h2>Products, told as<br/><span>case studies.</span></h2></div>
      <p>Three systems where product strategy, AI, UX, and engineering come together. Select a chapter to enter the full story.</p>
    </div>
    <div className="project-chapters">
      {projectData.map((p, i)=><motion.article className="project-chapter" key={p.id} role="button" tabIndex={0} aria-label={`Open ${p.name} case study`} onClick={()=>setSelected(p)} onKeyDown={event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();setSelected(p)}}} initial={{opacity:0,y:35}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-10%"}} transition={{duration:.7}}>
        <div className="chapter-copy">
          <div className="chapter-meta"><span>{p.index}</span><i/><small>{p.eyebrow}</small></div>
          <h3>{p.name}</h3><p>{p.short}</p>
          <div className="chapter-stack">{p.stack.slice(0,4).map(x=><span key={x}>{x}</span>)}</div>
          <button>Explore case study <ArrowRight/></button>
        </div>
        <div className="chapter-visual" style={{ "--accent":p.accent,"--accent2":p.accent2 } as React.CSSProperties}>
          <div className="chapter-number">{p.index}</div><ProductPreview project={p}/>
          <div className="chapter-float"><Sparkles/><span><small>DESIGNED FOR</small><b>{i===0?"CONVERSION":i===1?"CLARITY":"MOMENTUM"}</b></span></div>
        </div>
        <div className="chapter-arrow"><ChevronRight/></div>
      </motion.article>)}
    </div>
    <div className="earlier-work">
      <div className="earlier-head">
        <div><span>MORE FROM THE ARCHIVE</span><h3>Earlier builds &<br/>technical explorations.</h3></div>
        <p>Selected work that shaped my systems thinking, technical range, and approach to solving unfamiliar problems.</p>
      </div>
      <div className="earlier-list">
        {earlierProjects.map((project, i) =>
          <motion.article key={project.title} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.08}}>
            <div className="earlier-index">{project.no}</div>
            <div className="earlier-title"><small>{project.type}</small><h4>{project.title}</h4></div>
            <p>{project.description}</p>
            <div className="earlier-outcome"><small>OUTCOME</small><b>{project.outcome}</b></div>
            <div className="earlier-tech">{project.stack.map(item=><span key={item}>{item}</span>)}</div>
            <ArrowRight className="earlier-arrow"/>
          </motion.article>
        )}
      </div>
    </div>
    <div className="projects-close"><span>STRATEGY</span><i/><span>DESIGN</span><i/><span>ENGINEERING</span><i/><span>IMPACT</span></div>
    <AnimatePresence>{selected&&<CaseStudy project={selected} close={()=>setSelected(null)}/>}</AnimatePresence>
  </section>;
}
