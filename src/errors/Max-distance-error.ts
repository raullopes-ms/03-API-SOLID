import { AppError } from "./AppError";

export class MaxDistanceError extends AppError {
  constructor() {
    super('Max distance reached.', 400);
  }
}