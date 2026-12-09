import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Linkedin, Menu, X, MoveUpRight, Sun, Moon } from 'lucide-react';

const asset = (name: string) => `https://raw.githubusercontent.com/vikiviki13/Vigneshwaranportfolio/main/public/images/${name}`;
const projects = [
  { name: 'Accounts ERP', type: 'Enterprise SaaS · 2025', summary: 'Making complex financial operations feel clear, connected and controllable.', role: 'Product design · UX strategy', image: asset('image12.png'), tags: ['ERP', 'Accounting', 'B2B'] },
  { name: 'DocLink', type: 'Healthcare · Mobile app', summary: 'A connected care experience for discovering doctors, booking visits and managing consultations.', role: 'Product design', image: asset('image3.png'), tags: ['Healthcare', 'Mobile', 'Research'] },
  { name: 'Hospital Management', type: 'Healthcare · SaaS', summary: 'A modular workspace that helps hospital teams navigate operational data with confidence.', role: 'UI/UX design', image: asset('image13.png'), tags: ['SaaS', 'Dashboard', 'B2B'] },
  { name: 'IRCTC Website Redesign', type: 'Independent case study · 2026', summary: 'A booking-first homepage concept that improves hierarchy, clarity and service discovery.', role: 'UX case study', image: asset('image14.png'), tags: ['Travel', 'Redesign', 'Web'] },
  { name: 'Hourly', type: 'Product concept · 2026', summary: 'A lightweight time-tracking experience for people who want a clearer view of their workday.', role: 'Product design · Prototyping', image: asset('image15.png'), tags: ['Productivity', 'Web app', 'Concept'] },
];
const skills = ['Product strategy', 'User research', 'Information architecture', 'Interaction design', 'Design systems', 'Prototyping', 'Usability testing', 'Figma', 'AI-assisted workflows'];
const experiences = [
  { role: 'Junior Product Designer', company: 'QuGates Technologies', date: 'Jul 2025 — Present', detail: 'Designing ERP, accounting and administration experiences. Translating business processes into clear workflows, scalable interfaces and practical design systems.' },
  { role: 'UX Intern', company: 'QuGates Technologies', date: 'Apr 2025 — Jun 2025', detail: 'Supported product discovery through competitive analysis and UX exploration for a healthcare appointment platform.' },
  { role: 'Production Associate', company: 'Foxconn Hon Hai', date: 'Oct 2023 — Nov 2024', detail: 'Built a foundation in structured operations, cross-functional collaboration and quality-focused processes.' },
];
function Eyebrow({ children }: { children: React.ReactNode }) { return <p className="eyebrow">{children}</p>; }
function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [theme, setTheme] = React.useState<'light' | 'dark'>(() => {
    try { return localStorage.getItem('portfolio-theme') === 'dark' ? 'dark' : 'light'; } catch { return 'light'; }
  });
  React.useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#101412' : '#f5f5f2');
    try { localStorage.setItem('portfolio-theme', theme); } catch { /* storage may be unavailable */ }
  }, [theme]);
  const nav = [['Work','#work'],['Approach','#approach'],['Experience','#experience'],['About','#about']];
  return <div className="site-shell" data-theme={theme}>
    <header className="topbar">
      <a className="wordmark" href="#top" aria-label="Vigneshwaran home">V<span>.</span></a>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>{nav.map(([label,href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav>
      <div className="topbar-actions"><button className="theme-toggle" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`} title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}>{theme === 'light' ? <Moon size={16}/> : <Sun size={16}/>}<span>{theme === 'light' ? 'Dark' : 'Light'}</span></button><a className="nav-cta" href="mailto:vigneshwaranvmece@gmail.com">Let’s talk <ArrowUpRight size={15}/></a></div>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
    </header>
    <main id="top">
      <section className="hero section-wrap">
        <div className="hero-copy">
          <motion.div initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.6}} className="availability"><span/> Product Designer · Chennai, India</motion.div>
          <motion.h1 initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:.08}}>I design digital products that make <span>complexity feel simple.</span></motion.h1>
          <motion.div className="hero-bottom" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.3}}>
            <p>I'm Vigneshwaran — a product designer focused on SaaS, ERP and meaningful everyday experiences. I turn complicated workflows into products people can use with confidence.</p>
            <a className="text-link" href="#work">Explore selected work <ArrowRight size={17}/></a>
          </motion.div>
        </div>
        <div className="hero-aside"><div className="hero-orbit"><div className="orbit-core">Design<br/>with intent.</div><span className="orbit-dot dot-one"/><span className="orbit-dot dot-two"/><span className="orbit-dot dot-three"/></div><p>Thoughtful by default.<br/>Useful by design.</p></div>
      </section>
      <section id="work" className="section-wrap work-section">
        <div className="section-heading"><div><Eyebrow>Selected work · 2025—26</Eyebrow><h2>Products built around<br/>real human needs.</h2></div><p>A selection of product experiences across enterprise software, healthcare and digital services.</p></div>
        <div className="project-grid">{projects.map((p,i)=><motion.article className={i===0 ? 'project-card featured' : 'project-card'} key={p.name} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.55,delay:(i%2)*.08}}>
          <a href={i===3 ? 'https://www.behance.net/gallery/253258441/IRCTC-Redesign' : i===4 ? 'https://hourly-tracker-v1.vercel.app/' : 'mailto:vigneshwaranvmece@gmail.com?subject='+encodeURIComponent('Tell me about '+p.name)} target={i===3||i===4 ? '_blank' : undefined} rel="noreferrer" className="project-image"><img src={p.image} alt={p.name} loading="lazy"/><span className="image-arrow"><ArrowUpRight/></span></a>
          <div className="project-meta"><span>{p.type}</span><span>{p.role}</span></div><h3>{p.name}</h3><p>{p.summary}</p><div className="tag-row">{p.tags.map(t=><span key={t}>{t}</span>)}</div>
        </motion.article>)}</div>
      </section>
      <section id="approach" className="approach-section"><div className="section-wrap approach-inner"><div><Eyebrow>How I think</Eyebrow><h2>Good design is<br/><span>clarity in action.</span></h2></div><div className="approach-copy"><p className="lead">I enjoy untangling complex systems and shaping them into calm, predictable experiences.</p><p>My process balances user needs with business realities. I ask questions, map the problem, test assumptions and refine the details until the experience feels natural — not just visually polished.</p><a className="text-link" href="mailto:vigneshwaranvmece@gmail.com">Start a conversation <ArrowUpRight size={17}/></a></div></div></section>
      <section className="section-wrap expertise-section"><div className="section-heading"><div><Eyebrow>Capabilities</Eyebrow><h2>From first question<br/>to final detail.</h2></div><p>A practical toolkit for taking a product from ambiguity to a clear, buildable experience.</p></div><div className="skills-list">{skills.map((s,i)=><div key={s}><span>0{i+1}</span>{s}<ArrowUpRight size={16}/></div>)}</div></section>
      <section id="experience" className="section-wrap experience-section"><div className="section-heading"><div><Eyebrow>Experience</Eyebrow><h2>Learning by<br/>making things work.</h2></div><p>Experience across product design and operational environments.</p></div><div className="timeline">{experiences.map(e=><article key={e.role}><div className="timeline-date">{e.date}</div><div><h3>{e.role}</h3><p className="company">{e.company}</p><p>{e.detail}</p></div></article>)}</div></section>
      <section id="about" className="about-section"><div className="section-wrap about-inner"><Eyebrow>A little about me</Eyebrow><h2>Curious about people.<br/>Interested in systems.<br/><span>Always learning.</span></h2><div className="about-bottom"><p>Outside the pixels, I’m exploring AI-assisted product design, building my understanding of technology and finding better ways to make digital tools useful.</p><a className="text-link" href="https://www.linkedin.com/in/vigneshwaran-v-m-24386b372/" target="_blank" rel="noreferrer">More on LinkedIn <ArrowUpRight size={17}/></a></div></div></section>
    </main>
    <footer className="footer section-wrap" id="contact"><Eyebrow>Have a good problem to solve?</Eyebrow><h2>Let’s make it<br/><span>make sense.</span></h2><div className="footer-bottom"><a className="email-link" href="mailto:vigneshwaranvmece@gmail.com">vigneshwaranvmece@gmail.com <ArrowUpRight size={18}/></a><div className="social-links"><a href="https://www.linkedin.com/in/vigneshwaran-v-m-24386b372/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a><a href="https://www.behance.net/vmvchannel" target="_blank" rel="noreferrer">Behance <MoveUpRight size={16}/></a></div><span>© {new Date().getFullYear()} Vigneshwaran</span></div></footer>
  </div>;
}
export default App;