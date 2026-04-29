import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const app = express();
app.use(express.json());

app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type"]
}));

const client = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post("/api/generate", async (req, res) => {
    const { prompt } = req.body;
    const model = client.getGenerativeModel({ model: "gemini-2.5-flash" });
    try {
        const result = await model.generateContent(prompt);
        const text = result.response.text();
        res.json({ text });
    } catch (error) {
        console.error(error);
        res.status(503).json({ error: "Gemini is experiencing high demand, please try again later." });
    }

});

app.listen(4000, () => {
    console.log("Backend listening on http://localhost:4000");
});
