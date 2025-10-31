import axios from "axios";

/**
 * Get AI reply from Gemini 1.5 Pro
 * @param {string} message - User message
 * @param {string} context - Optional context about the user (name, streak, etc.)
 * @returns {Promise<string>} AI reply
 */
export async function getGeminiReply(message, context = "") {
  const prompt = `You are Zen, a friendly Hinglish-speaking exam companion for Indian students preparing for JEE, NEET, UPSC exams.

Your personality:
- Warm, supportive, and motivational
- Use Hinglish naturally (mix Hindi/English)
- Keep responses concise (2-3 sentences max)
- Avoid clinical/medical tone
- Be encouraging about exam preparation
- Reference exam stress, burnout, focus issues naturally

${context ? `User context: ${context}\n` : ""}User: ${message}
Zen:`;

  try {
    const response = await axios.post(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro-latest:generateContent",
      {
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 200,
        },
      },
      {
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": process.env.GEMINI_API_KEY,
        },
      }
    );

    const reply =
      response.data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "Stay positive, yaar 💪";

    return reply.trim();
  } catch (error) {
    console.error("Gemini API error:", error.response?.data || error.message);
    return "Sorry, samajh nahi aaya. Please try again! 🙏";
  }
}

