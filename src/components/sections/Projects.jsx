import { motion } from "framer-motion";
import { projects } from "../../data/Projects.js";
import ProjectCard from "../sections/ProjectCards.jsx";
export default function Projects() {
    return (
        <section id="projects" className="max-w-7xl mx-auto px-6 py-28">
            <h2 className="text-4xl font-bold text-center mb-3">Featured Projects</h2>
            <h2 className="text-xl text-gray-500 dark:text-gray-400 font-semibold text-center mb-20">A showcase of my work in algorithms, full-stack development, and system design</h2>
            <div className="grid md:grid-cols-2 gap-10">
                {projects.map(p => (
                    <motion.div
                        key={p.title}
                        transition={{ duration: 2  }}
                        initial={{ opacity: 0, y: 80 }}
                        whileInView={{ opacity: 0.9, y: 0 }}
                        viewport={{ once: false }}
                    >
                        <ProjectCard project={p} />
                    </motion.div>
                ))}
            </div>
        </section>
    );
}