import {motion} from 'framer-motion';
export const Reveal=({children,delay=0,className=''})=><motion.div className={className} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'-60px'}} transition={{duration:.5,delay}}>{children}</motion.div>;
export default function Section({id,eyebrow,title,children,alt}){return(<section id={id} className={`py-20 md:py-28 ${alt?'bg-panel/60':''}`}><div className="mx-auto max-w-6xl px-5">
<Reveal className="mb-12"><p className="text-xs font-semibold tracking-[.25em] text-cyan uppercase">{eyebrow}</p><h2 className="mt-2 text-3xl md:text-4xl font-bold">{title}</h2></Reveal>{children}</div></section>)}
