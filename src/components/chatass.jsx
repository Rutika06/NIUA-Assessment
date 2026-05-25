import { useState } from "react";

// Build a plain-text summary to give the AI context
function buildSummary(data) {
  if (!data || data.length === 0) {
    return "No property data available.";
  }

  const cities = [...new Set(data.map((p) => p.tenant))];

  return cities
    .map((city) => {
      const cityProperties = data.filter(
        (p) => p.tenant === city
      );

      const approved = cityProperties.filter(
        (p) => p.status === "Approved"
      ).length;

      const rejected = cityProperties.filter(
        (p) => p.status === "Rejected"
      ).length;

      const pending = cityProperties.filter(
        (p) => p.status === "Pending"
      ).length;

      const collected = cityProperties.reduce(
        (sum, property) =>
          sum + Number(property.collection_inr || 0),
        0
      );

      return `
City: ${city}
Total Properties: ${cityProperties.length}
Approved: ${approved}
Rejected: ${rejected}
Pending: ${pending}
Collection: ₹${collected.toFixed(2)}
      `;
    })
    .join("\n");
}

export default function ChatAssistant({ allData = [] }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const summary = buildSummary(allData);

  async function sendMessage() {
    if (!input.trim()) return;

    // Save current input before clearing
    const currentInput = input;

    // Add user message
    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        text: currentInput,
      },
    ]);

    setInput("");
    setLoading(true);

    try {
      // Read API key from .env
      const apiKey =
        process.env.REACT_APP_GEMINI_API_KEY;

      console.log("API KEY:", apiKey);

      // Validate API key
      if (!apiKey || apiKey === "undefined") {
        throw new Error(
          "Gemini API key missing. Check your .env file."
        );
      }

      // Limit data size
      const limitedData = allData.slice(0, 50);

      // Convert to JSON string
      const propertyData = JSON.stringify(
        limitedData,
        null,
        2
      );

      // Prompt
      const prompt = `
You are an AI Property Tax Assistant for the UPYOG platform.

PROPERTY DATA:
${propertyData}

CITY SUMMARY:
${summary}

USER QUESTION:
${currentInput}

INSTRUCTIONS:
- Read the property data carefully
- Answer ONLY from the provided data
- Keep responses short and accurate
- If answer is unavailable, say so clearly
`;

      console.log("PROMPT:", prompt);

      // API call
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            contents: [
              {
                role: "user",
                parts: [
                  {
                    text: prompt,
                  },
                ],
              },
            ],
          }),
        }
      );

      console.log("STATUS:", response.status);

      // Parse response
      const result = await response.json();

      console.log("FULL RESPONSE:", result);

      // Handle API errors
      if (!response.ok) {
        throw new Error(
          result?.error?.message ||
            "Failed to fetch AI response"
        );
      }

      // Extract AI text
      const aiReply =
        result?.candidates?.[0]?.content?.parts?.[0]
          ?.text ||
        "Sorry, I couldn't generate a response.";

      // Add AI message
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: aiReply,
        },
      ]);
    } catch (error) {
      console.error("ERROR:", error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text:
            error.message ||
            "Error calling Gemini API.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        background: "#ffffff",
        borderRadius: 18,
        padding: 24,
        boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
        border: "1px solid #e5e7eb",
        display: "flex",
        flexDirection: "column",
        height: "100%",
      }}
    >
      {/* Heading */}
      <h3
        style={{
          marginTop: 0,
          marginBottom: 18,
          color: "#000000",
          fontSize: 32,
          fontWeight: 700,
        }}
      >
        AI Chat Assistant
      </h3>

      {/* Chat Window */}
      <div
        style={{
          height: 420,
          overflowY: "auto",
          border: "1px solid #e5e7eb",
          borderRadius: 14,
          padding: 16,
          marginBottom: 16,
          background: "#f9fafb",
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        {messages.length === 0 && (
          <p
            style={{
              color: "#9ca3af",
              margin: 0,
              fontSize: 18,
            }}
          >
            Ask your questions...
          </p>
        )}

        {messages.map((message, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              justifyContent:
                message.role === "user"
                  ? "flex-end"
                  : "flex-start",
            }}
          >
            <div
              style={{
                display: "inline-block",
                padding: "12px 16px",
                borderRadius: 16,
                maxWidth: "75%",
                background:
                  message.role === "user"
                    ? "#4361ee"
                    : "#ffffff",
                color:
                  message.role === "user"
                    ? "#ffffff"
                    : "#111827",
                fontSize: 15,
                lineHeight: 1.5,
                whiteSpace: "pre-wrap",
                boxShadow:
                  "0 2px 8px rgba(0,0,0,0.06)",
                border:
                  message.role === "assistant"
                    ? "1px solid #e5e7eb"
                    : "none",
              }}
            >
              {message.text}
            </div>
          </div>
        ))}

        {loading && (
          <p
            style={{
              color: "#6b7280",
              fontSize: 14,
              margin: 0,
            }}
          >
            Thinking...
          </p>
        )}
      </div>

      {/* Input Area */}
      <div
        style={{
          display: "flex",
          gap: 10,
          alignItems: "center",
        }}
      >
        <input
          type="text"
          value={input}
          onChange={(e) =>
            setInput(e.target.value)
          }
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              sendMessage();
            }
          }}
          placeholder="e.g. What percentage of Delhi properties are approved?"
          style={{
            flex: 1,
            padding: "14px 16px",
            borderRadius: 12,
            border: "1px solid #d1d5db",
            fontSize: 15,
            outline: "none",
            background: "#ffffff",
          }}
        />

        <button
          onClick={sendMessage}
          disabled={loading}
          style={{
            padding: "14px 24px",
            background: loading
              ? "#9ca3af"
              : "#4361ee",
            color: "#ffffff",
            border: "none",
            borderRadius: 12,
            cursor: loading
              ? "not-allowed"
              : "pointer",
            fontWeight: 700,
            fontSize: 15,
            transition: "0.2s",
          }}
        >
          {loading ? "..." : "Send"}
        </button>
      </div>
    </div>
  );
}