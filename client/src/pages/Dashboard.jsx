import { Link, useNavigate } from "react-router-dom";
import {
  ShieldCheck,
  LockKeyhole,
  Users,
  Clock3,
  Activity,
  LogOut,
} from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

const items = [
  {
    title: "Digital Vault",
    description: "Manage your protected assets",
    icon: LockKeyhole,
    path: "/vault",
  },
  {
    title: "Nominees",
    description: "Manage trusted contacts",
    icon: Users,
    path: "/nominees",
  },
  {
    title: "Check-in",
    description: "Review your check-in schedule",
    icon: Clock3,
    path: "/check-in",
  },
  {
    title: "Activity",
    description: "Review account activity",
    icon: Activity,
    path: "/activity",
  },
];

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    try {
      await logout();
      toast.success("You have been logged out.");
      navigate("/login");
    } catch {
      toast.error("Unable to log out. Please try again.");
    }
  }

  return (
    <div className="dashboard-page">
      <header className="dashboard-topbar">
        <Link to="/" className="brand">
          <span className="brand-icon"><ShieldCheck /></span>
          DigiWill<span className="brand-dot">.</span>
        </Link>

        <button className="logout-button" onClick={handleLogout}>
          <LogOut size={16} /> Logout
        </button>
      </header>

      <main className="dashboard-main">
        <span className="eyebrow">YOUR PRIVATE WORKSPACE</span>

        <h1>Welcome, {user?.name || "User"}</h1>

        <p className="dashboard-description">
          Manage your digital legacy from one secure workspace.
        </p>

        <div className="dashboard-status">
          <ShieldCheck size={22} />
          <div>
            <strong>Your account is authenticated</strong>
            <p>Signed in as {user?.email}</p>
          </div>
        </div>

        <div className="dashboard-grid">
          {items.map(({ title, description, icon: Icon, path }) => (
            <Link to={path} className="dashboard-tile" key={title}>
              <Icon size={25} />
              <h3>{title}</h3>
              <p>{description}</p>
              <span>Open section →</span>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}