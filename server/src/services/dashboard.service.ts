import prisma from "../config/prisma";

export const getDashboardData = async () => {
  const customers = await prisma.customer.count();
  const products = await prisma.product.count();
  const sales = await prisma.sale.count();

  const revenueResult = await prisma.sale.aggregate({
    _sum: {
      total: true,
    },
  });

  const revenue = revenueResult._sum.total || 0;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const todaySales = await prisma.sale.count({
    where: {
      createdAt: {
        gte: today,
      },
    },
  });

  const todayRevenueResult = await prisma.sale.aggregate({
    where: {
      createdAt: {
        gte: today,
      },
    },
    _sum: {
      total: true,
    },
  });

  const todayRevenue = todayRevenueResult._sum.total || 0;

  const recentSales = await prisma.sale.findMany({
    take: 5,
    orderBy: {
      createdAt: "desc",
    },
    include: {
      customer: true,
    },
  });

  const lowStock = await prisma.product.findMany({
    where: {
      stock: {
        lt: 10,
      },
    },
    orderBy: {
      stock: "asc",
    },
  });

  const topProductsRaw = await prisma.saleItem.groupBy({
    by: ["productId"],
    _sum: {
      quantity: true,
    },
    orderBy: {
      _sum: {
        quantity: "desc",
      },
    },
    take: 5,
  });

  const topProducts = await Promise.all(
    topProductsRaw.map(async (item) => {
      const product = await prisma.product.findUnique({
        where: {
          id: item.productId,
        },
      });

      return {
        id: product?.id,
        name: product?.name,
        sold: item._sum.quantity || 0,
      };
    })
  );

  const monthlyRevenue = [
    { month: "Jan", revenue: 0 },
    { month: "Feb", revenue: 0 },
    { month: "Mar", revenue: 0 },
    { month: "Apr", revenue: 0 },
    { month: "May", revenue: 0 },
    { month: "Jun", revenue: 0 },
    { month: "Jul", revenue: 0 },
    { month: "Aug", revenue: 0 },
    { month: "Sep", revenue: 0 },
    { month: "Oct", revenue: 0 },
    { month: "Nov", revenue: 0 },
    { month: "Dec", revenue: 0 },
  ];

  const monthlySales = await prisma.sale.findMany({
    select: {
      total: true,
      createdAt: true,
    },
  });

  monthlySales.forEach((sale) => {
    const month = sale.createdAt.getMonth();
    monthlyRevenue[month].revenue += sale.total;
  });

  return {
    customers,
    products,
    sales,
    revenue,
    todayRevenue,
    todaySales,
    recentSales,
    lowStock,
    topProducts,
    monthlyRevenue,
  };
};