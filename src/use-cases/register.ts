import type { User } from "../../generated/prisma/client";
import type { UsersRepository } from "@/repositories/users-repository";
import { UserAlreadyExistsError } from "@/errors/UserAlreadyExsistsError";
import { hash } from "bcryptjs";

interface RegisterUseCaseRequest {
  name: string;
  email: string;
  password: string;
}
type RegisterUseCaseResponse = {
  user: User;
};
export class RegisterUseCase {
  constructor(private usersRepository: UsersRepository) {}
  async execute({
    name,
    email,
    password,
  }: RegisterUseCaseRequest): Promise<RegisterUseCaseResponse> {
    const userAlreadyExists = await this.usersRepository.findByEmail(email);
    if (userAlreadyExists) {
      throw new UserAlreadyExistsError();
    }
    const user = await this.usersRepository.create({
      name,
      email,
      password_hash: await hash(password, 6),
    });
    return { user };
  }
}
