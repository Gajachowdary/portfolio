"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowDown, ArrowUpRight, BriefcaseBusiness, Check, Copy, Download, Github, Linkedin, Menu, RotateCcw, X } from "lucide-react";
import { profile, projects, skillCategories } from "@/lib/data";
import HeroMedia from "@/components/HeroMedia";

const navItems = [
  ["about", "About"], ["skills", "Skills"], ["projects", "Projects"], ["experience", "Experience"],
  ["education", "Education"], ["achievements", "Achievements"], ["contact", "Contact"],
] as const;

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("about");
  const [skillFilter, setSkillFilter] = useState("All");
  const [copied, setCopied] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const sections = navItems.map(([id]) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const visibleCategories = skillFilter === "All" ? skillCategories : skillCategories.filter(category => category.name === skillFilter);

  return (
    <main>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      <header className="nav-shell">
        <nav className="nav" aria-label="Primary navigation">
          <a className="brand" href="#top" aria-label="Back to top"><span className="brand-mark">PG</span><span>Paturu Gajapathi</span></a>
          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            {navItems.map(([id, label]) => (
              <a key={id} href={`#${id}`} className={active === id ? "active" : ""} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
          </div>
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</button>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-grid">
          <motion.div className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <p className="eyebrow"><span /> Hello, I&apos;m</p>
            <h1>Paturu <em>Gajapathi</em></h1>
            <p className="hero-role">Computer Science and Engineering Student</p>
            <p className="hero-lead">Interested in <strong>Artificial Intelligence</strong>, <strong>Machine Learning</strong> and <strong>Web Development</strong>.</p>
            <p className="hero-body">I build responsive web experiences and explore intelligent technology solutions.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#projects">Explore My Work <ArrowDown size={16} /></a>
              <a className="button button-light" href="/resume/Paturu-Gajapathi-Resume.pdf" download>Download Resume <Download size={16} /></a>
              <a className="text-link" href="#contact">Contact Me <ArrowUpRight size={16} /></a>
            </div>
          </motion.div>

          <motion.div className="portrait-wrap" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.15 }}>
            <HeroMedia />
          </motion.div>
        </div>
        <a className="scroll-cue" href="#about"><span>Scroll to explore</span><ArrowDown size={15} /></a>
      </section>

      <section className="section about" id="about">
        <div className="section-heading"><p>01 / About</p><h2>Engineer, builder,<br /><em>lifelong learner.</em></h2></div>
        <div className="about-grid">
          <div className="about-copy">
            <p className="large-copy">I&apos;m a Computer Science and Engineering student focused on creating thoughtful digital experiences and exploring where software meets intelligence.</p>
            <p>I enjoy turning ideas into responsive interfaces, understanding real user needs, and learning the technologies required to deliver a complete solution.</p>
            <p>My goal is to grow as a full-stack developer while building practical applications in AI, machine learning, and modern web development.</p>
          </div>
          <button className={`developer-card ${flipped ? "flipped" : ""}`} onClick={() => setFlipped(!flipped)} aria-label="Flip developer ID card">
            <div className="card-inner">
              <div className="card-face card-front">
                <div className="card-top"><span>DEVELOPER ID</span><span>2027</span></div>
                <div className="card-photo"><Image src="/images/profile-card.jpg" alt="Paturu Gajapathi" fill sizes="180px" /></div>
                <div><h3>Paturu Gajapathi</h3><p>Computer Science and Engineering</p></div>
                <div className="barcode" aria-hidden="true" /><span className="flip-cue"><RotateCcw size={13} /> Tap to flip</span>
              </div>
              <div className="card-face card-back">
                <div className="card-top"><span>PROFILE</span><span>PG / 01</span></div>
                <dl><div><dt>Degree</dt><dd>B.Tech CSE</dd></div><div><dt>University</dt><dd>Kalasalingam Academy of Research and Education</dd></div><div><dt>GPA</dt><dd>7.7</dd></div><div><dt>Internship</dt><dd>Full Stack Development</dd></div></dl>
                <div className="card-tags"><span>AI</span><span>ML</span><span>WEB</span></div>
              </div>
            </div>
          </button>
          <aside className="quick-facts">
            <p className="mini-label">Quick facts</p>
            <dl><div><dt>Degree</dt><dd>B.Tech CSE</dd></div><div><dt>University</dt><dd>Kalasalingam Academy of Research and Education</dd></div><div><dt>GPA</dt><dd>7.7</dd></div><div><dt>Graduation</dt><dd>2027</dd></div></dl>
            <div className="social-row"><a href={profile.github} target="_blank" rel="noreferrer"><Github /> GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin /> LinkedIn</a></div>
          </aside>
        </div>
      </section>

      <section className="section skills" id="skills">
        <div className="section-heading split"><div><p>02 / Skills</p><h2>The technologies<br /><em>I work with.</em></h2></div><div className="filters" aria-label="Filter skills">{"All,".split(",").concat(skillCategories.map(c => c.name)).map(name => name && <button key={name} className={skillFilter === name ? "selected" : ""} onClick={() => setSkillFilter(name)}>{name}</button>)}</div></div>
        <motion.div className="skill-grid" layout>
          {visibleCategories.flatMap(category => category.skills.map(skill => (
            <motion.article layout initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="skill-card" key={skill.name}>
              <div className="skill-index">{skill.name.slice(0, 2).toUpperCase()}</div><div><p>{category.name}</p><h3>{skill.name}</h3><span>{skill.detail}</span></div><ArrowUpRight className="skill-arrow" />
            </motion.article>
          )))}
        </motion.div>
      </section>

      <section className="section projects" id="projects">
        <div className="section-heading"><p>03 / Selected projects</p><h2>Built to solve,<br /><em>designed to explain.</em></h2></div>
        <div className="project-list">
          {projects.map((project, index) => (
            <motion.article className="project-card" key={project.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }}>
              <div className="project-copy"><div className="project-number">{project.number}</div><p className="mini-label">{project.type}</p><h3>{project.title}</h3><p className="project-description">{project.description}</p><div className="tech-row">{project.technologies.map(tech => <span key={tech}>{tech}</span>)}</div><ul>{project.features.map(feature => <li key={feature}><Check size={14} /> {feature}</li>)}</ul></div>
              <div className={`project-visual visual-${index + 1}`}><div className="concept-label">Conceptual interface</div>{index === 0 ? <SecurityVisual /> : <HealthVisual />}</div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="section experience" id="experience">
        <div className="section-heading split"><div><p>04 / Experience</p><h2>Applied engineering.<br /><em>Real responsibility.</em></h2></div><div className="score"><strong>95</strong><span>/100</span><p>Grade A · Excellent</p></div></div>
        <div className="timeline">
          <div className="timeline-line" />
          <motion.article className="timeline-card" initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div className="timeline-marker"><BriefcaseBusiness /></div><div className="timeline-meta"><p>Sep – Oct 2026</p><span>Full Stack Development</span></div><h3>Full Stack Development Intern</h3><p className="organization">VirtualWorks Lab <span>(by Noivrn)</span></p>
            <p>Selected for a competitive full-stack development program and completed <strong>150 hours</strong> of applied engineering work.</p>
            <div className="intern-apps"><span>User Profile Card Generator</span><span>Coffee Rating Application</span><span>Team Availability Tracker</span><span>Quote Generator with History</span></div>
          </motion.article>
        </div>
      </section>

      <section className="section education" id="education">
        <div className="section-heading"><p>05 / Education</p><h2>Academic foundation.</h2></div>
        <div className="education-list">
          {[{year:"2027",degree:"B.Tech — Computer Science and Engineering",school:"Kalasalingam Academy of Research and Education",score:"7.7",label:"GPA"},{year:"2023",degree:"Intermediate",school:"Narayana Junior College",score:"93.1%",label:"Percentage"},{year:"2021",degree:"Secondary Education",school:"Sri Sainadh High School",score:"100%",label:"Percentage"}].map((item, i) => (
            <motion.article key={item.degree} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}><span className="education-year">{item.year}</span><div><h3>{item.degree}</h3><p>{item.school}</p></div><div className="education-score"><strong>{item.score}</strong><span>{item.label}</span></div></motion.article>
          ))}
        </div>
      </section>

      <section className="section achievements" id="achievements">
        <div className="section-heading"><p>06 / Achievements</p><h2>Beyond the classroom.</h2></div>
        <div className="achievement-grid">
          <motion.article initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}><span className="achievement-number">01</span><div className="achievement-icon">HACK</div><h3>Hackathon Participant</h3><p>Participated in a coding hackathon, collaborating with a cross-functional team to deliver an innovative solution under time constraints.</p></motion.article>
          <motion.article initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}><span className="achievement-number">02</span><div className="achievement-icon">LEAD</div><h3>Team Leadership</h3><p>Demonstrated the ability to lead and coordinate teams in academic projects and collaborative environments.</p></motion.article>
        </div>
      </section>

      <section className="section contact" id="contact">
        <div className="contact-heading"><p>07 / Contact</p><h2>Have an idea?<br /><em>Let&apos;s build something meaningful.</em></h2></div>
        <div className="contact-grid">
          <a href={`mailto:${profile.email}`} className="contact-primary"><span>Email</span><strong>{profile.email}</strong><ArrowUpRight /></a>
          <a href="tel:+918977102875" className="contact-primary"><span>Phone</span><strong>+91-8977102875</strong><ArrowUpRight /></a>
          <button className="copy-button" onClick={copyEmail}>{copied ? <Check /> : <Copy />} {copied ? "Copied" : "Copy email"}</button>
        </div>
        <div className="contact-socials"><a href={profile.github} target="_blank" rel="noreferrer"><Github /> GitHub <ArrowUpRight /></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin /> LinkedIn <ArrowUpRight /></a></div>
      </section>

      <footer><a className="brand" href="#top"><span className="brand-mark">PG</span><span>Paturu Gajapathi</span></a><p>© 2026 Paturu Gajapathi</p><a href="#top">Back to top <ArrowUpRight /></a></footer>
    </main>
  );
}

function SecurityVisual() { return <div className="security-ui"><div className="ui-sidebar"><span /><i /><i /><i /></div><div className="ui-main"><div className="ui-head"><span>Security Overview</span><b>Scan</b></div><div className="risk-card"><span>Risk status</span><strong>3 findings</strong><div className="risk-bar"><i /><i /><i /></div></div><div className="finding"><b>01</b><span>Input validation</span><em>Review</em></div><div className="finding"><b>02</b><span>API response</span><em>Review</em></div></div></div>; }
function HealthVisual() { return <div className="health-ui"><aside><span>Care<span>+</span></span><i /><i /><i /></aside><div><div className="health-head"><span>Patient overview</span><b>Today</b></div><div className="patient-row"><div className="avatar" /><span><b>Patient record</b><small>Updated records</small></span><em>Active</em></div><div className="vitals"><div><span>Heart rate</span><strong>72</strong></div><div><span>Records</span><strong>24</strong></div><div><span>Visits</span><strong>08</strong></div></div><div className="chart"><i /><i /><i /><i /><i /><i /><i /></div></div></div>; }
