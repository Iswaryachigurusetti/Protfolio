import React from 'react';
import { createRoot } from 'react-dom/client';
import { Github, Linkedin, Mail, ArrowUpRight, Download, Code2, BrainCircuit, Database, Globe, Menu, X, Sparkles, ExternalLink, Award, Plus, Minus, GraduationCap } from 'lucide-react';
import './style.css';

const projects = [
  { id: 'misinfo', type: 'MACHINE LEARNING · NLP', category: 'AI & NLP', title: 'Misinformation Detection',
    description: 'An explainable machine-learning framework designed to classify news text and surface supporting evidence to help users assess potentially misleading claims.',
    details: 'Combines TF-IDF features and sentence embeddings with an SGD classifier, and shows evidence alongside each prediction so the result can be checked rather than just trusted.',
    tags: ['Python', 'TF-IDF', 'Sentence Transformers', 'SGD'], note: 'Academic project' },
  { id: 'spam', type: 'MACHINE LEARNING · NLP', category: 'AI & NLP', title: 'Email Spam Prediction',
    description: 'A text-classification model that predicts whether an email is spam or legitimate based on its content.',
    details: 'Covers text cleaning, TF-IDF feature extraction, model training and evaluation with accuracy, precision and recall.',
    tags: ['Python', 'Scikit-learn', 'TF-IDF', 'Pandas'], note: 'Academic project' },
  { id: 'house', type: 'MACHINE LEARNING · REGRESSION', category: 'Machine Learning', title: 'House Price Prediction',
    description: 'A regression model that estimates house prices from property features such as size, location and amenities.',
    details: 'Covers data cleaning, feature engineering, training regression models and comparing them with error metrics.',
    tags: ['Python', 'Scikit-learn', 'Pandas', 'NumPy'], note: 'Academic project' },
  { id: 'smartharvest', type: 'MACHINE LEARNING · AGRITECH', category: 'Machine Learning', title: 'SmartHarvest',
    description: 'A crop recommendation application that uses soil and environmental inputs to suggest suitable crops, with a focus on making the workflow understandable for farmers.',
    details: 'A Random Forest model served through a Flask backend, with a simple form-based interface for entering soil and weather values.',
    tags: ['Python', 'Flask', 'Random Forest', 'JavaScript'], note: 'Academic project' },
  { id: 'flood', type: 'MACHINE LEARNING', category: 'Machine Learning', title: 'Flood Prediction',
    description: 'A team project exploring flood prediction with XGBoost. My contribution focused on missing-value preprocessing and normalization.',
    details: 'I handled missing-value treatment and normalization so the team could train XGBoost on clean, consistent data.',
    tags: ['Python', 'XGBoost', 'Pandas', 'Data Preprocessing'], note: 'Team project' },
  { id: 'citizen', type: 'GENERATIVE AI · WEB APP', category: 'AI & NLP', title: 'Citizen AI',
    description: 'An AI-powered citizen engagement application where people can ask questions and share feedback through a conversational assistant.',
    details: 'A web application built around an AI assistant that answers citizen queries and collects feedback in one place.',
    tags: ['Python', 'Flask', 'Generative AI'], note: 'Academic project' },
  { id: 'brickwise', type: 'WEB DEVELOPMENT', category: 'Web Apps', title: 'Brickwise',
    description: 'Brickwise is a project I built for my CSP coursework, applying what I learned to a practical, real-world problem.',
    details: 'Built as part of the CSP course, covering planning, development and presentation of a complete working project.',
    tags: ['JavaScript', 'HTML', 'CSS'], note: 'CSP project' },
  { id: 'safecampus', type: 'WEB DEVELOPMENT', category: 'Web Apps', title: 'SafeCampus',
    description: 'A campus-focused complaint and reporting application intended to make it easier to submit and track concerns.',
    details: 'A React front end with Firebase for storing and tracking reports.',
    tags: ['React', 'Firebase'], note: 'Academic project' }
];

const categories = ['All', 'Machine Learning', 'AI & NLP', 'Web Apps'];

