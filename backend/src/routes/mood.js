import fp from "fastify-plugin";
import { authMiddleware } from "../utils/auth.js";

export default fp(async function moodRoutes(fastify) {
  // Log mood
  fastify.post(
    "/mood",
    { preHandler: authMiddleware },
    async (request, reply) => {
      try {
        const { mood, note } = request.body;
        const user = request.user;

        if (!mood) {
          return reply.code(400).send({ error: "Mood is required" });
        }

        const moodLog = await fastify.prisma.moodLog.create({
          data: {
            mood,
            note: note || null,
            userId: user.id,
          },
        });

        return {
          success: true,
          moodLog,
        };
      } catch (error) {
        fastify.log.error(error);
        return reply.code(500).send({ error: "Failed to log mood" });
      }
    }
  );

  // Get mood history
  fastify.get(
    "/mood/history",
    { preHandler: authMiddleware },
    async (request, reply) => {
      try {
        const user = request.user;

        const moods = await fastify.prisma.moodLog.findMany({
          where: { userId: user.id },
          orderBy: { createdAt: "desc" },
          take: 30, // Last 30 mood logs
        });

        return {
          success: true,
          moods,
        };
      } catch (error) {
        fastify.log.error(error);
        return reply.code(500).send({ error: "Failed to fetch mood history" });
      }
    }
  );

  // Get today's mood
  fastify.get(
    "/mood/today",
    { preHandler: authMiddleware },
    async (request, reply) => {
      try {
        const user = request.user;

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const moods = await fastify.prisma.moodLog.findMany({
          where: {
            userId: user.id,
            createdAt: {
              gte: today,
            },
          },
          orderBy: { createdAt: "desc" },
        });

        return {
          success: true,
          moods,
        };
      } catch (error) {
        fastify.log.error(error);
        return reply.code(500).send({ error: "Failed to fetch today's mood" });
      }
    }
  );
});

