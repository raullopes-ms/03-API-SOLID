import fastify from "fastify";
import z, { ZodError } from "zod";
import { env } from "@/env";
import { usersRoutes } from "@/http/controllers/users/routes";

export const app = fastify();
app.register(usersRoutes);

app.setErrorHandler((error, _, reply) => {
  if (error instanceof ZodError) { // Erros de validação do Zod
    return reply
      .status(400)
      .send({ message: "Validation error.", issues: z.treeifyError(error) });
  }
  if (env.NODE_ENV !== "production") {
    console.error(error);
  } else {
    // TODO: Here we should log to a external tool like DataDog/NewRelic/Sentry
  }
  return reply.status(500).send({ //Erros inesperados do servidor
    statusCode: 500,
    error: "Internal Server Error",
    message:
      "Não foi possível processar a solicitação. Tente novamente mais tarde.",
  });
});

