import {useEffect,useState} from 'react';import {Menu,X,Download} from 'lucide-react';import {profile} from '../data/profile.js';
const links=['Home','About','Skills','Projects','Education','Contact'];
export default function Navbar(){const [open,setOpen]=useState(false);const [active,setActive]=useState('home');
useEffect(()=>{const o=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&setActive(e.target.id)),{rootMargin:'-45% 0px -50% 0px'});
links.forEach(l=>{const el=document.getElementById(l.toLowerCase());el&&o.observe(el)});return()=>o.disconnect()},[]);
return(<header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-navy/70 backdrop-blur-lg"><nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5" aria-label="Main">
<a href="#home" className="font-extrabold tracking-wider">SAIRAM<span className="text-cyan">.R</span></a>
<ul className="hidden lg:flex gap-1">{links.map(l=><li key={l}><a href={`#${l.toLowerCase()}`} className={`relative rounded-full px-4 py-2 text-sm transition ${active===l.toLowerCase()?'text-white bg-white/10':'text-muted hover:text-white'}`}>{l}</a></li>)}</ul>
<a href={profile.resume} download className="btn-p hidden lg:inline-flex"><Download size={16}/>Download Resume</a>
<button className="lg:hidden p-2" onClick={()=>setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>{open?<X/>:<Menu/>}</button></nav>
{open&&<div className="lg:hidden border-t border-white/10 bg-navy/95 px-5 py-4 flex flex-col gap-1">{links.map(l=><a key={l} onClick={()=>setOpen(false)} href={`#${l.toLowerCase()}`} className={`rounded-lg px-3 py-2 ${active===l.toLowerCase()?'bg-white/10':'text-muted'}`}>{l}</a>)}
<a href={profile.resume} download className="btn-p mt-2 justify-center"><Download size={16}/>Download Resume</a></div>}</header>)}
