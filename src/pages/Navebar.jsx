import ThemeToggle from "../components/Common/ThemeToggle.jsx";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50">
      <div className="backdrop-blur bg-gradient-to-b from-black/40 to-black/10 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">
          
          <h1 className="text-xl font-semibold tracking-wide text-white dark:text-white">
           <a href="#hero">Sohit<span className="text-indigo-400">.dev</span> </a>
          </h1>

          <div className="flex items-center gap-8 text-sm text-gray-300 dark:text-gray-300">
            <a href="#about" className="hover:text-white">About</a>
            <a href="#workexp" className="hover:text-white">Experience</a>
            <a href="#projects" className="hover:text-white">Projects</a>
            <a href="#skills" className="hover:text-white">Skills</a>
            <a href="#contact" className="hover:text-white">Contact</a>

            <ThemeToggle />
          </div>
        </div>
      </div>
    </nav>
  );
}

