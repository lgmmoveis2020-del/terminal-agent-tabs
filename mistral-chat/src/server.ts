import "dotenv/config";
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Mistral } from "@mistralai/mistralai";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const MODEL = "mistral-small-latest";

if (!process.env.MISTRAL_API_KEY) {
  console.error("MISTRAL_API_KEY não definida. Crie um arquivo .env com MISTRAL_API_KEY=...");
  process.exit(1);
}

const client = new Mistral({ apiKey: process.env.MISTRAL_API_KEY });
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "public")));

type ChatMessage = { role: "user" | "assistant" | "system"; content: string };

app.post("/api/chat", async (req, res) => {
  const messages = Array.isArray(req.body?.messages) ? req.body.messages : null;

  if (!messages || messages.length === 0) {
    res.status(400).json({ error: "Envie 'messages' como um array de { role, content }." });
    return;
  }

  const sanitized: ChatMessage[] = [];
  for (const m of messages) {
    if (
      !m ||
      !["user", "assistant", "system"].includes(m.role) ||
      typeof m.content !== "string" ||
      m.content.length > 8000
    ) {
      res.status(400).json({ error: "Formato de mensagem inválido." });
      return;
    }
    sanitized.push({ role: m.role, content: m.content });
  }

  try {
    const result = await client.chat.complete({
      model: MODEL,
      messages: sanitized,
    });
    const reply = result.choices?.[0]?.message?.content ?? "";
    res.json({ reply });
  } catch (err) {
    console.error(err);
    res.status(502).json({ error: "Falha ao chamar a API da Mistral." });
  }
});

const port = Number(process.env.PORT) || 3000;
app.listen(port, () => {
  console.log(`Servidor em http://localhost:${port}`);
});
