import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

// Route: Get AI summary using Ollama
app.post("/api/summary", async (req, res) => {
  try {
    const { title } = req.body;

    const response = await fetch("http://localhost:11434/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "llama3", // or mistral/gemma/etc
        prompt: `Give me a short summary and recommendation for the book titled "${title}".`
      }),
    });

    // Ollama streams responses, so collect all text
    let summary = "";
    for await (const chunk of response.body) {
      summary += chunk.toString();
    }

    res.json({ summary });
  } catch (err) {
    console.error("Ollama error:", err);
    res.status(500).json({ error: "Failed to connect to Ollama" });
  }
});

app.listen(3001, () => {
  console.log("✅ Server running on http://localhost:3001");
});
