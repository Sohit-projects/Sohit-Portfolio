import { useTheme } from "../../context/ThemeContext.jsx";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="
        ml-6 px-3 py-2 rounded-lg
        bg-gray-200 hover:bg-gray-300
        dark:bg-white/10 dark:hover:bg-white/20
        transition-all duration-300
        text-lg
      "
      aria-label="Toggle theme"
    >
      {theme === "dark" ? "🌞" : "🌙"}
    </button>
  );
}
