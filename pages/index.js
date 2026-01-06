import { useState } from "react";

export default function Home() {
  const [content, setContent] = useState("");
  const [ttl, setTtl] = useState("");
  const [views, setViews] = useState("");
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function createPaste() {
    setError("");
    setUrl("");

    if (!content.trim()) {
      setError("Content cannot be empty");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/pastes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content,
          ttl_seconds: ttl ? Number(ttl) : undefined,
          max_views: views ? Number(views) : undefined,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong");
        return;
      }

      setUrl(data.url);
      setContent("");
      setTtl("");
      setViews("");
    } catch {
      setError("Server error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#f5f7fb",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "600px",
          background: "#ffffff",
          padding: "24px",
          borderRadius: "12px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
        }}
      >
        <h1 style={{ marginBottom: "16px", textAlign: "center" }}>
          Pastebin Lite
        </h1>

        <textarea
          rows={7}
          placeholder="Enter your text here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            marginBottom: "12px",
            resize: "vertical",
            fontSize: "14px",
          }}
        />

        <input
          type="number"
          placeholder="TTL in seconds (optional)"
          value={ttl}
          onChange={(e) => setTtl(e.target.value)}
          style={inputStyle}
        />

        <input
          type="number"
          placeholder="Max views (optional)"
          value={views}
          onChange={(e) => setViews(e.target.value)}
          style={inputStyle}
        />

        <button
          onClick={createPaste}
          disabled={loading}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            border: "none",
            background: loading ? "#9ca3af" : "#2563eb",
            color: "#fff",
            fontSize: "15px",
            cursor: loading ? "not-allowed" : "pointer",
            marginTop: "10px",
          }}
        >
          {loading ? "Creating..." : "Create Paste"}
        </button>

        {error && (
          <p
            style={{
              color: "#dc2626",
              marginTop: "12px",
              textAlign: "center",
            }}
          >
            {error}
          </p>
        )}

        {url && (
          <div
            style={{
              marginTop: "16px",
              padding: "12px",
              background: "#f0fdf4",
              border: "1px solid #22c55e",
              borderRadius: "8px",
              textAlign: "center",
            }}
          >
            <p style={{ marginBottom: "6px", fontWeight: 600 }}>
              Paste Created 🎉
            </p>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#16a34a", wordBreak: "break-all" }}
            >
              {url}
            </a>
          </div>
        )}
      </div>
    </main>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  marginBottom: "10px",
  fontSize: "14px",
};
