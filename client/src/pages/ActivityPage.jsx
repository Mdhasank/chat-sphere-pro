import { useEffect, useState } from "react";
import { DashboardLayout } from "../components/layout/DashboardLayout";
import { chatApi } from "../services/chatApi";
import { Card } from "../components/ui/Card";
import { Spinner } from "../components/ui/Spinner";

export const ActivityPage = () => {
  const [activities, setActivities] = useState(null);

  useEffect(() => {
    const load = async () => {
      const { data } = await chatApi.getActivities();
      setActivities(data.activities);
    };
    load();
  }, []);

  return (
    <DashboardLayout>
      <Card>
        <h2 className="text-sm font-semibold mb-3">Activity Logs</h2>
        {!activities ? (
          <div className="flex items-center justify-center">
            <Spinner />
          </div>
        ) : (
          <div className="max-h-[60vh] overflow-y-auto text-xs">
            <table className="w-full text-left">
              <thead className="sticky top-0 bg-slate-100 dark:bg-slate-800">
                <tr>
                  <th className="py-2 px-2">User</th>
                  <th className="py-2 px-2">Action</th>
                  <th className="py-2 px-2">Time</th>
                </tr>
              </thead>
              <tbody>
                {activities.map((a) => (
                  <tr key={a._id} className="border-t border-slate-100 dark:border-slate-800">
                    <td className="py-2 px-2">
                      {a.user?.name || "System"} ({a.user?.email || "-"})
                    </td>
                    <td className="py-2 px-2">{a.action}</td>
                    <td className="py-2 px-2">
                      {new Date(a.createdAt).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </DashboardLayout>
  );
};
