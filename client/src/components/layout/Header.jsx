import { DarkModeToggle } from "../ui/DarkModeToggle";
import { Button } from "../ui/Button";
import { useAuth } from "../../hooks/useAuth";

export const Header = () => {
  const { logout, user } = useAuth();

  return (
    <header className="flex items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-slate-800">
      <div>
        <h1 className="font-semibold text-lg">Welcome, {user?.name}</h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Real-time Chat & Analytics Dashboard
        </p>
      </div>
      <div className="flex items-center gap-3">
        <DarkModeToggle />
        <Button variant="ghost" onClick={logout}>
          Logout
        </Button>
      </div>
    </header>
  );
};
