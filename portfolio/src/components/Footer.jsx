import {Github,Linkedin,Mail} from 'lucide-react';import {profile} from '../data/profile.js';
export default function Footer(){const s=[[Github,profile.github,'GitHub'],[Linkedin,profile.linkedin,'LinkedIn'],[Mail,`mailto:${profile.email}`,'Email']];
return(<footer className="border-t border-white/10 py-10 text-center"><p className="font-bold tracking-widest">SAIRAM R</p><p className="text-sm text-cyan">Aspiring Data Scientist</p><p className="mt-2 text-sm italic text-muted">"Turning Curiosity Into Insights Through Data."</p>
<div className="mt-4 flex justify-center gap-3">{s.map(([I,h,l])=><a key={l} href={h} aria-label={l} {...(h.startsWith('http')?{target:'_blank',rel:'noopener noreferrer'}:{})} className="text-muted transition hover:text-cyan"><I size={18}/></a>)}</div>
<p className="mt-6 text-xs text-muted">© 2026 Sairam R. All Rights Reserved.</p></footer>)}
