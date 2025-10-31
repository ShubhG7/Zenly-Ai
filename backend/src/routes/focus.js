import fp from "fastify-plugin";
import { authMiddleware } from "../utils/auth.js";

const XP_PER_MINUTE = 1; // 1 XP per minute of focus time

export default fp(async function focusRoutes(fastify) {
  // Complete focus session
  fastify.post(
    "/focus/complete",
    { preHandler: authMiddleware },
    async (request, reply) => {
      try {
        const { duration } = request.body;
        const user = request.user;

        if (!duration || duration <= 0) {
          return reply
            .code(400)
            .send({ error: "Valid duration is required" });
        }

        // Calculate XP earned
        const xpEarned = Math.floor(duration / 60) * XP_PER_MINUTE;

        // Create focus session
        const session = await fastify.prisma.focusSession.create({
          data: {
            duration,
            userId: user.id,
          },
        });

        // Update user XP
        const updatedUser = await fastify.prisma.user.update({
          where: { id: user.id },
          data: {
            xp: user.xp + xpEarned,
          },
        });

        // Update streak (check if user had a focus session today)
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const todaySessions = await fastify.prisma.focusSession.findMany({
          where: {
            userId: user.id,
            createdAt: {
              gte: today,
            },
          },
        });

        // If this is the first session today, increment streak
        if (todaySessions.length === 1) {
          await fastify.prisma.user.update({
            where: { id: user.id },
            data: {
              streak: user.streak + 1,
            },
          });

          return {
            success: true,
            session,
            xpEarned,
            streakIncremented: true,
            user: {
              ...updatedUser,
              streak: updatedUser.streak + 1,
            },
          };
        }

        return {
          success: true,
          session,
          xpEarned,
          streakIncremented: false,
          user: updatedUser,
        };
      } catch (error) {
        fastify.log.error(error);
        return reply.code(500).send({ error: "Failed to complete focus session" });
      }
    }
  );

  // Get focus history
  fastify.get(
    "/focus/history",
    { preHandler: authMiddleware },
    async (request, reply) => {
      try {
        const user = request.user;

        const sessions = await fastify.prisma.focusSession.findMany({
          where: { userId: user.id },
          orderBy: { createdAt: "desc" },
          take: 30, // Last 30 sessions
        });

        return {
          success: true,
          sessions,
        };
      } catch (error) {
        fastify.log.error(error);
        return reply.code(500).send({ error: "Failed to fetch focus history" });
      }
    }
  );
});

