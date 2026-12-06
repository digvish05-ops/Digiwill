import { useEffect, useState } from "react";
import api from "../services/api";

export default function CheckIn() {
  const [checkIn, setCheckIn] = useState(null);
  const [status, setStatus] = useState("active");
  const [intervalDays, setIntervalDays] = useState("30");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadCheckIn = async () => {
    try {
      setError("");
      const response = await api.get("/check-in");

      setCheckIn(response.data.checkIn);
      setStatus(response.data.status);
      setIntervalDays(String(response.data.checkIn.intervalDays));
    } catch (err) {
      setError(err.response?.data?.message || "Could not load check-in details.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCheckIn();
  }, []);

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleString("en-IN", {
      dateStyle: "long",
      timeStyle: "short",
    });
  };

  const handleConfirm = async () => {
    try {
      setSaving(true);
      setError("");
      setMessage("");

      const response = await api.post("/check-in/confirm");

      setCheckIn(response.data.checkIn);
      setStatus(response.data.status);
      setMessage("Your check-in has been confirmed successfully.");
    } catch (err) {
      setError(err.response?.data?.message || "Could not confirm check-in.");
    } finally {
      setSaving(false);
    }
  };

  const handleIntervalUpdate = async (event) => {
    event.preventDefault();

    try {
      setSaving(true);
      setError("");
      setMessage("");

      const response = await api.patch("/check-in/interval", {
        intervalDays: Number(intervalDays),
      });

      setCheckIn(response.data.checkIn);
      setStatus(response.data.status);
      setMessage("Check-in frequency updated successfully.");
    } catch (err) {
      setError(err.response?.data?.message || "Could not update frequency.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <main style={styles.page}>Loading check-in details...</main>;
  }

  return (
    <main style={styles.page}>
      <h1>Life Check-In</h1>

      <p style={styles.subtitle}>
        Periodically confirm that you are active and your digital legacy
        preferences are up to date.
      </p>

      <section style={styles.panel}>
        <div style={styles.statusHeader}>
          <h2>Check-In Status</h2>
          <span style={status === "overdue" ? styles.overdue : styles.active}>
            {status === "overdue" ? "OVERDUE" : "ACTIVE"}
          </span>
        </div>

        <div style={styles.infoGrid}>
          <div style={styles.infoCard}>
            <p style={styles.label}>Last Check-In</p>
            <strong>{formatDate(checkIn?.lastCheckIn)}</strong>
          </div>

          <div style={styles.infoCard}>
            <p style={styles.label}>Next Check-In Due</p>
            <strong>{formatDate(checkIn?.nextDue)}</strong>
          </div>

          <div style={styles.infoCard}>
            <p style={styles.label}>Current Frequency</p>
            <strong>{checkIn?.intervalDays} days</strong>
          </div>
        </div>

        <button
          type="button"
          style={styles.confirmButton}
          onClick={handleConfirm}
          disabled={saving}
        >
          {saving ? "Processing..." : "I'm Alive — Confirm Check-In"}
        </button>
      </section>

      <section style={styles.panel}>
        <h2>Check-In Preferences</h2>

        <form onSubmit={handleIntervalUpdate} style={styles.form}>
          <label>
            How often should DigiWill ask you to check in?
            <select
              style={styles.input}
              value={intervalDays}
              onChange={(event) => setIntervalDays(event.target.value)}
            >
              <option value="7">Every 7 days</option>
              <option value="15">Every 15 days</option>
              <option value="30">Every 30 days</option>
              <option value="60">Every 60 days</option>
            </select>
          </label>

          <button type="submit" style={styles.button} disabled={saving}>
            Update Frequency
          </button>
        </form>
      </section>

      {error && <p style={styles.error}>{error}</p>}
      {message && <p style={styles.success}>{message}</p>}

      <section style={styles.notice}>
        <h3>Important Safety Notice</h3>
        <p>
          A missed check-in does not mean that you have passed away. It is
          only an indication that a check-in is overdue. No vault information
          is released automatically by this feature.
        </p>
      </section>
    </main>
  );
}

const styles = {
  page: {
    maxWidth: "950px",
    margin: "0 auto",
    padding: "30px 20px",
    color: "#f1f5f9",
  },
  subtitle: {
    color: "#94a3b8",
    marginBottom: "25px",
    lineHeight: 1.6,
  },
  panel: {
    background: "#111827",
    border: "1px solid #263449",
    borderRadius: "14px",
    padding: "24px",
    marginBottom: "25px",
  },
  statusHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "12px",
    flexWrap: "wrap",
  },
  active: {
    color: "#86efac",
    background: "#14532d",
    padding: "7px 12px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "bold",
  },
  overdue: {
    color: "#fecaca",
    background: "#7f1d1d",
    padding: "7px 12px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "bold",
  },
  infoGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
    gap: "14px",
    margin: "22px 0",
  },
  infoCard: {
    background: "#0f172a",
    padding: "16px",
    border: "1px solid #334155",
    borderRadius: "10px",
    overflowWrap: "anywhere",
  },
  label: {
    color: "#94a3b8",
    fontSize: "13px",
  },
  confirmButton: {
    width: "100%",
    padding: "14px",
    background: "#15803d",
    color: "white",
    border: "none",
    borderRadius: "9px",
    fontWeight: "bold",
    cursor: "pointer",
  },
  form: {
    display: "grid",
    gap: "16px",
  },
  input: {
    display: "block",
    width: "100%",
    padding: "12px",
    marginTop: "8px",
    borderRadius: "8px",
    border: "1px solid #475569",
    background: "#0f172a",
    color: "white",
    boxSizing: "border-box",
  },
  button: {
    padding: "12px 18px",
    border: "none",
    borderRadius: "8px",
    background: "#2563eb",
    color: "white",
    cursor: "pointer",
    fontWeight: "bold",
  },
  notice: {
    background: "#172554",
    border: "1px solid #1e40af",
    borderRadius: "12px",
    padding: "18px",
    color: "#dbeafe",
    lineHeight: 1.6,
  },
  error: {
    color: "#fca5a5",
    marginBottom: "15px",
  },
  success: {
    color: "#86efac",
    marginBottom: "15px",
  },
};
