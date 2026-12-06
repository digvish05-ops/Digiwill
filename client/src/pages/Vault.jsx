
import { useEffect, useState } from "react";
import api from "../services/api";

const categories = [
  "bank",
  "insurance",
  "loan",
  "property",
  "digital-account",
  "personal",
  "other",
];

export default function Vault() {
  const [items, setItems] = useState([]);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("personal");
  const [dataText, setDataText] = useState('{\n  "notes": "My important information"\n}');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadItems = async () => {
    try {
      setError("");
      const response = await api.get("/vault");
      setItems(response.data.items || []);
    } catch (err) {
      setError(err.response?.data?.message || "Could not load vault items.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");

    let parsedData;

    try {
      parsedData = JSON.parse(dataText);
    } catch {
      setError("Information must be valid JSON. Check the text and try again.");
      return;
    }

    if (
      !parsedData ||
      typeof parsedData !== "object" ||
      Array.isArray(parsedData) ||
      Object.keys(parsedData).length === 0
    ) {
      setError("Enter a non-empty JSON object.");
      return;
    }

    try {
      setSaving(true);

      await api.post("/vault", {
        title,
        category,
        data: parsedData,
      });

      setTitle("");
      setCategory("personal");
      setDataText('{\n  "notes": "My important information"\n}');
      setMessage("Vault item saved successfully.");

      await loadItems();
    } catch (err) {
      setError(err.response?.data?.message || "Could not save vault item.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this vault item?"
    );

    if (!confirmed) return;

    try {
      await api.delete(`/vault/${id}`);
      setItems((currentItems) =>
        currentItems.filter((item) => item.id !== id)
      );
      setMessage("Vault item deleted.");
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete vault item.");
    }
  };

  return (
    <main style={styles.page}>
      <h1>Secure Digital Vault</h1>
      <p style={styles.subtitle}>
        Store important digital legacy information securely.
      </p>

      <section style={styles.panel}>
        <h2>Add a Vault Item</h2>

        <form onSubmit={handleSubmit} style={styles.form}>
          <label>
            Item Title
            <input
              style={styles.input}
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Example: Life Insurance"
              maxLength={100}
              required
            />
          </label>

          <label>
            Category
            <select
              style={styles.input}
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item.replace("-", " ")}
                </option>
              ))}
            </select>
          </label>

          <label>
            Information (JSON format)
            <textarea
              style={styles.textarea}
              value={dataText}
              onChange={(event) => setDataText(event.target.value)}
              rows={7}
              required
            />
          </label>

          <button style={styles.button} type="submit" disabled={saving}>
            {saving ? "Saving..." : "Encrypt and Save"}
          </button>
        </form>

        {error && <p style={styles.error}>{error}</p>}
        {message && <p style={styles.success}>{message}</p>}
      </section>

      <section style={styles.panel}>
        <h2>Your Saved Items</h2>

        {loading ? (
          <p>Loading vault...</p>
        ) : items.length === 0 ? (
          <p>No vault items yet. Add your first item above.</p>
        ) : (
          <div style={styles.list}>
            {items.map((item) => (
              <article key={item.id} style={styles.item}>
                <div>
                  <h3>{item.title}</h3>
                  <p style={styles.category}>
                    {item.category.replace("-", " ")}
                  </p>
                  <pre style={styles.data}>
                    {JSON.stringify(item.data, null, 2)}
                  </pre>
                </div>

                <button
                  type="button"
                  style={styles.deleteButton}
                  onClick={() => handleDelete(item.id)}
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
  textarea: {
    display: "block",
    width: "100%",
    padding: "12px",
    marginTop: "7px",
    borderRadius: "8px",
    border: "1px solid #475569",
    background: "#0f172a",
    color: "white",
    fontFamily: "monospace",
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
    alignItems: "flex-start",
    gap: "15px",
    padding: "16px",
    border: "1px solid #334155",
    borderRadius: "10px",
  },
  category: {
    color: "#93c5fd",
    textTransform: "capitalize",
  },
  data: {
    whiteSpace: "pre-wrap",
    overflowWrap: "anywhere",
    color: "#cbd5e1",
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
