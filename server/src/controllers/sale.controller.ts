import { Request, Response } from "express";
import * as saleService from "../services/sale.service";

export const createSale = async (
  req: Request,
  res: Response
) => {
  try {
    const sale = await saleService.createSale(req.body);

    res.status(201).json({
      success: true,
      message: "Sale created successfully",
      sale,
    });
  } catch (error: any) {
    console.error(error);

    res.status(400).json({
      success: false,
      message: error.message || "Failed to create sale",
    });
  }
};

export const getSales = async (
  req: Request,
  res: Response
) => {
  try {
    const sales = await saleService.getSales();

    res.json({
      success: true,
      sales,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch sales",
    });
  }
};

export const getSaleById = async (
  req: Request,
  res: Response
) => {
  try {
    const sale = await saleService.getSaleById(
      Number(req.params.id)
    );

    if (!sale) {
      return res.status(404).json({
        success: false,
        message: "Sale not found",
      });
    }

    res.json({
      success: true,
      sale,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch sale",
    });
  }
};

export const deleteSale = async (
  req: Request,
  res: Response
) => {
  try {
    await saleService.deleteSale(
      Number(req.params.id)
    );

    res.json({
      success: true,
      message: "Sale deleted successfully",
    });
  } catch (error: any) {
    console.error(error);

    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};