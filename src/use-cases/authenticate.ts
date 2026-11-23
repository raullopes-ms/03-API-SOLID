import { compare } from "bcryptjs";
import type { User } from "../../generated/prisma/client";
import { InvalidCredentialsError } from "@/errors/InvalidCredentialsError";
import type { UsersRepository } from "@/repositories/users-repository";

interface AuthenticateUseCaseRequest {
  email: string;
  password: string;
}

type AuthenticateUseCaseResponse = {
  user: User;
};

export class AuthenticateUseCase {
  constructor(private usersRepository: UsersRepository) {}
  async execute({
    email,
    password,
  }: AuthenticateUseCaseRequest): Promise<AuthenticateUseCaseResponse> {
    const user = await this.usersRepository.findByEmail(email);
    if (!user) {
      throw new InvalidCredentialsError();
    }
    const passwordMatches = await compare(password, user.password_hash);
    if (!passwordMatches) {
      throw new InvalidCredentialsError();
    }
    return { user };
  }
}
