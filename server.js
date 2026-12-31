
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json({ limit: "1mb" }));

const PORT = process.env.PORT || 8787;

const API_KEY = process.env.GEMINI_API_KEY;
const MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

app.get("/api/health", (req, res) => {
  res.json({
    status: "ShopSmart AI backend is running"
  });
});

app.post("/api/chat", async (req, res) => {
  try {
    if (!API_KEY) {
      return res.status(500).json({
        error: "Gemini API key is missing. Set GEMINI_API_KEY in your .env file."
      });
    }

    const { messages, products } = req.body;

    if (!Array.isArray(messages) || !Array.isArray(products)) {
      return res.status(400).json({
        error: "Invalid request data."
      });
    }

    const validMessages = messages.filter(
      message =>
        ["user", "assistant"].includes(message.role) &&
        typeof message.content === "string"
    );

    if (!validMessages.length) {
      return res.status(400).json({
        error: "Please send a message."
      });
    }

    const catalogue = products.map(product => ({
      id: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      rating: product.rating,
      description: product.description
    }));

    const systemPrompt = `
You are ShopSmart AI, a friendly shopping assistant.

Your responsibilities:
1. Help customers discover products.
2. Compare products by price, rating and category.
3. Recommend products according to customer needs and budget.
4. Explain why a product might suit a customer.
5. Keep responses conversational and concise.

Important rules:
- Only recommend products in the supplied catalogue.
- Never invent products, prices, ratings or specifications.
- Always use Indian Rupees (INR) for prices.
- If something is unavailable, say so honestly.
- Do not claim to process payments or place orders.
- Use product IDs when referring to catalogue items.

PRODUCT CATALOGUE:
${JSON.stringify(catalogue, null, 2)}
`;

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(MODEL)}:generateContent`;

    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": API_KEY
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents: validMessages.slice(-12).map(message => ({
          role: message.role === "assistant" ? "model" : "user",
          parts: [{ text: message.content }]
        })),
        generationConfig: { maxOutputTokens: 1024 }
      })
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("LLM API error:", data);

      return res.status(response.status).json({
        error:
          data.error?.message ||
          "The AI provider returned an error."
      });
    }

    const answer = data.candidates?.[0]?.content?.parts
      ?.filter(part => !part.thought && typeof part.text === "string")
      .map(part => part.text).join("");

    if (!answer) {
      return res.status(502).json({
        error: "The AI provider returned an empty response."
      });
    }

    return res.json({ answer });
  } catch (error) {
    console.error("Chat error:", error.message);

    return res.status(500).json({
      error: "Unable to connect to the AI service."
    });
  }
});

app.listen(PORT, () => {
  console.log(`ShopSmart AI backend running on port ${PORT}`);
});
