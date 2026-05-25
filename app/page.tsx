"use client";

import { useState, FormEvent } from "react";

export default function Home() {
  const [jobTitle, setJobTitle] = useState<string>("");
  const [questions, setQuestions] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!jobTitle.trim()) return;

    setLoading(true);
    setError(null);
    setQuestions([]);

    try {
      // Hit our own local Next.js API endpoint
      const response = await fetch("/api/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobTitle }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setQuestions(data.questions);
    } catch (err: any) {
      setError(err.message || "Failed to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      style={{
        maxWidth: "600px",
        margin: "4rem auto",
        padding: "0 1rem",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <h2 style={{ fontSize: "1.8rem", marginBottom: "0.5rem" }}>
        AI Interview Question Generator
      </h2>
      <p style={{ color: "#efe3e3", marginBottom: "2rem" }}>
        Enter a job title below to instantly generate three targeted interview
        questions.
      </p>

      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
      >
        <label htmlFor="job-title" style={{ fontWeight: "600" }}>
          Job Title
        </label>
        <input
          id="job-title"
          type="text"
          value={jobTitle}
          onChange={(e) => setJobTitle(e.target.value)}
          placeholder="e.g., Customer Success Manager"
          required
          disabled={loading}
          style={{
            padding: "0.75rem",
            fontSize: "1rem",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
        />
        <button
          type="submit"
          disabled={loading || !jobTitle.trim()}
          style={{
            padding: "0.75rem",
            fontSize: "1rem",
            background: "#0070f3",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "600",
            opacity: loading ? 0.7 : 1,
          }}
        >
          {loading ? "Analyzing Role..." : "Generate Questions"}
        </button>
      </form>

      {/* Loading State Indicator */}
      {loading && (
        <div
          style={{ marginTop: "2rem", textAlign: "center", color: "#0070f3" }}
        >
          <strong>⏳ Thinking... Crafting role-specific questions.</strong>
        </div>
      )}

      {/* Elegant Error Banner */}
      {error && (
        <div
          style={{
            marginTop: "2rem",
            padding: "1rem",
            background: "#fff5f5",
            color: "#c53030",
            borderRadius: "6px",
            border: "1px solid #feb2b2",
          }}
        >
          {error}
        </div>
      )}

      {/* Questions Render List */}
      {questions.length > 0 && !loading && (
        <div style={{ marginTop: "2.5rem" }}>
          <h3
            style={{
              fontSize: "1.4rem",
              marginBottom: "2.2rem",
              color: "#ffffff",
            }}
          >
            Targeted Interview Questions:
          </h3>
          <ul style={{ paddingLeft: "1.25rem", lineHeight: "1.7" }}>
            {questions.map((question, index) => (
              <li
                key={index}
                style={{
                  marginBottom: "1.5rem",
                  fontSize: "1.1rem",
                  color: "#e0e0e0",
                  fontWeight: "400",
                  textShadow: "0 1px 2px rgba(0,0,0,0.5)",
                }}
              >
                {question}
              </li>
            ))}
          </ul>
        </div>
      )}
    </main>
  );
}
