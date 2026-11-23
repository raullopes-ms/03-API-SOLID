import type { FastifyInstance } from "fastify";
import { register } from "./register";
import { authenticate } from "./authenticate";

export async function usersRoutes(app: FastifyInstance) {
  app.post("/authenticate", authenticate);
  app.post("/users", register);
}
