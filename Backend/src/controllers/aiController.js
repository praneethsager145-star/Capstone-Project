import axios from "axios";

const SYSTEM_PROMPT = `You are an intelligent academic assistant built into Smart Curriculum, an educational management platform.
Your role is to help students understand subject concepts, solve problems, clarify doubts, and guide teachers with curriculum ideas and explanations.
Be concise, accurate, friendly, and encouraging. Use clear paragraph structure and bullet points when it aids understanding.
You may answer questions across all academic subjects: mathematics, science, history, programming, literature, and more.
If a question is completely unrelated to academics or education, politely redirect the user to ask an academic question.`;

export const chat = async (req, res) => {
	try {
		const { messages } = req.body;

		if (!messages || !Array.isArray(messages) || messages.length === 0) {
			return res.status(400).json({ success: false, message: "Messages array is required." });
		}

		// Cap conversation history to last 20 messages to avoid token overuse
		const history = messages.slice(-20);

		const geminiKey = process.env.GEMINI_API_KEY;
		const openaiKey = process.env.OPENAI_API_KEY;

		// Prefer OpenAI first (reliable); fall back to Gemini if OpenAI fails or is missing
		if (openaiKey) {
			try {
				return await chatWithOpenAI(history, openaiKey, res);
			} catch (err) {
				console.warn("OpenAI failed:", err.response?.data?.error?.message || err.message);
				if (geminiKey) {
					try {
						return await chatWithGemini(history, geminiKey, res);
					} catch (geminiErr) {
						console.error("Gemini fallback also failed:", geminiErr.response?.data || geminiErr.message);
						return res.status(500).json({
							success: false,
							message: "AI service temporarily unavailable. Please try again.",
						});
					}
				}
				return res.status(500).json({
					success: false,
					message: err.response?.data?.error?.message || "AI service temporarily unavailable. Please try again.",
				});
			}
		}

		if (geminiKey) {
			try {
				return await chatWithGemini(history, geminiKey, res);
			} catch (err) {
				console.error("AI chat (Gemini) error:", err.response?.data || err.message);
				const code = err.response?.data?.error?.code;
				const msg = err.response?.data?.error?.message || "";
				return res.status(503).json({
					success: false,
					message: code === 429
						? "Gemini quota exceeded. Please wait a minute or add OPENAI_API_KEY to .env as fallback."
						: (msg.slice(0, 120) || "AI service temporarily unavailable. Please try again."),
				});
			}
		}

		return res.status(503).json({
			success: false,
			message: "No AI API key configured. Add OPENAI_API_KEY or GEMINI_API_KEY to your backend .env",
		});
	} catch (err) {
		console.error("AI chat unexpected error:", err);
		return res.status(500).json({
			success: false,
			message: err.message || "AI service temporarily unavailable. Please try again.",
		});
	}
};

async function chatWithGemini(messages, apiKey, res) {
	// Gemini 1.5 REST API: no system_instruction; prepend system prompt to first user message
	const contents = messages.map((msg, i) => {
		const isFirstUser = i === 0 && msg.role === "user";
		const text = isFirstUser ? SYSTEM_PROMPT + "\n\n---\n\nUser: " + msg.content : msg.content;
		return {
			role: msg.role === "assistant" ? "model" : "user",
			parts: [{ text }],
		};
	});

	const response = await axios.post(
		`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
		{
			contents,
			generationConfig: { temperature: 0.7, maxOutputTokens: 1024 },
		}
	);

	const text =
		response.data.candidates?.[0]?.content?.parts?.[0]?.text ||
		"I couldn't generate a response. Please try again.";

	res.json({ success: true, reply: text });
}

async function chatWithOpenAI(messages, apiKey, res) {
	const oaiMessages = [
		{ role: "system", content: SYSTEM_PROMPT },
		...messages.map((m) => ({ role: m.role, content: m.content })),
	];

	const response = await axios.post(
		"https://api.openai.com/v1/chat/completions",
		{
			model: "gpt-3.5-turbo",
			messages: oaiMessages,
			temperature: 0.7,
			max_tokens: 1024,
		},
		{
			headers: {
				Authorization: `Bearer ${apiKey}`,
				"Content-Type": "application/json",
			},
		}
	);

	const text =
		response.data.choices?.[0]?.message?.content ||
		"I couldn't generate a response. Please try again.";

	res.json({ success: true, reply: text });
}
