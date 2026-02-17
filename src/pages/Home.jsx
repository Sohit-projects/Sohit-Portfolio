import Hero from '../components/Sections/Hero.jsx';
import About from '../components/Sections/About.jsx';
import Skills from '../components/Sections/Skills.jsx';
import Projects from '../components/sections/Projects.jsx';
import Contact from '../components/sections/Contact.jsx';
import WorkExp from '../components/Sections/WorkExp.jsx';


export default function Home() {
    return (
        <>
            <Hero />
            <About />
            <WorkExp />
            <Skills />
            <Projects />
            <Contact />
        </>
    );
}