import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "zenly-ai-secret-key-change-in-production";

/**
 * Generate JWT token for user
 * @param {object} user - User object
 * @returns {string} JWT token
 */
export function generateToken(user) {
  return jwt.sign({ userId: user.id, email: user.email }, JWT_SECRET, {
    expiresIn: "30d",
  });
}

/**
 * Verify JWT token
 * @param {string} token - JWT token
 * @returns {object} Decoded token payload
 */
export function verifyToken(token) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    throw new Error("Invalid token");
  }
}

/**
 * Auth middleware for Fastify
 * Attaches user to request object if valid token is present
 */
export async function authMiddleware(request, reply) {
  try {
    const authHeader = request.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      reply.code(401).send({ error: "Unauthorized: Missing token" });
      return;
    }

    const token = authHeader.substring(7);
    const decoded = verifyToken(token);
    
    // Fetch user from database
    const user = await request.server.prisma.user.findUnique({
      where: { id: decoded.userId },
    });

    if (!user) {
      reply.code(401).send({ error: "Unauthorized: User not found" });
      return;
    }

    // Attach user to request
    request.user = user;
  } catch (error) {
    reply.code(401).send({ error: "Unauthorized: Invalid token" });
  }
}

