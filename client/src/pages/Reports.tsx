import { useEffect, useState } from "react";
import {
  IndianRupee,
  Users,
  Package,
  ShoppingCart,
  TrendingUp,
} from "lucide-react";

import api from "../services/api";
import Loading from "../components/Loading";

const Reports = () => {
  const [loading, setLoading] = useState(true);

  const [stats, setStats] = useState({
    customers: 0,
    products: 0,
    sales: 0,
    revenue: 0,
  });

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
    try {
      const customers = await api.get("/customers");
      const products = await api.get("/products");
      const sales = await api.get("/sales");

      const revenue = sales.data.sales.reduce(
        (sum: number, sale: any) => sum + sale.total,
        0
      );

      setStats({
        customers: customers.data.customers.length,
        products: products.data.products.length,
        sales: sales.data.sales.length,
        revenue,
      });
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loading />;
  }

  const averageSale =
    stats.sales === 0
      ? 0
      : Math.round(stats.revenue / stats.sales);

  return (
    <div className="space-y-8">

      <div>
        <h1 className="text-4xl font-bold">
          Business Reports
        </h1>

        <p className="text-gray-500 mt-2">
          Overall ERP statistics and business performance.
        </p>
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">

        <div className="bg-blue-600 rounded-2xl text-white p-6 shadow-xl">
          <Users size={35} />
          <h2 className="text-3xl font-bold mt-4">
            {stats.customers}
          </h2>
          <p>Total Customers</p>
        </div>

        <div className="bg-green-600 rounded-2xl text-white p-6 shadow-xl">
          <Package size={35} />
          <h2 className="text-3xl font-bold mt-4">
            {stats.products}
          </h2>
          <p>Total Products</p>
        </div>

        <div className="bg-purple-600 rounded-2xl text-white p-6 shadow-xl">
          <ShoppingCart size={35} />
          <h2 className="text-3xl font-bold mt-4">
            {stats.sales}
          </h2>
          <p>Total Orders</p>
        </div>

        <div className="bg-orange-600 rounded-2xl text-white p-6 shadow-xl">
          <IndianRupee size={35} />
          <h2 className="text-3xl font-bold mt-4">
            ₹{stats.revenue.toLocaleString()}
          </h2>
          <p>Total Revenue</p>
        </div>

      </div>

      <div className="grid lg:grid-cols-2 gap-8">

        <div className="bg-white rounded-2xl shadow-xl p-8">

          <h2 className="text-2xl font-bold mb-6">
            Sales Summary
          </h2>

          <div className="space-y-5">

            <div className="flex justify-between border-b pb-3">
              <span>Total Sales</span>
              <span className="font-bold">
                {stats.sales}
              </span>
            </div>

            <div className="flex justify-between border-b pb-3">
              <span>Total Revenue</span>
              <span className="font-bold text-green-600">
                ₹{stats.revenue.toLocaleString()}
              </span>
            </div>

            <div className="flex justify-between">
              <span>Average Sale</span>
              <span className="font-bold">
                ₹{averageSale.toLocaleString()}
              </span>
            </div>

          </div>

        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">

          <h2 className="text-2xl font-bold mb-6">
            Business Health
          </h2>

          <div className="flex items-center gap-4">

            <TrendingUp
              size={70}
              className="text-green-600"
            />

            <div>

              <h3 className="text-3xl font-bold text-green-600">
                Excellent
              </h3>

              <p className="text-gray-500 mt-2">
                Customers, products and sales
                are successfully connected with
                your ERP database.
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Reports;