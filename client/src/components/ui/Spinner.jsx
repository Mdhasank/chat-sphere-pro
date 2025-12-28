export const Spinner = ({ size = 24 }) => (
  <div className="flex items-center justify-center">
    <div
      className="animate-spin rounded-full border-2 border-slate-300 border-t-slate-700 dark:border-slate-600 dark:border-t-white"
      style={{ width: size, height: size }}
    />
  </div>
);
