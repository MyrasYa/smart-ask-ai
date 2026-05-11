import express from "express";
import dotenv from "dotenv";
import Replicate from "replicate";
import cors from "cors";
import path from "path";
// FIX: Corrected import statement for fileURLToPath
import { fileURLToPath } from "url";
// Removed: import fetch from "node-fetch"; // Menggunakan fetch native Node.js v18+

dotenv.config();

const app = express();
// Menggunakan process.env.PORT untuk lingkungan deployment (misal Render/Vercel)
// Jika tidak ada, fallback ke port 3001 untuk pengembangan lokal.
const PORT = process.env.PORT || 3001;
const IS_DEMO = process.env.IS_DEMO === "true";
const MAX_PROMPTS = parseInt(process.env.MAX_PROMPTS) || 10;
let promptCount = 0;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(path.join(__dirname, "public")));
app.use(cors());
app.use(express.json());

let replicate = null;

if (process.env.REPLICATE_API_TOKEN) {
  replicate = new Replicate({
    auth: process.env.REPLICATE_API_TOKEN,
  });
}

// routes
app.post("/ask", async (req, res) => {
  const { prompt, provider = "replicate" } = req.body;
  console.log(`📥 Prompt: "${prompt}" | Provider: ${provider}`);

  if (!prompt || prompt.trim() === "") {
    return res.status(400).json({ error: "Prompt tidak boleh kosong" });
  }

  if (IS_DEMO && promptCount >= MAX_PROMPTS) {
    return res.status(429).json({ error: "🛑 Batas demo tercapai. Silakan hubungi pengembang." });
  }

  // Mengatur header untuk respons streaming
  res.writeHead(200, {
    'Content-Type': 'text/event-stream', // Penting untuk Server-Sent Events (SSE)
    'Cache-Control': 'no-cache',
    'Connection': 'keep-alive',
  });

  try {
    if (provider === "groq") {
      if (!process.env.GROQ_API_KEY) {
        console.error("❌ GROQ_API_KEY tidak ditemukan");
        // Mengirim error sebagai bagian dari stream
        res.write(`data: ${JSON.stringify({ error: "GROQ_API_KEY tidak dikonfigurasi di server" })}\n\n`);
        return res.end(); // Akhiri respons
      }

      console.log("🔄 Mengirim request streaming ke Groq API...");

      // Menggunakan fetch native Node.js
      const groqResponse = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [{ role: "system", content: "You are a helpful assistant." }, { role: "user", content: prompt.trim() }],
          max_tokens: 512,
          temperature: 0.7,
          stream: true, // Mengaktifkan streaming untuk Groq
        }),
      });

      if (!groqResponse.ok) {
        const errorText = await groqResponse.text();
        console.error(`❌ Groq API HTTP error: ${groqResponse.status} - ${errorText}`);
        // Mengirim error sebagai bagian dari stream
        res.write(`data: ${JSON.stringify({ error: `Groq API error: ${groqResponse.status} ${groqResponse.statusText}` })}\n\n`);
        return res.end(); // Akhiri respons
      }

      // Membaca stream dari Groq
      const reader = groqResponse.body.getReader();
      const decoder = new TextDecoder('utf-8');
      let buffer = '';

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });

        // Proses setiap baris data
        const lines = buffer.split('\n');
        buffer = lines.pop(); // Simpan bagian terakhir yang mungkin belum lengkap

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const jsonStr = line.substring(6);
            if (jsonStr === '[DONE]') {
              res.write('data: [DONE]\n\n'); // Kirim sinyal DONE ke frontend
              break;
            }
            try {
              const data = JSON.parse(jsonStr);
              const content = data.choices[0]?.delta?.content || '';
              if (content) {
                res.write(`data: ${JSON.stringify({ chunk: content })}\n\n`); // Kirim setiap chunk
              }
            } catch (parseError) {
              console.error("❌ Error parsing Groq stream chunk:", parseError, jsonStr);
            }
          }
        }
      }

    } else if (provider === "replicate") {
      if (!replicate || !process.env.REPLICATE_API_TOKEN) {
        console.error("❌ REPLICATE_API_TOKEN tidak ditemukan");
        // Mengirim error sebagai bagian dari stream
        res.write(`data: ${JSON.stringify({ error: "REPLICATE_API_TOKEN tidak dikonfigurasi di server" })}\n\n`);
        return res.end(); // Akhiri respons
      }

      console.log("🔄 Mengirim request streaming ke Replicate API...");

      // Menggunakan replicate.stream untuk streaming
      const prediction = await replicate.stream("ibm-granite/granite-3.3-8b-instruct", {
        input: {
          prompt: prompt.trim(),
          max_new_tokens: 512,
          temperature: 0.7,
          stop_sequences: "",
        },
      });

      // Iterasi melalui stream dan kirim setiap chunk
      for await (const chunk of prediction) {
        // Chunk dari replicate.stream adalah string langsung
        res.write(`data: ${JSON.stringify({ chunk: String(chunk) })}\n\n`);
      }
      res.write('data: [DONE]\n\n'); // Kirim sinyal DONE ke frontend

    } else {
      // Jika provider yang diminta tidak didukung
      res.write(`data: ${JSON.stringify({ error: `Provider '${provider}' tidak didukung. Gunakan 'groq' atau 'replicate'` })}\n\n`);
    }

    promptCount++;
    console.log("✅ Respons streaming berhasil dikirim");

  } catch (error) {
    console.error("❌ Unexpected streaming error:", error);
    let errorMessage = "Terjadi kesalahan internal server saat streaming.";

    if (error.response) {
      console.error("Error response:", error.response.status, error.response.data);
      errorMessage = `Error API: ${error.response.status} - ${error.response.data?.detail || error.response.statusText}`;
    } else if (error.message) {
      errorMessage = `Error: ${error.message}`;
    }
    res.write(`data: ${JSON.stringify({ error: errorMessage })}\n\n`);
  } finally {
    res.end(); // Akhiri respons setelah streaming selesai atau error
  }
});

app.get("/health", (req, res) => {
  res.json({
    status: "OK",
    timestamp: new Date().toISOString(),
    promptCount: promptCount,
    maxPrompts: MAX_PROMPTS,
    isDemo: IS_DEMO
  });
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
  console.log(`📁 Static files dari: ${path.join(__dirname, "public")}`);
  console.log(`🔑 Replicate API: ${process.env.REPLICATE_API_TOKEN ? '✅ Configured' : '❌ Missing'}`);
  console.log(`🔑 Groq API: ${process.env.GROQ_API_KEY ? '✅ Configured' : '❌ Missing'}`);
});
