import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Loading from "../components/Loading";

import {
  ShoppingCart,
  IndianRupee,
  Package,
} from "lucide-react";

import {
  getSales,
  createSale,
  deleteSale,
} from "../services/sale.service";

import { getCustomers } from "../services/customer.service";
import { getProducts } from "../services/product.service";

import type { Sale } from "../types/Sale";
import type { Customer } from "../types/Customer";
import type { Product } from "../types/Product";

const Sales = () => {
  const [loading, setLoading] = useState(true);

  const [sales, setSales] = useState<Sale[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [products, setProducts] = useState<Product[]>([]);

  const [customerId, setCustomerId] = useState("");
  const [productId, setProductId] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const salesRes = await getSales();
      const customersRes = await getCustomers();
      const productsRes = await getProducts();

      setSales(salesRes.sales);
      setCustomers(customersRes.customers);
      setProducts(productsRes.products);
    } catch {
      toast.error("Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  const handleCreateSale = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    if (!customerId || !productId) {
      toast.error("Please select customer and product");
      return;
    }

    try {
      await createSale({
        customerId: Number(customerId),
        items: [
          {
            productId: Number(productId),
            quantity: Number(quantity),
          },
        ],
      });

      toast.success("Sale Created");

      setCustomerId("");
      setProductId("");
      setQuantity(1);

      loadData();
    } catch (error: any) {
      toast.error(
        error?.response?.data?.message ??
          "Failed to create sale"
      );
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Delete this sale?")) return;

    try {
      await deleteSale(id);

      toast.success("Sale Deleted");

      loadData();
    } catch (error: any) {
      toast.error(
        error?.response?.data?.message ??
          "Delete Failed"
      );
    }
  };

  const filteredSales = sales.filter((sale) =>
    sale.customer.name
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const totalRevenue = sales.reduce(
    (sum, sale) => sum + sale.total,
    0
  );

  const totalProductsSold = sales.reduce(
    (sum, sale) =>
      sum +
      sale.items.reduce(
        (itemSum, item) => itemSum + item.quantity,
        0
      ),
    0
  );

  if (loading) {
    return <Loading />;
  }

  return (
        <div className="space-y-8">

      {/* Header */}

      <div>

        <h1 className="text-4xl font-bold text-slate-800">
          Sales Management
        </h1>

        <p className="text-gray-500 mt-2">
          Create and manage customer sales.
        </p>

      </div>

      {/* Statistics */}

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-purple-600 rounded-2xl p-6 text-white shadow-xl">

          <div className="flex justify-between items-center">

            <div>

              <p>Total Orders</p>

              <h2 className="text-4xl font-bold mt-2">
                {sales.length}
              </h2>

            </div>

            <ShoppingCart size={40} />

          </div>

        </div>

        <div className="bg-green-600 rounded-2xl p-6 text-white shadow-xl">

          <div className="flex justify-between items-center">

            <div>

              <p>Total Revenue</p>

              <h2 className="text-4xl font-bold mt-2">
                ₹{totalRevenue.toLocaleString()}
              </h2>

            </div>

            <IndianRupee size={40} />

          </div>

        </div>

        <div className="bg-blue-600 rounded-2xl p-6 text-white shadow-xl">

          <div className="flex justify-between items-center">

            <div>

              <p>Products Sold</p>

              <h2 className="text-4xl font-bold mt-2">
                {totalProductsSold}
              </h2>

            </div>

            <Package size={40} />

          </div>

        </div>

      </div>

      {/* Search */}

      <input
        type="text"
        placeholder="🔍 Search by customer..."
        className="w-full border rounded-xl p-4 shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Create Sale */}

      <form
        onSubmit={handleCreateSale}
        className="bg-white rounded-2xl shadow-xl p-6 grid grid-cols-1 md:grid-cols-4 gap-5"
      >

        <select
          className="border rounded-xl p-3"
          value={customerId}
          onChange={(e) => setCustomerId(e.target.value)}
          required
        >

          <option value="">
            Select Customer
          </option>

          {customers.map((customer) => (

            <option
              key={customer.id}
              value={customer.id}
            >
              {customer.name}
            </option>

          ))}

        </select>

        <select
          className="border rounded-xl p-3"
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
          required
        >

          <option value="">
            Select Product
          </option>

          {products.map((product) => (

            <option
              key={product.id}
              value={product.id}
            >
              {product.name}
            </option>

          ))}

        </select>

        <input
          type="number"
          min={1}
          value={quantity}
          onChange={(e) =>
            setQuantity(Number(e.target.value))
          }
          className="border rounded-xl p-3"
        />

        <button
          className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold"
        >
          Create Sale
        </button>

      </form>

      {/* Sales Cards */}

<div className="grid lg:grid-cols-2 gap-6">

  {filteredSales.map((sale) => (

    <div
      key={sale.id}
      className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition duration-300"
    >

      <div className="flex justify-between items-center">

        <div>

          <h2 className="text-xl font-bold">
            {sale.customer.name}
          </h2>

          <p className="text-gray-500">
            Sale #{sale.id}
          </p>

        </div>

        <div className="text-right">

          <h2 className="text-2xl font-bold text-green-600">
            ₹{sale.total.toLocaleString()}
          </h2>

          <p className="text-sm text-gray-500">
            {new Date(sale.createdAt).toLocaleDateString()}
          </p>

        </div>

      </div>

      <div className="mt-6">

        <h3 className="font-semibold mb-3">
          Products Purchased
        </h3>

        {sale.items.map((item) => (

          <div
            key={item.id}
            className="flex justify-between border-b py-2"
          >

            <span>
              {item.product.name}
            </span>

            <span className="font-semibold">
              × {item.quantity}
            </span>

          </div>

        ))}

      </div>

      <button
        onClick={() => handleDelete(sale.id)}
        className="w-full mt-6 bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl transition"
      >
        Delete Sale
      </button>

    </div>

  ))}

  {filteredSales.length === 0 && (

    <div className="col-span-2 bg-white rounded-2xl shadow-lg p-10 text-center">

      <ShoppingCart
        size={60}
        className="mx-auto text-gray-400 mb-4"
      />

      <h2 className="text-2xl font-bold text-gray-500">
        No Sales Found
      </h2>

      <p className="text-gray-400 mt-2">
        Try another search or create your first sale.
      </p>

    </div>

  )}

</div>
      

    </div>
  );
};

export default Sales;