import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Linkedin, Menu, X, Sun, Moon } from 'lucide-react';

const asset = (name: string) => `https://raw.githubusercontent.com/vikiviki13/Vigneshwaranportfolio/main/public/images/${name}`;
const projects = [
  { number:'01', name:'Accounts ERP', type:'Enterprise SaaS', summary:'Bringing clarity to complex financial operations, accounting workflows and business decisions.', image:asset('image12.png'), tags:['Product design','ERP','B2B'] },
  { number:'02', name:'DocLink', type:'Healthcare · Mobile', summary:'A connected care experience for discovering doctors, booking appointments and managing consultations.', image:asset('image3.png'), tags:['Mobile app','Healthcare','UX'] },
  { number:'03', name:'Hospital Management', type:'Healthcare · SaaS', summary:'A modular workspace that helps hospital teams manage operational information with confidence.', image:asset('image13.png'), tags:['SaaS','Dashboard','B2B'] },
  { number:'04', name:'IRCTC Redesign', type:'Independent case study', summary:'A booking-first redesign concept focused on clearer hierarchy and easier service discovery.', image:asset('image14.png'), tags:['Web design','Travel','Case study'], href:'https://www.behance.net/gallery/253258441/IRCTC-Redesign' },
  { number:'05', name:'Hourly', type:'Product concept', summary:'A lightweight time-tracking experience that makes the shape of a workday easier to understand.', image:asset('image15.png'), tags:['Productivity','Web app','Concept'], href:'https://hourly-tracker-v1.vercel.app/' },
];
const skills=['Product strategy','UX research','Information architecture','Interaction design','Design systems','Prototyping','Usability testing'];
const experience=[
  {date:'2025 — Present',role:'Junior Product Designer',company:'QuGates Technologies',detail:'Designing ERP, accounting and administration experiences. Turning complex business processes into clear workflows and scalable interfaces.'},
  {date:'2025',role:'UX Intern',company:'QuGates Technologies',detail:'Supported product discovery and UX exploration for a healthcare appointment platform.'},
  {date:'2023 — 2024',role:'Production Associate',company:'Foxconn Hon Hai',detail:'Built a foundation in structured operations, cross-functional collaboration and quality-focused processes.'}
];
function App(){
 const [theme,setTheme]=React.useState<'dark'|'light'>(()=>{try{return localStorage.getItem('portfolio-theme')==='light'?'light':'dark'}catch{return'dark'}});
 const [menuOpen,setMenuOpen]=React.useState(false);
 React.useEffect(()=>{document.documentElement.dataset.theme=theme;document.querySelector('meta[name="theme-color"]')?.setAttribute('content',theme==='dark'?'#111411':'#f4f4ef');try{localStorage.setItem('portfolio-theme',theme)}catch{}},[theme]);
 const nav=[['Work','#work'],['About','#about'],['Experience','#experience']];
 return <div className="portfolio" data-theme={theme}>
  <header className="header wrap">
   <a className="brand" href="#top" aria-label="Vigneshwaran home">v<span>.</span></a>
   <nav className={menuOpen?'nav nav-open':'nav'}>{nav.map(([label,href])=><a key={href} href={href} onClick={()=>setMenuOpen(false)}>{label}</a>)}</nav>
   <div className="header-actions"><button className="theme-button" onClick={()=>setTheme(theme==='dark'?'light':'dark')} aria-label="Toggle color theme">{theme==='dark'?<Sun size={16}/>:<Moon size={16}/>}</button><a className="contact-button" href="mailto:vigneshwaranvmece@gmail.com">Let’s talk <ArrowUpRight size={15}/></a><button className="menu-button" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen?<X/>:<Menu/>}</button></div>
  </header>
  <main id="top">
   <section className="hero wrap">
    <div className="hero-kicker"><span className="status-dot"/> PRODUCT DESIGNER <i/> CHENNAI, INDIA</div>
    <motion.h1 initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{duration:.65}}>Making complex<br/><em>things feel simple.</em></motion.h1>
    <div className="hero-foot"><p>I’m Vigneshwaran. I design thoughtful digital products, with a focus on SaaS, ERP and the workflows people rely on every day.</p><a href="#work" className="scroll-link">SCROLL TO EXPLORE <ArrowDown size={14}/></a></div>
    <div className="hero-index"><span>INDEPENDENT THINKING</span><span>USEFUL BY DESIGN</span><span>DETAIL-DRIVEN</span></div>
   </section>
   <section id="work" className="work-section wrap">
    <div className="section-top"><div><span className="eyebrow">01 / SELECTED WORK</span><h2>A few things<br/>I’ve worked on<span className="accent-dot">.</span></h2></div><p>Selected product experiences across enterprise software, healthcare and digital services.</p></div>
    <div className="projects">{projects.map((p,i)=><motion.article className="project" key={p.number} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:.5,delay:(i%2)*.08}}>
      <a className="project-visual" href={p.href||'mailto:vigneshwaranvmece@gmail.com?subject='+encodeURIComponent('Project enquiry: '+p.name)} target={p.href?'_blank':undefined} rel="noreferrer"><img src={p.image} alt={p.name} loading="lazy"/><span className="project-open"><ArrowUpRight size={19}/></span></a>
      <div className="project-info"><div className="project-label"><span>{p.number} — {p.type}</span><span>2025 / 26</span></div><h3>{p.name}</h3><p>{p.summary}</p><div className="tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div></div>
     </motion.article>)}</div>
   </section>
   <section id="about" className="about-section"><div className="wrap about-grid"><div><span className="eyebrow">02 / A LITTLE ABOUT ME</span><h2>Curious by nature.<br/><em>Practical by design.</em></h2></div><div className="about-copy"><p className="about-lead">I like making sense of complicated systems — and turning that understanding into calm, useful experiences.</p><p>My approach brings together user needs, business realities and thoughtful craft. I enjoy asking the right questions, mapping workflows and refining the details that make a product feel effortless.</p><p>Currently exploring AI-assisted product design and better ways to make complex digital tools more human.</p><a className="inline-link" href="https://www.linkedin.com/in/vigneshwaran-v-m-24386b372/" target="_blank" rel="noreferrer">More about me on LinkedIn <ArrowUpRight size={15}/></a></div></div></section>
   <section className="capabilities wrap"><div className="section-top compact"><div><span className="eyebrow">03 / WHAT I BRING</span><h2>Thoughtful from<br/>start to finish<span className="accent-dot">.</span></h2></div><p>From understanding the problem to shaping the smallest interaction.</p></div><div className="skill-grid">{skills.map((s,i)=><div key={s}><span>0{i+1}</span>{s}<ArrowUpRight size={14}/></div>)}</div></section>
   <section id="experience" className="experience-section"><div className="wrap"><div className="section-top compact"><div><span className="eyebrow">04 / EXPERIENCE</span><h2>The path so far<span className="accent-dot">.</span></h2></div><p>Learning through products, people and real-world operations.</p></div><div className="experience-list">{experience.map((e,i)=><article key={e.role}><span className="experience-date">{e.date}</span><div><h3>{e.role}</h3><span className="experience-company">{e.company}</span><p>{e.detail}</p></div><span className="experience-number">0{i+1}</span></article>)}</div></div></section>
  </main>
  <footer className="footer wrap" id="contact"><span className="eyebrow">05 / GET IN TOUCH</span><h2>Have a good problem?<br/><em>Let’s work on it.</em></h2><div className="footer-bottom"><a className="email" href="mailto:vigneshwaranvmece@gmail.com">vigneshwaranvmece@gmail.com <ArrowUpRight size={18}/></a><div className="socials"><a href="https://www.linkedin.com/in/vigneshwaran-v-m-24386b372/" target="_blank" rel="noreferrer"><Linkedin size={15}/> LinkedIn</a><a href="https://www.behance.net/vmvchannel" target="_blank" rel="noreferrer">Behance <ArrowUpRight size={15}/></a></div><span className="copyright">© {new Date().getFullYear()} Vigneshwaran</span></div></footer>
 </div>
}
export default App;
