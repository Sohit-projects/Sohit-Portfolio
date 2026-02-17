import { motion } from "framer-motion";
export default function About() {
    return (
        <section id="about" className="bg-gray-100 dark:bg-gray-900 max-w-full py-20 px-6">
            <h2 className="text-center text-5xl font-bold">About Me</h2>
            <div className="flex flex-row items-center gap-20">
                <motion.div className="p-20 m-8"
                    initial={{ opacity: 0, x: -100 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 2 }}
                    viewport={{ once:false }}
                    
                >
                    <img src="/hello.png" height="700px" width="950px" alt="About Me" />
                </motion.div>
            <motion.div className="flex flex-col items-start mt-10" 
                initial={{ opacity: 0, x: 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 2 }}
                viewport={{ once:false }}
            >
            <p className="text-gray-600 dark:text-gray-300 font-semibold pr-60">
              A passionate Full-Stack Developer pursuing B.Tech in Information Technology at Delhi Technological University. I specialize in building efficient, scalable web applications using modern technologies like React, Node.js, and MongoDB. With experience in algorithm implementation and a strong foundation in DSA, I love solving complex problems and creating impactful solutions.
            </p>
            
            <button className="mt-10 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 dark:hover:bg-gray-900 transition duration-300">
              <a href="/Sohit_resume.pdf" 
                 download ="Sohit_resume.pdf"
                 
                 >
                Download Resume
              </a>
            </button>
            </motion.div>
            </div>
        </section>
    );
}