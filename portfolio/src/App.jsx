import {useEffect,useState} from 'react';import {ArrowUp} from 'lucide-react';
import Navbar from './components/Navbar.jsx';import Hero from './components/Hero.jsx';import About from './components/About.jsx';import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';import Education from './components/Education.jsx';import Contact from './components/Contact.jsx';import Footer from './components/Footer.jsx';
export default function App(){const [top,setTop]=useState(false);useEffect(()=>{const f=()=>setTop(scrollY>600);addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[]);
return(<><Navbar/><main><Hero/><About/><Skills/><Projects/><Education/><Contact/></main><Footer/>
{top&&<a href="#home" aria-label="Back to top" className="fixed bottom-6 right-6 z-40 grid h-11 w-11 place-items-center rounded-full bg-gradient-to-r from-accent to-cyan text-navy shadow-lg transition hover:scale-110"><ArrowUp size={18}/></a>}</>)}
