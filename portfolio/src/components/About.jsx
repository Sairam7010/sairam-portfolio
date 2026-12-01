import {GraduationCap,BookOpen,Target} from 'lucide-react';import Section,{Reveal} from './Section.jsx';
const cards=[[GraduationCap,'01','Education','B.E Computer Science and Engineering'],[BookOpen,'02','Current Learning','Data Science and Python'],[Target,'03','Career Goal','Aspiring Data Scientist']];
export default function About(){return(<Section id="about" eyebrow="Who I am" title="About Me" alt><div className="grid gap-10 lg:grid-cols-2"><Reveal className="space-y-4 text-muted leading-relaxed">
<p>I am Sairam R, a Computer Science and Engineering graduate with a strong interest in Data Science and Analytics.</p>
<p>Currently, I am pursuing Data Science training and building my technical knowledge in Python programming, SQL, statistics, data analysis, and machine learning.</p>
<p>I enjoy working with datasets, identifying patterns, understanding trends, and solving problems through data-driven approaches.</p>
<p>My goal is to become a skilled Data Scientist and contribute to meaningful projects that transform raw data into useful insights.</p></Reveal>
<div className="grid gap-4">{cards.map(([I,n,t,v],i)=><Reveal key={n} delay={i*.1}><div className="card flex items-center gap-4"><span className="grid h-12 w-12 place-items-center rounded-xl bg-accent/15 text-cyan"><I/></span><div><p className="text-xs text-muted">{n} · {t}</p><p className="font-semibold">{v}</p></div></div></Reveal>)}</div></div></Section>)}
