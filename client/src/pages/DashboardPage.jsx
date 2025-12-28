import { useEffect, useState } from "react";
import { DashboardLayout } from "../components/layout/DashboardLayout";
import { Card } from "../components/ui/Card";
import { Spinner } from "../components/ui/Spinner";
import { chatApi } from "../services/chatApi";
import { useAuth } from "../hooks/useAuth";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export const DashboardPage = () => {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";

  const [stats, setStats] = useState(null);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(isAdmin); // only loading if admin
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!isAdmin) return; // don't call admin APIs for normal users

    const load = async () => {
      setLoading(true);
      try {
        const [statsRes, actRes] = await Promise.all([
          chatApi.getStats(),
          chatApi.getActivities()
        ]);

        setStats(
          statsRes.data?.stats || {
            total: 0,
            adminCount: 0,
            onlineCount: 0
          }
        );

        setActivities(actRes.data?.activities?.slice(0, 5) || []);
        setError(null);
      } catch (err) {
        console.error(err);
        setError(
          err.response?.data?.message ||
            "Failed to load admin stats. You might not have permission."
        );
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [isAdmin]);

  // Chart data only if we have stats
  const chartData =
    stats && {
      labels: ["Total Users", "Admins", "Online"],
      datasets: [
        {
          label: "Users",
          data: [stats.total, stats.adminCount, stats.onlineCount],
          borderWidth: 1
        }
      ]
    };

  return (
    <DashboardLayout>
      {/* Top welcome section visible to everyone */}
      <div className="grid gap-4 md:grid-cols-3 mb-4">
        <Card>
          <div className="text-xs text-slate-500">Welcome</div>
          <div className="text-lg font-semibold">
            {user?.name || "User"}
          </div>
          <div className="text-xs text-slate-500">
            Role: <span className="font-medium uppercase">{user?.role}</span>
          </div>
        </Card>
        <Card>
          <div className="text-xs text-slate-500">Quick Access</div>
          <div className="text-xs mt-1">
            Use the sidebar to open the <span className="font-medium">Chat</span> or
            view <span className="font-medium">Activity</span> (admins only).
          </div>
        </Card>
        <Card>
          <div className="text-xs text-slate-500">Status</div>
          <div className="text-xs mt-1">
            You are logged in to <span className="font-medium">ChatSphere Pro</span>.
          </div>
        </Card>
      </div>

      {/* Admin-only analytics section */}
      {isAdmin && (
        <>
          {loading ? (
            <div className="flex items-center justify-center h-40">
              <Spinner />
            </div>
          ) : error ? (
            <Card>
              <p className="text-sm text-red-500">{error}</p>
            </Card>
          ) : (
            <div className="grid gap-4 md:grid-cols-3 mb-4">
              <Card>
                <div className="text-xs text-slate-500">Total Users</div>
                <div className="text-2xl font-semibold">{stats?.total ?? 0}</div>
              </Card>
              <Card>
                <div className="text-xs text-slate-500">Admins</div>
                <div className="text-2xl font-semibold">{stats?.adminCount ?? 0}</div>
              </Card>
              <Card>
                <div className="text-xs text-slate-500">Online Now</div>
                <div className="text-2xl font-semibold">{stats?.onlineCount ?? 0}</div>
              </Card>
            </div>
          )}

          {!loading && !error && stats && (
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <h2 className="text-sm font-semibold mb-2">User Overview</h2>
                <Bar data={chartData} />
              </Card>
              <Card>
                <h2 className="text-sm font-semibold mb-2">Recent Activity</h2>
                <ul className="space-y-1 text-xs">
                  {activities.map((a) => (
                    <li key={a._id}>
                      <span className="font-semibold">{a.user?.name || "System"}</span>{" "}
                      – {a.action}
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          )}
        </>
      )}

      {/* Non-admin info notice */}
      {!isAdmin && (
        <div className="mt-4 text-xs text-slate-500">
          You are logged in as a regular user. Ask an admin if you need access to
          system analytics.
        </div>
      )}
    </DashboardLayout>
  );
};
