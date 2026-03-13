import { Router } from "express";
import { purchasesRoutes } from "./purchases-routes.ts";
import { customersRoutes } from "./customers-routes.ts";

const routes = Router();
routes.use("/customers", customersRoutes);
routes.use("/purchases", purchasesRoutes);

export { routes };
