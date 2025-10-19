import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

/**
 * Sauni Chatbot Proxy (Render-ready)
 * - Expects POST { messages: [...] } where messages is an array of {role, content}
 * - If no messages are provided, the server will prepend a friendly system prompt.
 * - Uses model: gpt-4o-mini
 *
 * Environment variables:
 *   OPENAI_API_KEY  -> your OpenAI API key
 */

app.post("/", async (req, res) => {
  try {
    const incoming = req.body || {};
    let messages = incoming.messages;

    // If client didn't send messages, create a simple prompt
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      messages = [
        { role: "system", content: "You are Sauni, a friendly assistant for the SauniHub website. Keep answers short, helpful, and conversational. Greet users warmly." },
        { role: "user", content: "Say hello." }
      ];
    } else {
      // Ensure there's a system prompt at the start to set persona and guardrails
      const firstRole = messages[0]?.role;
      if (firstRole !== "system") {
        messages = [
          { role: "system", content: "You are Sauni, a friendly assistant for the SauniHub website. Keep answers short, helpful, and conversational. Greet users warmly." },
          ...messages
        ];
      }
    }

    const resp = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages,
        max_tokens: 512,
        temperature: 0.2
      })
    });

    if (!resp.ok) {
      const text = await resp.text();
      console.error("OpenAI error", resp.status, text);
      return res.status(502).json({ error: "OpenAI API error", details: text });
    }

    const data = await resp.json();
    const reply = data?.choices?.[0]?.message?.content ?? "Sorry, I didn't get a response.";

    res.json({ reply });
  } catch (err) {
    console.error("Server error:", err);
    res.status(500).json({ error: "Server error", details: String(err) });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Sauni proxy listening on port ${port}`));