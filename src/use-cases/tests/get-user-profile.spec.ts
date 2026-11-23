import { ResourceNotFoundError } from "@/errors/ResourcecNotFoundError";
import { InMemoryUsersRepository } from "@/repositories/in-memory/in-memory-users-repository";
import { beforeEach, describe, expect, it } from "vitest";
import { GetUserProfileUseCase } from "../get-user-profile";

let usersRepository: InMemoryUsersRepository;
let sut: GetUserProfileUseCase;

describe("Get User Profile Use Case", () => {
  beforeEach(() => {
    usersRepository = new InMemoryUsersRepository();
    sut = new GetUserProfileUseCase(usersRepository);
  });

  it("should return the profile for an existing user", async () => {
    const registeredUser = await usersRepository.create({
      name: "John Doe",
      email: "johndoe@example.com",
      password_hash: "unused-password-hash",
    });

    const { user } = await sut.execute({ userId: registeredUser.id });

    expect(user).toMatchObject({
      id: registeredUser.id,
      name: registeredUser.name,
      email: registeredUser.email,
    });
  });

  it("should throw when the user does not exist", async () => {
    await expect(
      sut.execute({ userId: "00000000-0000-4000-8000-000000000000" }),
    ).rejects.toBeInstanceOf(ResourceNotFoundError);
  });
});
