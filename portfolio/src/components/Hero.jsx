import {motion} from 'framer-motion';import {Github,Linkedin,Mail,Download,ArrowRight} from 'lucide-react';import {profile} from '../data/profile.js';
const Viz=()=>(<motion.svg viewBox="0 0 400 340" className="w-full max-w-md mx-auto" role="img" aria-label="Abstract analytics dashboard illustration" animate={{y:[0,-8,0]}} transition={{duration:6,repeat:Infinity,ease:'easeInOut'}}>
<defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stopColor="#3B82F6"/><stop offset="1" stopColor="#22D3EE"/></linearGradient></defs>
<rect x="10" y="10" width="380" height="320" rx="20" fill="#101827" stroke="#ffffff22"/>
<circle cx="32" cy="32" r="4" fill="#3B82F6"/><circle cx="46" cy="32" r="4" fill="#22D3EE"/><circle cx="60" cy="32" r="4" fill="#ffffff44"/>
<rect x="28" y="56" width="110" height="60" rx="12" fill="#ffffff0a" stroke="#ffffff18"/><text x="83" y="92" textAnchor="middle" fill="#22D3EE" fontSize="18" fontWeight="700">Python</text>
<rect x="150" y="56" width="110" height="60" rx="12" fill="#ffffff0a" stroke="#ffffff18"/><text x="205" y="92" textAnchor="middle" fill="#3B82F6" fontSize="18" fontWeight="700">SQL</text>
<ellipse cx="320" cy="68" rx="26" ry="8" fill="none" stroke="url(#g)" strokeWidth="2"/><path d="M294 68v36c0 5 12 9 26 9s26-4 26-9V68M294 86c0 5 12 9 26 9s26-4 26-9" fill="none" stroke="url(#g)" strokeWidth="2"/>
<rect x="28" y="132" width="170" height="180" rx="12" fill="#ffffff0a" stroke="#ffffff18"/>
{[50,90,70,120,100,140].map((h,i)=><motion.rect key={i} x={44+i*26} width="16" rx="4" fill="url(#g)" initial={{height:0,y:296}} animate={{height:h,y:296-h}} transition={{delay:.4+i*.1,duration:.7}}/>)}
<rect x="210" y="132" width="170" height="100" rx="12" fill="#ffffff0a" stroke="#ffffff18"/>
<polyline points="224,215 254,185 284,200 314,160 344,170 368,148" fill="none" stroke="url(#g)" strokeWidth="3" strokeLinecap="round"/>
<rect x="210" y="244" width="170" height="68" rx="12" fill="#ffffff0a" stroke="#ffffff18"/>
<g stroke="#3B82F655">{[[240,262,300,278],[240,296,300,278],[300,278,355,262],[300,278,355,296]].map((l,i)=><line key={i} x1={l[0]} y1={l[1]} x2={l[2]} y2={l[3]}/>)}</g>
{[[240,262],[240,296],[300,278],[355,262],[355,296]].map((c,i)=><circle key={i} cx={c[0]} cy={c[1]} r="6" fill={i%2?'#22D3EE':'#3B82F6'}/>)}</motion.svg>);
export default function Hero(){const s=[[Github,profile.github,'GitHub'],[Linkedin,profile.linkedin,'LinkedIn'],[Mail,`mailto:${profile.email}`,'Email']];
return(<section id="home" className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
<div className="pointer-events-none absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-accent/20 blur-[120px]"/><div className="pointer-events-none absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-cyan/10 blur-[120px]"/>
<div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2">
<motion.div initial={{opacity:0,x:-30}} animate={{opacity:1,x:0}} transition={{duration:.7}}>
<p className="text-sm font-semibold tracking-[.25em] text-cyan">HELLO, I'M SAIRAM R</p>
<h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">Aspiring <span className="grad">Data Scientist</span></h1>
<p className="mt-4 text-xl text-white/90 font-medium">Turning Data Into Insights, Insights Into Impact.</p>
<p className="mt-4 max-w-xl text-muted leading-relaxed">I am a Computer Science Engineering graduate currently pursuing Data Science training. Passionate about Python, data analytics, statistics, and machine learning. I enjoy exploring data, discovering patterns, and developing analytical solutions to real-world problems.</p>
<div className="mt-8 flex flex-wrap gap-3"><a href="#projects" className="btn-p">Explore My Projects<ArrowRight size={16}/></a><a href={profile.resume} download className="btn-s"><Download size={16}/>Download Resume</a><a href="#contact" className="btn-s">Contact Me</a></div>
<div className="mt-8 flex gap-3">{s.map(([I,h,l])=><a key={l} href={h} aria-label={l} {...(h.startsWith('http')?{target:'_blank',rel:'noopener noreferrer'}:{})} className="grid h-11 w-11 place-items-center rounded-full glass transition hover:border-cyan/50 hover:text-cyan hover:-translate-y-0.5"><I size={18}/></a>)}</div></motion.div>
<motion.div initial={{opacity:0,scale:.92}} animate={{opacity:1,scale:1}} transition={{duration:.7,delay:.2}}><Viz/></motion.div></div></section>)}
