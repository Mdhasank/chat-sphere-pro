import { NavLink } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

const navItemClass =
  "flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800";

export const Sidebar = () => {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";

  return (
    <aside className="h-full border-r border-slate-200 dark:border-slate-800 p-3 flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <span className="text-xl">💬</span>
        <span className="font-bold tracking-tight">ChatSphere Pro</span>
      </div>
      <nav className="flex-1 space-y-1">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `${navItemClass} ${isActive ? "bg-slate-200 dark:bg-slate-800" : ""}`
          }
        >
          📊 Dashboard
        </NavLink>
        <NavLink
          to="/chat"
          className={({ isActive }) =>
            `${navItemClass} ${isActive ? "bg-slate-200 dark:bg-slate-800" : ""}`
          }
        >
          💬 Chat
        </NavLink>
        {isAdmin && (
          <NavLink
            to="/activity"
            className={({ isActive }) =>
              `${navItemClass} ${isActive ? "bg-slate-200 dark:bg-slate-800" : ""}`
            }
          >
            📜 Activity
          </NavLink>
        )}
      </nav>
      <div className="text-xs text-slate-500 dark:text-slate-400">
        Logged in as <span className="font-medium">{user?.name}</span> ({user?.role})
      </div>
    </aside>
  );
};
