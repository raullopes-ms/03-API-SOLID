import fastify from "fastify";
import { z, ZodError } from "zod";
import { env } from "@/env";
import { usersRoutes } from "@/http/controllers/users/routes";
import { AppError } from "@/errors/AppError";

export const app = fastify();

app.setErrorHandler((error, _, reply) => {
  if (error instanceof ZodError) {
    // Erros de validação do Zod
    return reply
      .status(400)
      .send({ message: "Validation error.", issues: z.treeifyError(error) });
  }

  if (error instanceof AppError) {
    // Erros de negócio (401, 404, 409, etc.)
    return reply.status(error.statusCode).send({ message: error.message });
  }

  if (env.NODE_ENV !== "production") {
    console.error(error);
  } else {
    // TODO: Here we should log to a external tool like DataDog/NewRelic/Sentry
  }

  // Erros inesperados do servidor
  return reply.status(500).send({
    statusCode: 500,
    error: "Internal Server Error",
    message:
      "Não foi possível processar a solicitação. Tente novamente mais tarde.",
  });
});

app.register(usersRoutes);