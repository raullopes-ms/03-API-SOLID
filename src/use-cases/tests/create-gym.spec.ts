import { InMemoryGymsRepository } from "@/repositories/in-memory/in-memory-gyms-repository";
import { expect, describe, it, beforeEach } from "vitest";
import { CreateGymUseCase } from "../create-gym";

let gymsRepository: InMemoryGymsRepository;
let sut: CreateGymUseCase;

describe("Create Gym Use Case", () => {
    beforeEach(() => {
        gymsRepository = new InMemoryGymsRepository();
        sut = new CreateGymUseCase(gymsRepository); // system under test ( o objeto que você esta testando.)
    });

    it("should be able to create a gym", async () => {
        const { gym } = await sut.execute({
            title: "JavaScript Gym",
            description: null,
            phone: null,
            latitude: -23.5489,
            longitude: -46.6388,
        });
        expect(gym.id).toEqual(expect.any(String));
    });
});
