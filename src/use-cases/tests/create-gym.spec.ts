import { InMemoryGymsRepository } from "@/repositories/in-memory/in-memory-gyms-repository";
import { CreateGymUseCase } from "@/use-cases/create-gym";
import { beforeEach, describe, expect, it } from "vitest";

let gymsRepository: InMemoryGymsRepository;
let sut: CreateGymUseCase;

describe("Create Gym Use Case", () => {
  beforeEach(() => {
    gymsRepository = new InMemoryGymsRepository();
    sut = new CreateGymUseCase(gymsRepository);
  });
  it("should be able to create a gym", async () => {
    const { gym } = await sut.execute({
      title: "Gym 1",
      description: "A great gym",
      phone: "1234567890",
      latitude: 1.0,
      longitude: 1.0,
    });
    expect(gym.id).toEqual(expect.any(String));
  });
});
