import cors from "@fastify/cors";
import dotenv from "dotenv";
import Fastify from "fastify";
import prismaPlugin from "./plugins/prisma.js";
import authRoutes from "./routes/auth.js";
import chatRoutes from "./routes/chat.js";
import focusRoutes from "./routes/focus.js";
import moodRoutes from "./routes/mood.js";
import userRoutes from "./routes/user.js";

dotenv.config();

const app = Fastify({ logger: true });

// Register CORS
app.register(cors, {
  origin: "*", // In production, replace with specific origins
});

// Register Prisma plugin
app.register(prismaPlugin);

// Register routes
app.register(authRoutes);
app.register(chatRoutes);
app.register(moodRoutes);
app.register(focusRoutes);
app.register(userRoutes);

// Health check endpoint
app.get("/health", async (request, reply) => {
  return { status: "ok", timestamp: new Date().toISOString() };
});

// Start server
const start = async () => {
  try {
    const port = process.env.PORT || 3000;
    await app.listen({ port, host: "0.0.0.0" });
    console.log(`🚀 Zenly AI backend running on port ${port}`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();

