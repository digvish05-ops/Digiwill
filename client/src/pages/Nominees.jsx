import { useEffect, useState } from "react";
import api from "../services/api";

export default function Nominees() {
  const [nominees, setNominees] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [relationship, setRelationship] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadNominees = async () => {
    try {
      setError("");
      const response = await api.get("/nominees");
      setNominees(response.data.nominees || []);
    } catch (err) {
      setError(err.response?.data?.message || "Could not load nominees.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNominees();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");

    try {
      setSaving(true);

      await api.post("/nominees", {
        name,
        email,
        relationship,
      });

      setName("");
      setEmail("");
      setRelationship("");
      setMessage("Nominee added successfully.");

      await loadNominees();
    } catch (err) {
      setError(err.response?.data?.message || "Could not add nominee.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this nominee?")) {
      return;
    }

    try {
      await api.delete(`/nominees/${id}`);
      setNominees((current) =>
        current.filter((nominee) => nominee._id !== id)
      );
      setMessage("Nominee deleted successfully.");
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete nominee.");
    }
  };

  return (
    <main style={styles.page}>
      <h1>Trusted Nominees</h1>
      <p style={styles.subtitle}>
        Manage the trusted people associated with your digital legacy.
      </p>

      <section style={styles.panel}>
        <h2>Add a Nominee</h2>

        <form onSubmit={handleSubmit} style={styles.form}>
          <label>
            Full Name
            <input
              style={styles.input}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter nominee name"
              maxLength={100}
              required
            />
          </label>

          <label>
            Email Address
            <input
              style={styles.input}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter nominee email"
              maxLength={254}
              required
            />
          </label>

          <label>
            Relationship
            <select
              style={styles.input}
              value={relationship}
              onChange={(e) => setRelationship(e.target.value)}
              required
            >
              <option value="">Select relationship</option>
              <option value="Parent">Parent</option>
              <option value="Spouse">Spouse</option>
              <option value="Sibling">Sibling</option>
              <option value="Child">Child</option>
              <option value="Friend">Friend</option>
              <option value="Relative">Relative</option>
              <option value="Other">Other</option>
            </select>
          </label>

          <button style={styles.button} disabled={saving}>
            {saving ? "Adding..." : "Add Nominee"}
          </button>
        </form>

        {error && <p style={styles.error}>{error}</p>}
        {message && <p style={styles.success}>{message}</p>}
      </section>

      <section style={styles.panel}>
        <h2>Your Nominees ({nominees.length})</h2>

        {loading ? (
          <p>Loading nominees...</p>
        ) : nominees.length === 0 ? (
          <p>No nominees added yet.</p>
        ) : (
          <div style={styles.list}>
            {nominees.map((nominee) => (
              <article key={nominee._id} style={styles.item}>
                <div>
                  <h3>{nominee.name}</h3>
                  <p style={styles.detail}>{nominee.email}</p>
                  <p style={styles.relationship}>
                    {nominee.relationship}
                  </p>
                </div>

                <button
                  type="button"
                  style={styles.deleteButton}
                  onClick={() => handleDelete(nominee._id)}
                >
                  Delete
                </button>
              </article>
            ))}
          </div>
        )}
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
  },
  panel: {
    background: "#111827",
    border: "1px solid #263449",
    borderRadius: "14px",
    padding: "24px",
    marginBottom: "25px",
  },
  form: {
    display: "grid",
    gap: "16px",
  },
  input: {
    display: "block",
    width: "100%",
    padding: "12px",
    marginTop: "7px",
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
  list: {
    display: "grid",
    gap: "15px",
  },
  item: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "15px",
    padding: "16px",
    border: "1px solid #334155",
    borderRadius: "10px",
  },
  detail: {
    color: "#cbd5e1",
    overflowWrap: "anywhere",
  },
  relationship: {
    color: "#93c5fd",
  },
  deleteButton: {
    padding: "9px 14px",
    border: "none",
    borderRadius: "7px",
    background: "#991b1b",
    color: "white",
    cursor: "pointer",
  },
  error: {
    color: "#fca5a5",
    marginTop: "15px",
  },
  success: {
    color: "#86efac",
    marginTop: "15px",
  },
};
