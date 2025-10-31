import fp from "fastify-plugin";
import { authMiddleware } from "../utils/auth.js";
import { getGeminiReply } from "../utils/gemini.js";

export default fp(async function chatRoutes(fastify) {
  // Chat with Zen AI
  fastify.post(
    "/chat",
    { preHandler: authMiddleware },
    async (request, reply) => {
      try {
        const { message } = request.body;
        const user = request.user;

        if (!message || !message.trim()) {
          return reply.code(400).send({ error: "Message is required" });
        }

        // Build context for Gemini
        const context = `Name: ${user.name}, XP: ${user.xp}, Streak: ${user.streak} days`;

        // Get AI reply
        const reply = await getGeminiReply(message, context);

        return {
          success: true,
          reply,
        };
      } catch (error) {
        fastify.log.error(error);
        return reply.code(500).send({ error: "Failed to process chat" });
      }
    }
  );

  // Get chat history (if needed in the future)
  fastify.get(
    "/chat/history",
    { preHandler: authMiddleware },
    async (request, reply) => {
      // For MVP, we don't store chat history
      // This can be implemented later with a ChatMessage model
      return {
        success: true,
        messages: [],
      };
    }
  );
});

