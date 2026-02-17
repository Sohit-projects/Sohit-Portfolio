import SkillCard from './SkillCard.jsx';
import { skills } from '../../data/Skill.js';
export default function Skills() {
    return (
        <section id="skills" className=" max-w-full h-screen py-20 px-6 bg-gray-100 dark:bg-gray-900">
            <h2 className="text-center text-5xl font-bold mb-3">Tech Stack</h2>
            <h2 className="font-semibold text-xl text-center text-blue-500 mb-20">Tools and Technologies I have worked with</h2>
            <div className="flex flex-wrap justify-center gap-25">
                {skills.map(s => (
                    
                        <span className="font-semibold text-center text-xl bg-white dark:bg-gray-800 p-7 rounded-2xl scale-100 hover:scale-105 transition-transform duration-300 shadow-md dark:shadow-none">{s.name}
                             {<SkillCard skill={s} /> }
                        </span>
                       
                    
                ))}
            </div>
        </section>
    );
}