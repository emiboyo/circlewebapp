import { BadRequestException } from "@nestjs/common";
import { ZodSchema } from "zod";

export function parseBody<T>(schema: ZodSchema<T>, input: unknown) {
  const result = schema.safeParse(input);
  if (!result.success) {
    throw new BadRequestException({
      message: "Invalid request body.",
      issues: result.error.issues.map((issue) => ({ path: issue.path.join("."), message: issue.message }))
    });
  }
  return result.data;
}
