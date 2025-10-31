import fp from "fastify-plugin";
import { authMiddleware } from "../utils/auth.js";

export default fp(async function userRoutes(fastify) {
  // Get current user profile
  fastify.get(
    "/user/me",
    { preHandler: authMiddleware },
    async (request, reply) => {
      try {
        const user = request.user;

        return {
          success: true,
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
            xp: user.xp,
            streak: user.streak,
            createdAt: user.createdAt,
          },
        };
      } catch (error) {
        fastify.log.error(error);
        return reply.code(500).send({ error: "Failed to fetch user profile" });
      }
    }
  );

  // Update user profile
  fastify.patch(
    "/user/me",
    { preHandler: authMiddleware },
    async (request, reply) => {
      try {
        const { name } = request.body;
        const user = request.user;

        const updatedUser = await fastify.prisma.user.update({
          where: { id: user.id },
          data: {
            ...(name && { name }),
          },
        });

        return {
          success: true,
          user: {
            id: updatedUser.id,
            name: updatedUser.name,
            email: updatedUser.email,
            xp: updatedUser.xp,
            streak: updatedUser.streak,
          },
        };
      } catch (error) {
        fastify.log.error(error);
        return reply.code(500).send({ error: "Failed to update profile" });
      }
    }
  );
});

