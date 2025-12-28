import { createBrowserRouter, Navigate } from "react-router-dom";
import { LoginPage } from "./pages/LoginPage";
import { RegisterPage } from "./pages/RegisterPage";
import { ForgotPasswordPage } from "./pages/ForgotPasswordPage";
import { DashboardPage } from "./pages/DashboardPage";
import { ChatPage } from "./pages/ChatPage";
import { ActivityPage } from "./pages/ActivityPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { useAuth } from "./hooks/useAuth";

const ProtectedWrapper = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

export const AppRouter = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/dashboard" replace />
  },
  {
    path: "/login",
    element: <LoginPage />
  },
  {
    path: "/register",
    element: <RegisterPage />
  },
  {
    path: "/forgot-password",
    element: <ForgotPasswordPage />
  },
  {
    path: "/dashboard",
    element: (
      <ProtectedWrapper>
        <DashboardPage />
      </ProtectedWrapper>
    )
  },
  {
    path: "/chat",
    element: (
      <ProtectedWrapper>
        <ChatPage />
      </ProtectedWrapper>
    )
  },
  {
    path: "/activity",
    element: (
      <ProtectedWrapper>
        <ActivityPage />
      </ProtectedWrapper>
    )
  },
  {
    path: "*",
    element: <NotFoundPage />
  }
]);
