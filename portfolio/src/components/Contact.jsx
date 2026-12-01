import {useState} from 'react';import {Mail,Phone,MapPin,Github,Linkedin,Send} from 'lucide-react';import Section,{Reveal} from './Section.jsx';import {profile} from '../data/profile.js';
const empty={name:'',email:'',subject:'',message:''};
export default function Contact(){const [f,setF]=useState(empty);const [err,setErr]=useState({});const [done,setDone]=useState(false);
const set=k=>e=>setF({...f,[k]:e.target.value});
const submit=e=>{e.preventDefault();const x={};if(f.name.trim().length<2)x.name='Enter your full name';if(!/^\S+@\S+\.\S+$/.test(f.email))x.email='Enter a valid email';if(f.subject.trim().length<3)x.subject='Enter a subject';if(f.message.trim().length<10)x.message='Message must be at least 10 characters';
setErr(x);if(Object.keys(x).length)return;
// No backend is configured: open the visitor's email app with the message pre-filled.
window.location.href=`mailto:${profile.email}?subject=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(`${f.message}\n\n— ${f.name} (${f.email})`)}`;setDone(true);setF(empty)};
const inp=k=>`mt-1 w-full rounded-lg border bg-white/5 px-4 py-2.5 text-sm outline-none transition focus:border-cyan ${err[k]?'border-red-400':'border-white/10'}`;
const info=[[Mail,'Email',profile.email,`mailto:${profile.email}`],[Phone,'Phone',profile.phone,`tel:${profile.phone.replace(/\s/g,'')}`],[MapPin,'Location',profile.location]];
return(<Section id="contact" eyebrow="Get in touch" title="Let's Connect" alt><div className="grid gap-10 lg:grid-cols-2"><Reveal className="space-y-5">
<p className="text-muted">Have an opportunity, collaboration, or interesting data science project? Feel free to connect with me.</p>
{info.map(([I,l,v,h])=><div key={l} className="flex items-center gap-4"><span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/15 text-cyan"><I size={18}/></span><div><p className="text-xs text-muted">{l}</p>{h?<a href={h} className="hover:text-cyan">{v}</a>:<p>{v}</p>}</div></div>)}
<div className="flex flex-wrap gap-3 pt-2"><a className="btn-s" href={profile.github} target="_blank" rel="noopener noreferrer"><Github size={16}/>Explore GitHub</a><a className="btn-p" href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={16}/>Connect on LinkedIn</a></div></Reveal>
<Reveal delay={.1}><form onSubmit={submit} noValidate className="card space-y-4 hover:translate-y-0">
{[['name','Full Name','text'],['email','Email Address','email'],['subject','Subject','text']].map(([k,l,t])=><div key={k}><label htmlFor={k} className="text-sm text-muted">{l}</label><input id={k} type={t} value={f[k]} onChange={set(k)} className={inp(k)}/>{err[k]&&<p className="mt-1 text-xs text-red-400">{err[k]}</p>}</div>)}
<div><label htmlFor="message" className="text-sm text-muted">Message</label><textarea id="message" rows="4" value={f.message} onChange={set('message')} className={inp('message')}/>{err.message&&<p className="mt-1 text-xs text-red-400">{err.message}</p>}</div>
<button className="btn-p" type="submit"><Send size={16}/>Send Message</button>
<p className="text-xs text-muted" role="status">{done?'Your email app should have opened with the message ready to send. Nothing is sent until you send it from there.':'Note: this form has no email service connected yet. Submitting opens your email app with the message pre-filled; add EmailJS/Formspree to enable direct delivery.'}</p></form></Reveal></div></Section>)}
