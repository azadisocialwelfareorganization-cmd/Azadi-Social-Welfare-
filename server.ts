import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // JSON payload parser
  app.use(express.json());

  // Lazy Initialization of Gemini client to prevent crash in dev if API key is missing
  const getGeminiClient = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is not set. Please add it in your Settings > Secrets panel.");
    }
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  };

  // Helper to generate content with model fallback and automatic retry on 503/429 high demand
  const generateContentWithFallback = async (client: GoogleGenAI, options: { contents: any; config?: any }) => {
    const models = ["gemini-3.6-flash", "gemini-flash-latest", "gemini-3.1-flash-lite"];
    let lastError: any = null;

    for (const model of models) {
      for (let attempt = 0; attempt < 3; attempt++) {
        try {
          const response = await client.models.generateContent({
            model,
            contents: options.contents,
            config: options.config,
          });
          return response;
        } catch (err: any) {
          lastError = err;
          const isRetryable = 
            err.status === 503 || 
            err.code === 503 || 
            err.status === 429 ||
            (err.message && (err.message.includes("503") || err.message.includes("UNAVAILABLE") || err.message.includes("high demand") || err.message.includes("quota")));
          
          if (isRetryable && attempt < 2) {
            console.log(`[Gemini API] Temporary load on ${model} (attempt ${attempt + 1}). Retrying in ${(attempt + 1)}s...`);
            await new Promise((resolve) => setTimeout(resolve, 1000 * (attempt + 1)));
          } else {
            console.log(`[Gemini API] Switching from model ${model} after attempt ${attempt + 1}.`);
            break;
          }
        }
      }
    }
    throw lastError;
  };

  // --- API Endpoints for AI Hub ---

  // Health and verification endpoint
  app.get("/api/ai/health", (req, res) => {
    const hasKey = !!process.env.GEMINI_API_KEY;
    res.json({ 
      status: "ok", 
      apiService: "Gemini Pro Connection Ready", 
      apiKeyConfigured: hasKey 
    });
  });

  // End Point 1: Simulate Donation Impact (Emotional, quantitative story generator)
  app.post("/api/ai/simulate-impact", async (req, res) => {
    try {
      const { donationAmount, currency = "BDT", lang = "bn" } = req.body;
      if (!donationAmount || isNaN(Number(donationAmount))) {
        return res.status(400).json({ error: "Please enter a valid donation amount." });
      }

      const client = getGeminiClient();
      const amount = Number(donationAmount);
      
      const systemPrompt = `You are the Impact Specialist at Azadi Social Welfare Organization (Established 1988, Road No 01, Mirboxtula, Sylhet-3100, Bangladesh). 
Your task is to calculate and generate a deeply inspiring, hyper-concrete impact calculation and optimistic story detailing exactly what a donation of ৳${amount} BDT can achieve for underprivileged communities, children, elderly, or athletes in Sylhet.

Calculate real-world impacts using typical costs in Sylhet:
- A school stationery kit (notebooks, pens, scale) costs around ৳200 BDT
- One warm winter blanket costs around ৳400 BDT
- High-quality football or sports gear support costs ৳500 BDT per child
- Weekly nutritious meals support costs around ৳150 BDT per child
- Basic primary health checkup and medicine support costs ৳300 BDT per patient
- Micro-finance support or small business grant support ranges from ৳5,000 to ৳10,000 BDT

Respond with a beautifully structured summary containing:
1. QUANTITATIVE IMPACTS LIST (bullet points of what this specific ৳${amount} BDT translates to in terms of real supplies or services).
2. HEARTWARMING CHANGE STORY (A short narrative of a family or child in Sylhet whose life is positively impacted).
3. GRATITUDE MESSAGE from the Azadi General Secretary.

Translate responses fully into the requested language: "${lang === "bn" ? "Bengali (বাংলা)" : "English"}". Keep formatting highly readable with Markdown, clear bullet points, elegant paragraphs, and clean line spacing. Avoid dry computer jargon.`;

      const response = await generateContentWithFallback(client, {
        contents: `Generate a donation impact report for ৳${amount} BDT in target language.`,
        config: {
          systemInstruction: systemPrompt,
          temperature: 0.75,
        }
      });

      res.json({ text: response.text });
    } catch (err: any) {
      console.error("AI Impact Simulation Error:", err);
      res.status(500).json({ 
        error: err.message || "An error occurred with Gemini API. Check your API Key settings." 
      });
    }
  });

  // End Point 2: Custom Campaign / Appeal Builder
  app.post("/api/ai/campaign-builder", async (req, res) => {
    try {
      const { topic, goal, targetAudience, lang = "bn" } = req.body;
      if (!topic || !goal) {
        return res.status(400).json({ error: "Campaign title/topic and fundraising goal are required." });
      }

      const client = getGeminiClient();
      
      const systemPrompt = `You are a professional Chief of Communications at Azadi Social Welfare Organization. 
Generate a comprehensive, emotionally moving, and highly persuasive fundraising appeal campaign or public proposal for '${topic}' with a goal of BDT ${goal}.

The audience is: ${targetAudience || "Generous public, global Sylheti diaspora, local community"}.

The appeal must include:
- A captivating, bold Headline (with Bengali & English options or strictly in the requested language).
- A moving Introduction framing the problem in Sylhet/Bangladesh.
- 3 clear pillars: Where the funds will go (transparent cost allocation proposal).
- A powerful Call to Action (CTA) explaining how to donate via Bkash/Rocket/Bank Transfer with transaction logs.
- Uplifting closing motivational quote reflecting the organization's slogan: "Education, Unity, Service, Peace, Sports".
- Suggest 5 high-engagement hashtags (e.g., #Azadi1988 #SylhetWelfare).

Provide the output formatted beautifully in Markdown in the requested language: "${lang === "bn" ? "Bengali (বাংলা)" : "English"}".`;

      const response = await generateContentWithFallback(client, {
         contents: `Draft an appealing campaign proposal on topic '${topic}' to raise BDT ${goal}.`,
         config: {
           systemInstruction: systemPrompt,
           temperature: 0.8,
         }
      });

      res.json({ text: response.text });
    } catch (err: any) {
      console.error("AI Campaign Builder Error:", err);
      res.status(500).json({ error: err.message });
    }
  });

  // End Point 3: Official Letterhead Polisher (Draft optimization tool)
  app.post("/api/ai/letter-polisher", async (req, res) => {
    try {
      const { rawText, tone = "formal", lang = "bn" } = req.body;
      if (!rawText) {
        return res.status(400).json({ error: "Please enter some draft content to polish." });
      }

      const client = getGeminiClient();
      
      const systemPrompt = `You are the Official Scribe & Chief Administrative Secretary of Azadi Social Welfare Organization (Sylhet). 
Your task is to take a raw draft letter or circular outline and optimize it into an exceptionally formal, structurally flawless, and polished official announcement.

The target tone is: "${tone}" (formal, warm, or urgent).
Target language: "${lang === "bn" ? "Bengali (বাংলা)" : "English"}".

Guidelines:
- Maintain all actual dates, names, amounts, venues, or structural facts mentioned.
- Do not add fake physical details, but make the flow natural, dignified, and authoritative.
- Format the content to look stunning when rendering in a centered official PDF document or organization Letterhead block.
- Structure it cleanly with: Date line, Subject block, Salutation, Body paragraphs, and Official sign-off of the Executive Committee.`;

      const response = await generateContentWithFallback(client, {
         contents: `Polished draft:\n${rawText}`,
         config: {
           systemInstruction: systemPrompt,
           temperature: 0.7,
         }
      });

      res.json({ text: response.text });
    } catch (err: any) {
      console.error("AI Letter Polisher Error:", err);
      res.status(500).json({ error: err.message });
    }
  });

  // End Point 4: Needs & Strategy Brainstormer (Needs analysis planner)
  app.post("/api/ai/strategy-brainstorm", async (req, res) => {
    try {
      const { prompt, lang = "bn" } = req.body;
      if (!prompt) {
        return res.status(400).json({ error: "Please enter a brainstorm topic." });
      }

      const client = getGeminiClient();
      
      const systemPrompt = `You are a Strategic Advisor and Planner specializing in community-led non-profits like Azadi Social Welfare Organization.
Help the committee analyze and address the local concerns, community events, or athletic training issues provided in Sylhet.

Deliver a structured 4-step actionable execution guide:
1. PROBLEM CONTEXT (Brief sociological background of this challenge in Sylhet).
2. ACTIONABLE STRATEGY (Specific, stepwise phases for volunteers to execute).
3. RESOURCE CHECKLIST (Exactly what materials, permissions, and volunteer hours are recommended).
4. OUTCOME EXPECTATION (Tangible, measurable indicators of community success).

Language: "${lang === "bn" ? "Bengali (বাংলা)" : "English"}". Render in standard clean markdown format.`;

      const response = await generateContentWithFallback(client, {
        contents: `Develop strategy plan for: ${prompt}`,
        config: {
          systemInstruction: systemPrompt,
          temperature: 0.7,
        }
      });

      res.json({ text: response.text });
    } catch (err: any) {
      console.error("AI Brainstormer Error:", err);
      res.status(500).json({ error: err.message });
    }
  });

  // --- End of API routes ---

  // Vite middleware for dev / express static for prod
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development server linked to Express middleware.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Full-Stack APP] Server running on http://localhost:${PORT}`);
  });
}

startServer();
