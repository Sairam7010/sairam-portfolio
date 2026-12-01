import {Github,ExternalLink,Check} from 'lucide-react';import Section,{Reveal} from './Section.jsx';import {projects} from '../data/projects.js';import {profile} from '../data/profile.js';
export default function Projects(){return(<Section id="projects" eyebrow="Selected work" title="Featured Projects" alt><div className="grid gap-6 lg:grid-cols-2">
{projects.map((p,i)=><Reveal key={p.title} delay={(i%2)*.1} className={p.primary?'lg:col-span-2':''}><article className={`card h-full flex flex-col ${p.primary?'border-cyan/30 bg-gradient-to-br from-accent/10 to-transparent':''}`}>
<div className="flex flex-wrap items-center gap-2 text-xs text-cyan">{p.primary&&<span className="rounded-full bg-cyan px-2.5 py-0.5 font-semibold text-navy">Primary project</span>}<span>{p.category}</span></div>
<h3 className="mt-3 text-xl font-bold">{p.title}</h3><p className="mt-2 text-sm text-muted leading-relaxed">{p.desc}</p>
<ul className={`mt-4 grid gap-1.5 text-sm text-white/85 ${p.primary?'sm:grid-cols-2':''}`}>{p.features.map(f=><li key={f} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-cyan"/>{f}</li>)}</ul>
<div className="mt-5 flex flex-wrap gap-2">{p.tech.map(t=><span key={t} className="rounded-md bg-white/5 px-2.5 py-1 text-xs text-muted">{t}</span>)}</div>
<div className="mt-auto flex gap-3 pt-6"><a className="btn-s" href={p.repo||profile.github} target="_blank" rel="noopener noreferrer"><Github size={16}/>GitHub</a>
{p.live&&<a className="btn-p" href={p.live} target="_blank" rel="noopener noreferrer"><ExternalLink size={16}/>Live Demo</a>}</div></article></Reveal>)}</div></Section>)}
