import { motion } from "framer-motion";
export default function WorkExp() {
    return (
        <section id="workexp" className=" max-w-7xl mx-auto px-10 py-28 mx-40 my-10">
            <h2 className="text-center text-5xl font-bold mb-16">Work Experience</h2>
            <div className="space-y-30">
                <div className="bg-white dark:bg-gray-800 p-6 border border-gray-200 dark:border-white/10 rounded-4xl shadow-lg px-20 py-10 transition-transform duration-500 hover:border-gray-300 dark:hover:border-gray-400/40 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                    <motion.h3 initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: false }} transition={{ duration: 2.1 }} className="text-4xl pd-2 font-semibold">Full-Stack Developer Intern</motion.h3>
                    <motion.p initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: false }} transition={{ duration: 2.1 }} className="text-xl text-blue-500 dark:text-blue-400 mt-3 font-bold">BIDAAL TECHNOLOGY PRIVATE LIMITED</motion.p>
                    <p className="text-gray-500 dark:text-gray-400 font-semibold mt-2">June 2025 - July 2025 | Remote </p>
                    <p className="text-xl text-gray-800 dark:text-white font-semibold mt-5">Worked on developing and optimizing full-stack web applications with focus on user experience and performance.</p>

                    <p className="text-xl mt-5 font-bold">Key Achievements:</p>
                    <motion.ul className="list-disc list-inside mt-3 font-semibold text-xl text-gray-700 dark:text-gray-200" >
                        <motion.li initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: false }} transition={{ duration: 2.1 }}>Developed and deployed new UI features, enhancing user experience and product usability</motion.li>
                        <motion.li initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: false }} transition={{ duration: 3.1 }}>Optimized application performance by debugging critical issues and improving code maintainability</motion.li>
                        <motion.li initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: false }} transition={{ duration: 4.1 }}>Collaborated with cross-functional teams to deliver feature updates within tight deadlines</motion.li>
                    </motion.ul>
                </div>

            </div>
        </section>
    );
}