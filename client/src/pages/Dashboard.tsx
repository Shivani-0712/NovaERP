import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Loading from "../components/Loading";
import { getDashboard } from "../services/dashboard.service";

import {
  Users,
  Package,
  ShoppingCart,
  IndianRupee,
  TrendingUp,
  AlertTriangle,
  ArrowUpRight,
  Bot,
} from "lucide-react";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface MonthlyRevenue {
  month: string;
  revenue: number;
}

interface RecentSale {
  id: number;
  total: number;
  createdAt: string;
  customer: {
    name: string;
  };
}

interface Product {
  id: number;
  name: string;
  category: string;
  stock: number;
  sold?: number;
}

interface DashboardData {
  customers: number;
  products: number;
  sales: number;
  revenue: number;

  todayRevenue: number;
  todaySales: number;

  monthlyRevenue: MonthlyRevenue[];

  recentSales: RecentSale[];

  lowStock: Product[];

  topProducts: Product[];
}

const Dashboard = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);

  const [dashboard, setDashboard] =
    useState<DashboardData | null>(null);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const data = await getDashboard();

      setDashboard(data);
    } catch (error) {
      console.error("Dashboard Error :", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loading />;
  }

  if (!dashboard) {
    return null;
  }

  const cards = [
    {
      title: "Customers",
      value: dashboard.customers,
      icon: <Users size={30} />,
      bg: "from-blue-500 to-blue-700",
    },
    {
      title: "Products",
      value: dashboard.products,
      icon: <Package size={30} />,
      bg: "from-green-500 to-green-700",
    },
    {
      title: "Orders",
      value: dashboard.sales,
      icon: <ShoppingCart size={30} />,
      bg: "from-purple-500 to-purple-700",
    },
    {
      title: "Revenue",
      value: `₹${dashboard.revenue.toLocaleString()}`,
      icon: <IndianRupee size={30} />,
      bg: "from-orange-500 to-red-500",
    },
  ];

  return (
    <div className="space-y-8">

      {/* Page Header */}

      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center">

        <div>

          <h1 className="text-4xl font-bold text-slate-800">
            Dashboard
          </h1>

          <p className="text-gray-500 mt-2">
            Welcome back 👋 Here's today's business overview.
          </p>

        </div>

        <div className="mt-6 lg:mt-0 bg-white rounded-2xl shadow-lg px-8 py-5">

          <p className="text-sm text-gray-500">
            Today's Revenue
          </p>

          <h2 className="text-3xl font-bold text-green-600 mt-1">
            ₹{dashboard.todayRevenue.toLocaleString()}
          </h2>

          <p className="text-xs text-gray-400 mt-2">
            Today's Orders : {dashboard.todaySales}
          </p>

        </div>

      </div>

      {/* KPI Cards */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        {cards.map((card) => (

          <div
            key={card.title}
            className={`bg-gradient-to-r ${card.bg}
            rounded-3xl
            p-6
            text-white
            shadow-xl
            hover:scale-105
            transition-all
            duration-300`}
          >

            <div className="flex justify-between items-center">

              <div>

                <p className="text-white/80">
                  {card.title}
                </p>

                <h2 className="text-4xl font-bold mt-3">
                  {card.value}
                </h2>

              </div>

              <div className="bg-white/20 rounded-2xl p-4">

                {card.icon}

              </div>

            </div>

          </div>

        ))}

      </div>

            {/* Top Section */}

      <div className="grid xl:grid-cols-3 gap-8">

        {/* Revenue Chart */}

        <div className="xl:col-span-2 bg-white rounded-3xl shadow-lg p-6">

          <div className="flex justify-between items-center mb-6">

            <div>

              <h2 className="text-2xl font-bold text-slate-800">
                Revenue Overview
              </h2>

              <p className="text-gray-500">
                Monthly Revenue Performance
              </p>

            </div>

            <TrendingUp
              className="text-green-600"
              size={26}
            />

          </div>

          <ResponsiveContainer width="100%" height={340}>

            <LineChart data={dashboard.monthlyRevenue}>

              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="month" />

              <YAxis />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#2563eb"
                strokeWidth={4}
                dot={{ r: 5 }}
              />

            </LineChart>

          </ResponsiveContainer>

        </div>

        {/* Top Products */}

        <div className="bg-white rounded-3xl shadow-lg p-6">

          <div className="flex justify-between items-center mb-6">

            <h2 className="text-2xl font-bold text-slate-800">
              Top Products
            </h2>

            <ArrowUpRight className="text-blue-600" />

          </div>

          {dashboard.topProducts.length === 0 ? (

            <div className="flex items-center justify-center h-64 text-gray-500">

              No sales available yet.

            </div>

          ) : (

            <div className="space-y-4">

              {dashboard.topProducts.map((product: any, index: number) => (

                <div
                  key={product.id}
                  className="flex justify-between items-center border-b pb-4"
                >

                  <div className="flex items-center gap-3">

                    <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">

                      {index + 1}

                    </div>

                    <div>

                      <h3 className="font-semibold">
                        {product.name}
                      </h3>

                      <p className="text-sm text-gray-500">
                        Best Seller
                      </p>

                    </div>

                  </div>

                  <span className="font-bold text-blue-600">

                    {product.sold} Sold

                  </span>

                </div>

              ))}

            </div>

          )}

        </div>

      </div>

      {/* Low Stock */}

      <div className="bg-white rounded-3xl shadow-lg p-6">

        <div className="flex items-center gap-3 mb-6">

          <AlertTriangle
            className="text-red-600"
            size={28}
          />

          <h2 className="text-2xl font-bold text-slate-800">

            Low Stock Products

          </h2>

        </div>

        {dashboard.lowStock.length === 0 ? (

          <div className="bg-green-50 rounded-2xl p-8 text-center">

            <h3 className="text-2xl font-bold text-green-600">

              🎉 Inventory Healthy

            </h3>

            <p className="text-gray-500 mt-2">

              Every product has sufficient stock.

            </p>

          </div>

        ) : (

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead>

                <tr className="border-b">

                  <th className="text-left py-3">
                    Product
                  </th>

                  <th className="text-left">
                    Category
                  </th>

                  <th className="text-left">
                    Stock
                  </th>

                </tr>

              </thead>

              <tbody>

                {dashboard.lowStock.map((product: any) => (

                  <tr
                    key={product.id}
                    className="border-b hover:bg-gray-50"
                  >

                    <td className="py-4 font-semibold">

                      {product.name}

                    </td>

                    <td>

                      {product.category || "-"}

                    </td>

                    <td>

                      <span className="bg-red-100 text-red-600 px-4 py-2 rounded-full font-semibold">

                        {product.stock}

                      </span>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </div>

            {/* Recent Sales */}

      <div className="bg-white rounded-3xl shadow-lg p-6">

        <div className="flex justify-between items-center mb-6">

          <div>

            <h2 className="text-2xl font-bold text-slate-800">
              Recent Sales
            </h2>

            <p className="text-gray-500">
              Latest customer transactions
            </p>

          </div>

          <ShoppingCart
            className="text-purple-600"
            size={28}
          />

        </div>


        {
          dashboard.recentSales.length === 0 ? (

            <div className="text-center py-10 text-gray-500">

              No recent sales available.

            </div>

          ) : (

            <div className="overflow-x-auto">

              <table className="w-full">

                <thead>

                  <tr className="border-b">

                    <th className="text-left py-3">
                      Customer
                    </th>

                    <th className="text-left">
                      Amount
                    </th>

                    <th className="text-left">
                      Date
                    </th>

                  </tr>

                </thead>


                <tbody>


                  {
                    dashboard.recentSales.map(
                      (sale) => (

                      <tr
                        key={sale.id}
                        className="border-b hover:bg-gray-50"
                      >


                        <td className="py-4 font-semibold">

                          {sale.customer.name}

                        </td>


                        <td>

                          <span className="text-green-600 font-bold">

                            ₹{sale.total.toLocaleString()}

                          </span>

                        </td>


                        <td className="text-gray-500">

                          {
                            new Date(
                              sale.createdAt
                            ).toLocaleDateString()
                          }

                        </td>


                      </tr>

                    ))

                  }


                </tbody>


              </table>


            </div>

          )
        }


      </div>




      {/* Business Insights */}


      <div className="grid md:grid-cols-3 gap-6">


        <div
          className="
          bg-gradient-to-br
          from-indigo-500
          to-purple-600
          rounded-3xl
          p-6
          text-white
          shadow-xl
          "
        >

          <Bot size={35}/>


          <h3 className="text-xl font-bold mt-4">

            AI Business Insight

          </h3>


          <p className="mt-3 text-white/90">

            Your business dashboard is analyzing sales,
            inventory and customer patterns.

          </p>


          <button
            onClick={() => navigate("/ai")}
            className="
            mt-5
            bg-white
            text-purple-600
            px-5
            py-2
            rounded-xl
            font-semibold
            hover:scale-105
            transition
            "
          >

            Ask Nova AI

          </button>


        </div>

        <div
          className="
          bg-green-50
          rounded-3xl
          p-6
          shadow
          "
        >

          <TrendingUp
            className="text-green-600"
            size={35}
          />


          <h3 className="text-xl font-bold mt-4">

            Sales Growth

          </h3>


          <p className="text-gray-600 mt-3">

            Track your monthly revenue growth
            and improve business decisions.

          </p>


        </div>





        <div
          className="
          bg-orange-50
          rounded-3xl
          p-6
          shadow
          "
        >

          <AlertTriangle
            className="text-orange-600"
            size={35}
          />


          <h3 className="text-xl font-bold mt-4">

            Inventory Alert

          </h3>


          <p className="text-gray-600 mt-3">

            {
              dashboard.lowStock.length
            }
            products need restocking.

          </p>


        </div>



      </div>

      
      {/* Quick Actions */}


      <div className="bg-white rounded-3xl shadow-lg p-6">


        <h2 className="text-2xl font-bold text-slate-800 mb-6">

          Quick Actions

        </h2>



        <div className="grid md:grid-cols-4 gap-5">



          <button
            onClick={() => navigate("/products")}
            className="
            p-6
            rounded-2xl
            bg-blue-50
            hover:bg-blue-100
            transition
            text-left
            "
          >

            <Package
              className="text-blue-600"
              size={32}
            />

            <h3 className="font-bold mt-3">

              Add Product

            </h3>


            <p className="text-sm text-gray-500">

              Manage inventory

            </p>


          </button>





          <button
            onClick={() => navigate("/customers")}
            className="
            p-6
            rounded-2xl
            bg-green-50
            hover:bg-green-100
            transition
            text-left
            "
          >

            <Users
              className="text-green-600"
              size={32}
            />


            <h3 className="font-bold mt-3">

              Customers

            </h3>


            <p className="text-sm text-gray-500">

              View customer details

            </p>


          </button>





          <button
            onClick={() => navigate("/sales")}
            className="
            p-6
            rounded-2xl
            bg-purple-50
            hover:bg-purple-100
            transition
            text-left
            "
          >

            <ShoppingCart
              className="text-purple-600"
              size={32}
            />


            <h3 className="font-bold mt-3">

              New Sale

            </h3>


            <p className="text-sm text-gray-500">

              Create invoice

            </p>


          </button>





          <button
            onClick={() => navigate("/reports")}
            className="
            p-6
            rounded-2xl
            bg-orange-50
            hover:bg-orange-100
            transition
            text-left
            "
          >

            <TrendingUp
              className="text-orange-600"
              size={32}
            />


            <h3 className="font-bold mt-3">

              Reports

            </h3>


            <p className="text-sm text-gray-500">

              Business analytics

            </p>


          </button>



        </div>


      </div>



    </div>

  );
};


export default Dashboard;