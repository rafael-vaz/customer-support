import { Router } from "express";
import { PurchasesController } from "@/controllers/purchases-controller.ts";

const purchasesRoutes = Router();
const purchasesController = new PurchasesController();

purchasesRoutes.post("/", purchasesController.create);
purchasesRoutes.get("/", purchasesController.index);
purchasesRoutes.get(
  "/customer/:customerId",
  purchasesController.showByCustomer,
);

export { purchasesRoutes };
