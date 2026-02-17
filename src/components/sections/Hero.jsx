import { motion } from "framer-motion";


export default function Hero() {
    return (
        <section id="hero" className="min-h-screen flex  items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 -z-10">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-100 via-white to-white dark:from-indigo-900/30 dark:via-black dark:to-black" />
                <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-indigo-500/10 dark:bg-indigo-500/20 blur-[120px]" />
            </div>


            <div className="flex flex-col items-start px-6 ml-20">
                <motion.h1
                    initial={{ opacity: 0, y: 100  }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 3 }}
                   
                    
                    
                    className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-6"
                >
                    Hi, I’m <span className="bg-gradient-to-r from-indigo-500 to-purple-500 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">Sohit</span> 👋
                </motion.h1>


                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2 }}
                    className="text-2xl text-gray-700 dark:text-gray-200 font-semibold mb-3"
                >
                    Full Stack MERN Developer
                </motion.p>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2.2 }}
                    className="text-xl line-clamp-4 w-100 text-gray-500 font-semibold mb-10"
                >
                    Started coding in 2018 out of curiosity,
                    now I build polished, scalable products with passion and precision. Solved 500+ DSA problems.
                </motion.p>

                <motion.a
                    href="#projects"
                    initial={{ opacity: 0, y: 0 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2.6, duration: 2 }}
                    className="inline-flex items-center gap-2 px-9 py-4 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold shadow-lg shadow-indigo-500/30 transition hover:scale-105"
                >
                    View Work →
                </motion.a>
            </div>
            <motion.div className="mt-10"
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 2 }}
            >
                <img src="/hero.png" alt="Hero Image" width="400" height="400" className="rounded-full border-4 border-indigo-500 ml-20"/>
            </motion.div>
        </section>
    );
}