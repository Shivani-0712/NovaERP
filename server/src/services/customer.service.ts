import prisma from "../config/prisma";

export const createCustomer = async (data: {
  name: string;
  email?: string;
  phone: string;
  address: string;
  city?: string;
  state?: string;
}) => {
  return prisma.customer.create({
    data,
  });
};

export const getCustomers = async () => {
  return prisma.customer.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });
};

export const getCustomerById = async (id: number) => {
  return prisma.customer.findUnique({
    where: { id },
  });
};

export const updateCustomer = async (
  id: number,
  data: {
    name?: string;
    email?: string;
    phone?: string;
    address?: string;
    city?: string;
    state?: string;
  }
) => {
  return prisma.customer.update({
    where: { id },
    data,
  });
};

export const deleteCustomer = async (id: number) => {
  return prisma.customer.delete({
    where: { id },
  });
};