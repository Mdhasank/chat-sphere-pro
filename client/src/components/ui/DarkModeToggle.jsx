import { useTheme } from "../../hooks/useTheme";

export const DarkModeToggle = () => {
  const { mode, toggle } = useTheme();
  return (
    <button
      onClick={toggle}
      className="p-2 rounded-full border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
      aria-label="Toggle theme"
    >
      {mode === "light" ? "🌙" : "☀️"}
    </button>
  );
};
