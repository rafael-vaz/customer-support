import knex from "@/database/knex.ts";
import { Request, Response, NextFunction } from "express";
import { AppError } from "@/utils/app-error.ts";
import { v4 as uuidv4 } from "uuid";
import z from "zod";

class PurchasesController {
  async create(request: Request, response: Response, next: NextFunction) {
    try {
      const bodySchema = z.object({
        customerId: z.string().uuid(),
        product: z.string(),
        price: z.number(),
        date: z.string(),
        status: z.string(),
      });

      const { customerId, product, price, date, status } = bodySchema.parse(
        request.body,
      );

      const customer = await knex("customers")
        .where({ id: customerId })
        .first();

      if (!customer) {
        throw new AppError("Customer not found");
      }

      await knex("purchases").insert({
        id: uuidv4(),
        customerId,
        product,
        price,
        date,
        status,
      });

      return response.status(201).json();
    } catch (error) {
      next(error);
    }
  }

  async index(request: Request, response: Response, next: NextFunction) {
    try {
      const purchases = await knex("purchases")
        .select("id", "customerId", "product", "price", "date", "status")
        .orderBy("purchases.date", "desc");

      return response.json(purchases);
    } catch (error) {
      next(error);
    }
  }

  async showByCustomer(
    request: Request,
    response: Response,
    next: NextFunction,
  ) {
    try {
      const { customerId } = request.params;

      const customer = await knex("customers")
        .where({ id: customerId })
        .first();

      if (!customer) {
        throw new AppError("Customer not found", 404);
      }

      const purchases = await knex("purchases")
        .select("id", "customerId", "product", "price", "date", "status")
        .where({ customerId })
        .orderBy("date", "desc");

      return response.json(purchases);
    } catch (error) {
      next(error);
    }
  }
}

export { PurchasesController };
