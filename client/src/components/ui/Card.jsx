export const Card = ({ children, className = "" }) => (
  <div className={`rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 shadow-sm p-4 ${className}`}>
    {children}
  </div>
);
