import { Link } from "react-router-dom";

export const ForgotPasswordPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 dark:bg-slate-900">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-lg p-6">
        <h1 className="text-xl font-semibold mb-2 text-center">Forgot password</h1>
        <p className="text-xs text-slate-500 mb-4 text-center">
          For this demo app, password reset is not implemented. Ask an admin to reset your account manually.
        </p>
        <div className="text-center">
          <Link to="/login" className="text-sm underline">
            Back to login
          </Link>
        </div>
      </div>
    </div>
  );
};
