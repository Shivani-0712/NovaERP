import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Loading from "../components/Loading";

import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../services/product.service";

import type { Product } from "../types/Product";

const Products = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const [editingId, setEditingId] = useState<number | null>(null);

  const [search, setSearch] = useState("");
  const [aiSearch, setAiSearch] = useState("");

  const [form, setForm] = useState({
    name: "",
    sku: "",
    description: "",
    category: "",
    price: "",
    stock: "",
  });

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const data = await getProducts();
      setProducts(data.products);
    } catch {
      toast.error("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    const payload = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
    };

    try {
      if (editingId) {
        await updateProduct(editingId, payload);
        toast.success("Product Updated");
        setEditingId(null);
      } else {
        await createProduct(payload);
        toast.success("Product Added");
      }

      setForm({
        name: "",
        sku: "",
        description: "",
        category: "",
        price: "",
        stock: "",
      });

      loadProducts();
    } catch {
      toast.error("Operation Failed");
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Delete this product?")) return;

    try {
      await deleteProduct(id);
      toast.success("Product Deleted");
      loadProducts();
    } catch {
      toast.error("Delete Failed");
    }
  };

  const query = (aiSearch || search).toLowerCase();

  const filteredProducts = products.filter((product) => {
    if (!query) return true;

    if (query.includes("low stock")) {
      return product.stock < 5;
    }

    if (query.includes("iphone")) {
      return product.name.toLowerCase().includes("iphone");
    }

    if (query.includes("laptop")) {
      return product.name.toLowerCase().includes("laptop");
    }

    if (query.includes("electronics")) {
      return (
        product.category.toLowerCase().includes("electronics") ||
        product.name.toLowerCase().includes("electronics")
      );
    }

    const priceMatch = query.match(/under\s*(\d+)/);

    if (priceMatch) {
      return product.price <= Number(priceMatch[1]);
    }

    return (
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      product.sku.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query)
    );
  });

  if (loading) {
    return <Loading />;
  }

    return (
    <div className="space-y-8">

      {/* Header */}

      <div>

        <h1 className="text-4xl font-bold text-slate-800">
          Product Management
        </h1>

        <p className="text-gray-500 mt-2">
          Manage inventory, pricing and stock with AI assistance.
        </p>

      </div>

      {/* Search */}

      <input
        type="text"
        placeholder="🔍 Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border rounded-xl p-4 shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
      />

      {/* AI Search */}

      <div className="bg-gradient-to-r from-indigo-600 to-blue-700 rounded-2xl p-6 text-white shadow-xl">

        <h2 className="text-2xl font-bold">
          🤖 AI Product Assistant
        </h2>

        <p className="mt-2 text-blue-100">
          Try asking:
          <br />
          • Low Stock
          <br />
          • Electronics
          <br />
          • Laptop
          <br />
          • iPhone
          <br />
          • Under 50000
        </p>

        <input
          value={aiSearch}
          onChange={(e) => setAiSearch(e.target.value)}
          placeholder="Ask AI to search products..."
          className="mt-5 w-full rounded-xl p-4 text-black"
        />

      </div>

      {/* Product Form */}

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-lg p-6 grid md:grid-cols-3 gap-5"
      >

        <input
          name="name"
          placeholder="Product Name"
          value={form.name}
          onChange={handleChange}
          className="border rounded-xl p-3"
          required
        />

        <input
          name="sku"
          placeholder="SKU"
          value={form.sku}
          onChange={handleChange}
          className="border rounded-xl p-3"
          required
        />

        <input
          name="category"
          placeholder="Category"
          value={form.category}
          onChange={handleChange}
          className="border rounded-xl p-3"
          required
        />

        <input
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          className="border rounded-xl p-3"
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
          className="border rounded-xl p-3"
          required
        />

        <input
          type="number"
          name="stock"
          placeholder="Stock"
          value={form.stock}
          onChange={handleChange}
          className="border rounded-xl p-3"
          required
        />

        <button
          className="md:col-span-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl p-4 font-semibold transition"
        >
          {editingId ? "Update Product" : "Add Product"}
        </button>

      </form>

      {/* Product Cards */}

      <div className="grid xl:grid-cols-3 lg:grid-cols-2 gap-8">
            {filteredProducts.map((product) => {
        const image =
          product.name.toLowerCase().includes("iphone")
            ? "/products/iphone.jpg"
            : product.name.toLowerCase().includes("laptop")
            ? "/products/laptop.jpg"
            : product.category.toLowerCase().includes("electronics")
            ? "/products/electronics.jpg"
            : "/products/default.jpg";

        return (
          <div
            key={product.id}
            className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-1 transition duration-300"
          >
            <img
              src={image}
              alt={product.name}
              className="w-full h-56 object-cover"
            />

            <div className="p-5">

              <div className="flex justify-between items-start">

                <div>

                  <h2 className="text-xl font-bold">
                    {product.name}
                  </h2>

                  <p className="text-sm text-gray-500 mt-1">
                    SKU : {product.sku}
                  </p>

                </div>

                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold">
                  {product.category}
                </span>

              </div>

              <p className="text-gray-500 mt-4 min-h-[60px]">
                {product.description}
              </p>

              <div className="flex justify-between items-center mt-5">

                <div>

                  <p className="text-gray-400 text-sm">
                    Price
                  </p>

                  <h3 className="text-2xl font-bold text-green-600">
                    ₹{product.price}
                  </h3>

                </div>

                <div className="text-right">

                  <p className="text-gray-400 text-sm">
                    Stock
                  </p>

                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      product.stock < 5
                        ? "bg-red-100 text-red-600"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {product.stock} Units
                  </span>

                </div>

              </div>

              <div className="flex gap-3 mt-6">

                <button
                  onClick={() => {
                    setEditingId(product.id);

                    setForm({
                      name: product.name,
                      sku: product.sku,
                      description: product.description,
                      category: product.category,
                      price: product.price.toString(),
                      stock: product.stock.toString(),
                    });

                    window.scrollTo({
                      top: 0,
                      behavior: "smooth",
                    });
                  }}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl transition"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(product.id)}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl transition"
                >
                  Delete
                </button>

              </div>

            </div>

          </div>
        );
      })}

      {filteredProducts.length === 0 && (
        <div className="col-span-full bg-white rounded-2xl shadow-lg p-10 text-center">

          <h2 className="text-2xl font-bold text-gray-500">
            No Products Found
          </h2>

          <p className="text-gray-400 mt-2">
            Try another search or add a new product.
          </p>

        </div>
      )}

      </div>

    </div>
  );
};

export default Products;