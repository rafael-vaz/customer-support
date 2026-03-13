import knex from "@/database/knex.ts";
import { Request, Response, NextFunction } from "express";
import { AppError } from "@/utils/app-error.ts";
import { v4 as uuidv4 } from "uuid";
import z from "zod";

class CustomersController {
  async create(request: Request, response: Response, next: NextFunction) {
    try {
      const bodySchema = z.object({
        firstName: z.string(),
        lastName: z.string(),
        birthdate: z.string(),
        state: z.string(),
        email: z.string().email(),
      });

      const { firstName, lastName, birthdate, state, email } = bodySchema.parse(
        request.body,
      );

      const emailExists = await knex("customers").where({ email }).first();

      if (emailExists) {
        throw new AppError("Email already registered");
      }

      await knex("customers").insert({
        id: uuidv4(),
        firstName,
        lastName,
        birthdate,
        state,
        email,
      });

      return response.status(201).json();
    } catch (error) {
      next(error);
    }
  }

  async index(request: Request, response: Response, next: NextFunction) {
    try {
      const customers = await knex("customers")
        .select("id", "firstName", "lastName", "birthdate", "state", "email")
        .orderBy("created_at", "desc");

      return response.json(customers);
    } catch (error) {
      next(error);
    }
  }

  async show(request: Request, response: Response, next: NextFunction) {
    try {
      const { id } = request.params;

      const customer = await knex("customers").where({ id }).first();

      if (!customer) {
        throw new AppError("Customer not found", 404);
      }

      return response.json(customer);
    } catch (error) {
      next(error);
    }
  }
}

export { CustomersController };
