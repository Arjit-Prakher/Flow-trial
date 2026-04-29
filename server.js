// import express from "express";
// import dotenv from "dotenv";
// import cors from "cors";
// import { GoogleGenerativeAI } from "@google/generative-ai";

// dotenv.config();

// const app = express();
// app.use(express.json());

// app.use(cors({
//     origin: "http://localhost:5173",
//     methods: ["GET", "POST"],
//     allowedHeaders: ["Content-Type"]
// }));

// const client = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// app.post("/api/generate", async (req, res) => {
//     const { prompt } = req.body;
//     const model = client.getGenerativeModel({ model: "gemini-2.5-flash" });
//     try {
//         const result = await model.generateContent(prompt);
//         const text = result.response.text();
//         res.json({ text });
//     } catch (error) {
//         console.error(error);
//         res.status(503).json({ error: "Gemini is experiencing high demand, please try again later." });
//     }

// });

// app.listen(4000, () => {
//     console.log("Backend listening on http://localhost:4000");
// });


import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import Groq from "groq-sdk"; // Import Groq

dotenv.config();

const app = express();
app.use(express.json());

app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type"]
}));

// Initialize Groq client
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

app.post("/api/generate", async (req, res) => {
    const { prompt, history } = req.body;

    try {
        // 1. Format history: Ensure roles are 'user' and 'assistant'
        const formattedHistory = (history || []).map(msg => ({
            role: (msg.role === 'model' || msg.role === 'assistant') ? 'assistant' : 'user',
            content: msg.content,
        }));

        // 2. Append the current prompt to the end of the conversation
        const messages = [
            ...formattedHistory,
            { role: "user", content: prompt }
        ];

        const chatCompletion = await groq.chat.completions.create({
            messages: messages,
            model: "llama-3.3-70b-versatile",
        });

        const text = chatCompletion.choices[0]?.message?.content || "";
        res.json({ text });
        
    } catch (error) {
        console.error("Groq Error:", error);
        res.status(500).json({ error: "Failed to generate response from Groq." });
    }
});

app.listen(4000, () => {
    console.log("Backend listening on http://localhost:4000");
});
