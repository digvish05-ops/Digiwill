import { Link } from "react-router-dom";
import { ArrowLeft, Activity } from "lucide-react";

export default function ActivityPage() {
  return (
    <div className="simple-page">
      <Link to="/dashboard"><ArrowLeft size={16} /> Dashboard</Link>
      <Activity size={35} />
      <h1>Activity Log</h1>
      <p>Security events and audit history will be implemented in a later phase.</p>
    </div>
  );
}