import { Request, Response } from "express";
import * as customerService from "../services/customer.service";

export const createCustomer = async (req: Request, res: Response) => {
  try {
    const customer = await customerService.createCustomer(req.body);

    res.status(201).json({
      success: true,
      message: "Customer created successfully",
      customer,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

export const getCustomers = async (
  req: Request,
  res: Response
) => {
  try {
    const customers = await customerService.getCustomers();

    res.json({
      success: true,
      customers,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

export const getCustomerById = async (
  req: Request,
  res: Response
) => {
  try {
    const id = Number(req.params.id);

    const customer =
      await customerService.getCustomerById(id);

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found",
      });
    }

    res.json({
      success: true,
      customer,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

export const updateCustomer = async (
  req: Request,
  res: Response
) => {
  try {
    const id = Number(req.params.id);

    const customer =
      await customerService.updateCustomer(id, req.body);

    res.json({
      success: true,
      message: "Customer updated successfully",
      customer,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

export const deleteCustomer = async (
  req: Request,
  res: Response
) => {
  try {
    const id = Number(req.params.id);

    await customerService.deleteCustomer(id);

    return res.json({
      success: true,
      message: "Customer deleted successfully",
    });

  } catch (error: any) {
    console.error(error);

    if (error.code === "P2003") {
      return res.status(400).json({
        success: false,
        message:
          "Cannot delete customer because it has associated sales.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};