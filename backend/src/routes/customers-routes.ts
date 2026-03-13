import { Router } from "express";
import { CustomersController } from "@/controllers/customers-controller.ts";

const customersRoutes = Router();
const customersController = new CustomersController();

customersRoutes.post("/", customersController.create);
customersRoutes.get("/", customersController.index);
customersRoutes.get("/:id", customersController.show);

export { customersRoutes };