// Edit this list with your real certificates. Entries with placeholder: true show as "add yours" cards.
const certifications = [
  { title: 'Artificial Intelligence and Machine Learning', issuer: 'SmartBridge Educational Services Pvt.Ltd.', year: '2026', link: 'https://drive.google.com/file/d/1naMbQa1JMw3vBmehAzVpj4gIt5TTEVdz/view?usp=sharing', placeholder: true },
  { title: 'Data Science and Analytics', issuer: 'The Developers Arena', year: '2026', link: 'https://drive.google.com/file/d/1ZAMZEy-JCCNt4GPveq8_tNe5ifx31upi/view?usp=sharing', placeholder: true },
  { title: 'Generative AI with IBM Cloud', issuer: 'SmartBridge Educational Services Pvt.Ltd.', year: '2025', link: 'https://drive.google.com/file/d/1r4ZQAcn1By1z7TvG99YchsTsySiQso6X/view?usp=sharing', placeholder: true },
  { title : 'Python Essentials ', issuer : 'Cisco Networking Academy', year : '2024', link : 'https://drive.google.com/file/d/1BawmJZu8HgA2k9CLyC8m0cEeUNRQ-WlC/view?usp=sharing', placeholder: true }
];

const skills = [
  { icon: BrainCircuit, title: 'Machine Learning', items: ['Scikit-learn', 'XGBoost', 'Random Forest', 'SGD'] },
  { icon: Code2, title: 'Programming', items: ['Python', 'Java', 'JavaScript'] },
  { icon: Database, title: 'Data & NLP', items: ['Pandas', 'NumPy', 'TF-IDF', 'Data Preprocessing'] },
  { icon: Globe, title: 'Development', items: ['React', 'Flask', 'Firebase', 'HTML', 'CSS'] }
];

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const closeMenu = () => setMenuOpen(false);
  const [filter, setFilter] = React.useState('All');
  const [open, setOpen] = React.useState(null);
  const visible = projects.filter(p => filter === 'All' || p.category === filter || p.tags.some(t => t.toLowerCase() === filter.toLowerCase()));
  const pickSkill = (item) => { setFilter(item); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); };
  return (
    <>
      <header className="nav-wrap">
        <nav className="nav container">
          <a className="brand" href="#home" onClick={closeMenu}>iswarya<span>.</span></a>
          <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
          <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
            {['About', 'Skills', 'Projects', 'Certifications', 'Contact'].map(x => <a key={x} href={`#${x.toLowerCase()}`} onClick={closeMenu}>{x}</a>)}
            <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero container" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot"></span> OPEN TO ENTRY-LEVEL OPPORTUNITIES</div>
            <p className="hello">Hello, I'm</p>
            <h1>Iswarya<span className="accent">.</span></h1>
            <h2>Building useful things with <span>data & code.</span></h2>
            <p className="hero-text">Computer Science graduate-in-progress with a growing focus on machine learning, natural language processing, and practical software development.</p>
            <div className="hero-actions">
              <a className="btn primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
              <a className="btn secondary" href="#contact"><Mail size={16}/> Get in touch</a>
            </div>
            <div className="social-row">
              <a href="https://github.com/iswaryachigurusetti" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18}/></a>
              <a href="https://www.linkedin.com/in/chigurusetti-iswarya/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18}/></a>
              <span className="social-hint">Connect with me</span>
            </div>
          </div>
          <div className="hero-art" aria-label="Decorative abstract technology illustration">
            <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
            <div className="hero-core"><BrainCircuit size={76} strokeWidth={1.1}/><span>ML</span></div>
            <div className="float-card card-python"><Code2 size={17}/> Python</div>
            <div className="float-card card-nlp"><Sparkles size={17}/> NLP</div>
            <div className="float-card card-data"><Database size={17}/> Data</div>
            <div className="art-caption">CURIOUS BY NATURE<br/><b>BUILT THROUGH PRACTICE</b></div>
          </div>
          <a className="scroll-cue" href="#about"><span></span> SCROLL TO EXPLORE</a>
        </section>

        <section className="section container" id="about">
          <div className="section-kicker">01 / ABOUT</div>
          <div className="about-grid">
            <div><h2 className="section-title">A little about <span>me.</span></h2></div>
            <div className="about-copy">
              <p className="lead">I enjoy turning concepts into working applications — especially where machine learning can solve a practical problem.</p>
              <p>I'm pursuing a B.Tech in Computer Science and Engineering at Seshadri Rao Gudlavalleru Engineering College. Through academic projects, I've worked with text classification, crop recommendation, data preprocessing, and web application development.</p>
              <p>I'm currently looking for an opportunity where I can contribute, learn from experienced teams, and grow as an engineer.</p>
              <div className="about-facts">
                <div><strong>2027</strong><span>B.Tech CSE, SRGEC</span></div>
                <div><strong>ML + NLP</strong><span>Core interest</span></div>
                <div><strong>{projects.length}</strong><span>Featured projects</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="container">
            <div className="section-kicker">02 / TOOLKIT</div>
            <h2 className="section-title">Skills I'm <span>building with.</span></h2>
            <p className="section-intro">Tap any skill to see the projects where I've used it.</p>
            <div className="skills-grid">
              {skills.map(({icon: Icon, title, items}) => <article className="skill-card" key={title}><div className="skill-icon"><Icon size={22}/></div><h3>{title}</h3><div className="skill-chips">{items.map(i => <button key={i} onClick={() => pickSkill(i)} title={`Show projects using ${i}`}>{i}</button>)}</div></article>)}
            </div>
          </div>
        </section>

        <section className="section container" id="projects">
          <div className="section-kicker">03 / SELECTED WORK</div>
          <div className="project-heading"><h2 className="section-title">Projects with a <span>purpose.</span></h2><p className="section-intro">Academic and team projects. Open any project for more detail.</p></div>
          <div className="filters" role="group" aria-label="Filter projects">
            {categories.map(c => <button key={c} className={filter === c ? 'chip active' : 'chip'} onClick={() => setFilter(c)}>{c}</button>)}
            {!categories.includes(filter) && <button className="chip active" onClick={() => setFilter('All')}>{filter} <X size={13}/></button>}
          </div>
          <div className="projects-list">
            {visible.length === 0 && <p className="empty">No projects tagged "{filter}" yet. Choose another filter.</p>}
            {visible.map((p, i) => <article className="project-card" key={p.id}>
              <div className="project-number">{String(i + 1).padStart(2, '0')}</div>
              <div className="project-main"><div className="project-type">{p.type}</div><h3>{p.title}</h3><p>{p.description}</p>
                {open === p.id && <p className="project-details">{p.details}</p>}
                <div className="tags">{p.tags.map(t => <span key={t}>{t}</span>)}</div></div>
              <div className="project-note"><span>{p.note}</span>
                <button className="toggle" aria-expanded={open === p.id} aria-label={`${open === p.id ? 'Hide' : 'Show'} details for ${p.title}`} onClick={() => setOpen(open === p.id ? null : p.id)}>{open === p.id ? <Minus size={16}/> : <Plus size={16}/>}</button></div>
            </article>)}
          </div>
        </section>

        <section className="section skills-section" id="certifications">
          <div className="container">
            <div className="section-kicker">04 / CERTIFICATIONS</div>
            <h2 className="section-title">Learning beyond <span>the classroom.</span></h2>
            <p className="section-intro">Courses and certifications I've completed.</p>
            <div className="cert-grid">
              {certifications.map((c, i) => {
                const Tag = c.link ? 'a' : 'div';
                return <Tag key={i} className={`cert-card ${c.placeholder ? 'placeholder' : ''}`} {...(c.link ? { href: c.link, target: '_blank', rel: 'noreferrer' } : {})}>
                  <div className="skill-icon"><Award size={21}/></div><h3>{c.title}</h3><p>{c.issuer}</p><span>{c.year}</span></Tag>;
              })}
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="container contact-inner">
            <div className="section-kicker">05 / CONTACT</div>
            <h2 className="section-title">Have an opportunity<br/>or an idea? <span>Let's connect.</span></h2>
            <p className="section-intro">I'm interested in entry-level roles and opportunities related to machine learning, AI, and software development.</p>
            <a className="btn primary contact-btn"
                href="https://mail.google.com/mail/?view=cm&fs=1&to=iswaryachigurusetti@gmail.com&su=Job%20Opportunity"
                target="_blank"
                rel="noopener noreferrer">
                Email me <ArrowUpRight size={17}/>
            </a>
            <div className="contact-links">
              <a href="https://github.com/iswaryachigurusetti" target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ExternalLink size={13}/></a>
              <a href="https://www.linkedin.com/in/chigurusetti-iswarya/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ExternalLink size={13}/></a>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer container"><a className="brand" href="#home">iswarya<span>.</span></a><p>Designed & built with care · © {new Date().getFullYear()} Iswarya</p><a href="#home" className="back-top">Back to top ↑</a></footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);