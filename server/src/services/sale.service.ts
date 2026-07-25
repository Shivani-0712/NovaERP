import prisma from "../config/prisma";

interface SaleItemInput {
  productId: number;
  quantity: number;
}

interface CreateSaleInput {
  customerId: number;
  items: SaleItemInput[];
}

export const createSale = async (data: CreateSaleInput) => {
  return await prisma.$transaction(async (tx) => {
    let total = 0;

    const saleItems = [];

    for (const item of data.items) {
      const product = await tx.product.findUnique({
        where: {
          id: item.productId,
        },
      });

      if (!product) {
        throw new Error(`Product ${item.productId} not found`);
      }

      if (product.stock < item.quantity) {
        throw new Error(
          `${product.name} has only ${product.stock} items in stock`
        );
      }

      total += product.price * item.quantity;

      saleItems.push({
        productId: product.id,
        quantity: item.quantity,
        price: product.price,
      });

      await tx.product.update({
        where: {
          id: product.id,
        },
        data: {
          stock: {
            decrement: item.quantity,
          },
        },
      });
    }

    const sale = await tx.sale.create({
      data: {
        customerId: data.customerId,
        total,
        items: {
          create: saleItems,
        },
      },
      include: {
        customer: true,
        items: {
          include: {
            product: true,
          },
        },
      },
    });

    return sale;
  });
};

export const getSales = async () => {
  return prisma.sale.findMany({
    include: {
      customer: true,
      items: {
        include: {
          product: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

export const getSaleById = async (id: number) => {
  return prisma.sale.findUnique({
    where: {
      id,
    },
    include: {
      customer: true,
      items: {
        include: {
          product: true,
        },
      },
    },
  });
};

export const deleteSale = async (id: number) => {
  return await prisma.$transaction(async (tx) => {
    const sale = await tx.sale.findUnique({
      where: { id },
      include: {
        items: true,
      },
    });

    if (!sale) {
      throw new Error("Sale not found");
    }

    for (const item of sale.items) {
      await tx.product.update({
        where: {
          id: item.productId,
        },
        data: {
          stock: {
            increment: item.quantity,
          },
        },
      });
    }

    await tx.saleItem.deleteMany({
      where: {
        saleId: id,
      },
    });

    return tx.sale.delete({
      where: {
        id,
      },
    });
  });
};