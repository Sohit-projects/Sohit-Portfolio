import { motion } from "framer-motion";
export default function ProjectCard({ project }) {
  return (
    <div
      
      className="
        group rounded-2xl border border-gray-200 dark:border-white/10
        bg-white dark:bg-gray-800 backdrop-blur
        p-6 flex flex-col justify-between
        hover:border-gray-300 dark:hover:border-gray-400/40
        transition-all duration-300
        shadow-md dark:shadow-none
      "
    >
      <motion.div
        initial={{ opacity: 0, y:0 }}
      whileInView={{ opacity: 1,y:0 }}
      viewport={{ once: false }}
      transition={{ duration: 2 }}>
        <div className="mb-7 scale-97 hover:scale-103 transition-transform duration-300">
          {
            <img
              src={project.image}
              alt={project.title}
              className="rounded-lg w-140 h-70 object-fill "
            />
          }
        </div>
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">
          {project.title}
        </h2>
        <h2 className="text-xl font-semibold text-blue-500 dark:text-blue-400 mb-2">
          {project.subTitle}
        </h2>

        <p className="text-gray-700 dark:text-gray-200 text-sm mb-5 font-semibold leading-relaxed">
          {project.description}
        </p>
      <p className="text-gray-900 dark:text-white text-l font-bold mb-4">Key Features:</p>
      <div className="text-gray-600 dark:text-gray-300 text-sm mb-4 leading-relaxed">
        <ul className="list-disc list-inside ">
          {project.features && project.features.map((feature, index) => (
            <li key={index}>{feature}</li>
          ))}
        </ul>
      </div>
      <div className="flex flex-wrap gap-2 mb-6">
        {project.tech.map((tech) => (
          <span
            key={tech}
            className="
              text-xs px-3 py-1 rounded-2xl
              bg-indigo-500/10 text-gray-700 dark:text-gray-200
              border border-gray-300/30 dark:border-gray-500/20
            "
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="flex gap-10 mt-4">
        <button
          onClick={() => window.open(project.github, "_blank")}
          className="text-white rounded-full bg-[#0f1419] hover:bg-[#0f1419]/90 focus:ring-4 focus:outline-none focus:ring-[#0f1419]/50 box-border border border-transparent font-medium leading-5 text-sm px-4 py-2.5 text-center inline-flex items-center dark:hover:bg-[#24292F] dark:focus:ring-[#24292F]/55"
        width="24" height="24">
          GitHub Link
        </button> 
        <button
          onClick={() => window.open(project.live, "_blank")}
          className="text-white rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium text-sm px-4 py-2.5 text-center leading-5"
        width="24" height="24">
          Live Demo
        </button>
      </div>
    </motion.div>
    </div>
  );
}
