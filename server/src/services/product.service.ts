import prisma from "../config/prisma";

export const createProduct = async (data: {
  name: string;
  sku: string;
  description?: string;
  category?: string;
  price: number;
  stock: number;
}) => {
  return prisma.product.create({
    data,
  });
};

export const getProducts = async () => {
  return prisma.product.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });
};

export const getProductById = async (id: number) => {
  return prisma.product.findUnique({
    where: { id },
  });
};

export const updateProduct = async (
  id: number,
  data: {
    name?: string;
    sku?: string;
    description?: string;
    category?: string;
    price?: number;
    stock?: number;
  }
) => {
  return prisma.product.update({
    where: { id },
    data,
  });
};

export const deleteProduct = async (id: number) => {
  return prisma.product.delete({
    where: { id },
  });
};