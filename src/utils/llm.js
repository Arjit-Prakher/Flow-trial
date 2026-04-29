
export async function generateResponse(prompt) {
    for (let i = 0; i < 3; i++) {
        try {
            const res = await fetch("http://localhost:4000/api/generate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ prompt }),
            });
            const data = await res.json();
            if (data.text) return data.text;
        } catch (error) {
            console.error("Retrying...", error);
        }
        await new Promise(r => setTimeout(r, 2000)); // wait 2s before retry
    }
    return "Gemini is busy right now, please try again.";
}


export async function generateFlowTitle(query) {
    const titlePrompt = `Generate a concise 3-6 word title for this query: "${query}"`;
    return await generateResponse(titlePrompt);
}
