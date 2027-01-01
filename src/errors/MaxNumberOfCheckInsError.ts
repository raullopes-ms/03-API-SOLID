import { AppError } from "./AppError";

export class MaxNumberOfCheckInsError extends AppError {
  constructor() {
    super('Max number of check-ins reached.', 400)
  }
}