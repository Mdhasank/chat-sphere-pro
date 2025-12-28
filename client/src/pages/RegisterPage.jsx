import { useState } from "react";
import * as Yup from "yup";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { Button } from "../components/ui/Button";
import { Spinner } from "../components/ui/Spinner";
import { toast, useToast, ToastContainer } from "../components/ui/Toast";

const schema = Yup.object().shape({
  name: Yup.string().min(2).required("Name required"),
  email: Yup.string().email("Invalid email").required("Email required"),
  password: Yup.string().min(6).required("Password required")
});

export const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [values, setValues] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const { toasts, removeToast } = useToast();

  const handleChange = (e) => {
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await schema.validate(values, { abortEarly: false });
      setErrors({});
    } catch (err) {
      const fieldErrors = {};
      err.inner.forEach((e) => (fieldErrors[e.path] = e.message));
      setErrors(fieldErrors);
      return;
    }
    setSubmitting(true);
    try {
      await register(values);
      toast.success("Account created");
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 dark:bg-slate-900">
      <ToastContainer toasts={toasts} removeToast={removeToast} />
      <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-lg p-6">
        <h1 className="text-xl font-semibold mb-1 text-center">Create account</h1>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="text-xs font-medium block mb-1">Name</label>
            <input
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              name="name"
              value={values.name}
              onChange={handleChange}
            />
            {errors.name && (
              <p className="text-xs text-red-500 mt-1">{errors.name}</p>
            )}
          </div>
          <div>
            <label className="text-xs font-medium block mb-1">Email</label>
            <input
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              name="email"
              type="email"
              value={values.email}
              onChange={handleChange}
            />
            {errors.email && (
              <p className="text-xs text-red-500 mt-1">{errors.email}</p>
            )}
          </div>
          <div>
            <label className="text-xs font-medium block mb-1">Password</label>
            <input
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              name="password"
              type="password"
              value={values.password}
              onChange={handleChange}
            />
            {errors.password && (
              <p className="text-xs text-red-500 mt-1">{errors.password}</p>
            )}
          </div>
          <Button type="submit" className="w-full" disabled={submitting}>
            {submitting ? <Spinner size={18} /> : "Register"}
          </Button>
        </form>
        <div className="mt-3 text-xs text-slate-500 text-center">
          Already have an account?{" "}
          <Link to="/login" className="underline">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
};
