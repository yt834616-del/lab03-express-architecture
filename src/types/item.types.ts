
export interface Item {
  id: number;
  name: string;
  price: number;
}

export class AppError extends Error {
  statusCode: number;

  constructor(message: string, statusCode: number) {
    super(message);

    this.statusCode = statusCode;
    this.name = "AppError";
  }
}
