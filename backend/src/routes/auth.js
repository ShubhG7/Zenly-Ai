import fp from "fastify-plugin";
import { generateToken } from "../utils/auth.js";

export default fp(async function authRoutes(fastify) {
  // Google Sign-In or Custom Sign-Up
  fastify.post("/auth/signup", async (request, reply) => {
    try {
      const { name, email } = request.body;

      if (!name || !email) {
        return reply.code(400).send({ error: "Name and email are required" });
      }

      // Check if user exists
      let user = await fastify.prisma.user.findUnique({
        where: { email },
      });

      // Create user if doesn't exist
      if (!user) {
        user = await fastify.prisma.user.create({
          data: {
            name,
            email,
            xp: 0,
            streak: 0,
          },
        });
      }

      // Generate JWT token
      const token = generateToken(user);

      return {
        success: true,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          xp: user.xp,
          streak: user.streak,
        },
        token,
      };
    } catch (error) {
      fastify.log.error(error);
      return reply.code(500).send({ error: "Failed to sign up" });
    }
  });

  // Sign In
  fastify.post("/auth/signin", async (request, reply) => {
    try {
      const { email } = request.body;

      if (!email) {
        return reply.code(400).send({ error: "Email is required" });
      }

      const user = await fastify.prisma.user.findUnique({
        where: { email },
      });

      if (!user) {
        return reply.code(404).send({ error: "User not found" });
      }

      const token = generateToken(user);

      return {
        success: true,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          xp: user.xp,
          streak: user.streak,
        },
        token,
      };
    } catch (error) {
      fastify.log.error(error);
      return reply.code(500).send({ error: "Failed to sign in" });
    }
  });
});

