
import { useCallback, useEffect, useState } from "react";
import {
  Briefcase,
  Send,
  CalendarDays,
  Trophy,
  XCircle,
  TrendingUp,
  RefreshCw
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import api from "../services/api";

const initialStats = {
  total: 0,
  applied: 0,
  interviews: 0,
  selected: 0,
  rejected: 0,
  successRate: 0
};

function Dashboard() {
  const { user } = useAuth();

  const [stats, setStats] = useState(initialStats);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchStats = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/applications/stats");

      setStats(response.data.stats || initialStats);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load dashboard statistics. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  const statCards = [
    {
      title: "Total Applications",
      value: stats.total,
      icon: Briefcase,
      color: "blue"
    },
    {
      title: "Applied",
      value: stats.applied,
      icon: Send,
      color: "purple"
    },
    {
      title: "Interviews",
      value: stats.interviews,
      icon: CalendarDays,
      color: "orange"
    },
    {
      title: "Selected",
      value: stats.selected,
      icon: Trophy,
      color: "green"
    },
    {
      title: "Rejected",
      value: stats.rejected,
      icon: XCircle,
      color: "red"
    },
    {
      title: "Success Rate",
      value: `${stats.successRate}%`,
      icon: TrendingUp,
      color: "teal"
    }
  ];

  return (
    <div className="dashboard-page">
      <div className="dashboard-heading">
        <div>
          <h1>Dashboard</h1>
          <p>
            Welcome back, {user?.name || "Student"}!
            Here's your application overview.
          </p>
        </div>

        <button
          type="button"
          className="refresh-button"
          onClick={fetchStats}
          disabled={loading}
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="dashboard-error">
          <p>{error}</p>
          <button type="button" onClick={fetchStats}>
            Try Again
          </button>
        </div>
      )}

      <div className="dashboard-stats-grid">
        {statCards.map((card) => {
          const Icon = card.icon;

          return (
            <div className="dashboard-stat-card" key={card.title}>
              <div className={`stat-icon ${card.color}`}>
                <Icon size={22} />
              </div>

              <div>
                <p className="stat-title">{card.title}</p>
                <h2>
                  {loading ? "..." : card.value}
                </h2>
              </div>
            </div>
          );
        })}
      </div>

      <div className="dashboard-info-card">
        <h2>Keep track of your career journey</h2>
        <p>
          Manage your job applications, monitor interview progress,
          and keep your placement journey organized in one place.
        </p>
      </div>
    </div>
  );
}

export default Dashboard;