import { Router } from "express";
import * as saleController from "../controllers/sale.controller";
import { authenticate } from "../middleware/auth.middleware";

const router = Router();

router.post(
  "/",
  authenticate,
  saleController.createSale
);

router.get(
  "/",
  authenticate,
  saleController.getSales
);

router.get(
  "/:id",
  authenticate,
  saleController.getSaleById
);

router.delete(
  "/:id",
  authenticate,
  saleController.deleteSale
);

export default router;