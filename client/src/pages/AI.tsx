import { useEffect, useRef, useState } from "react";
import api from "../services/api";
import {
  Bot,
  User,
  Send,
  Sparkles,
  Package,
  Users,
  ShoppingCart,
  IndianRupee,
  TrendingUp,
  AlertTriangle,
} from "lucide-react";

interface Message {
  sender: "user" | "ai";
  text: string;
}

const AI = () => {
  const [question, setQuestion] = useState("");

  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "ai",
      text:
        "👋 Welcome to Nova AI!\n\nI'm your intelligent ERP assistant.\n\nI can help you analyze sales, customers, products, revenue and inventory.",
    },
  ]);

  const [typing, setTyping] = useState(false);

  const [products, setProducts] = useState<any[]>([]);
  const [customers, setCustomers] = useState<any[]>([]);
  const [sales, setSales] = useState<any[]>([]);

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, typing]);

  const loadData = async () => {
    try {
      const productRes = await api.get("/products");
      const customerRes = await api.get("/customers");
      const salesRes = await api.get("/sales");

      setProducts(productRes.data.products);
      setCustomers(customerRes.data.customers);
      setSales(salesRes.data.sales);
    } catch (err) {
      console.log(err);
    }
  };

  const revenue = sales.reduce(
    (sum: number, sale: any) => sum + sale.total,
    0
  );

  const totalProductsSold = sales.reduce(
    (sum: number, sale: any) =>
      sum +
      sale.items.reduce(
        (s: number, item: any) =>
          s + item.quantity,
        0
      ),
    0
  );

  const lowStock = products.filter(
    (p) => p.stock < 10
  );

  const suggestionQuestions = [
    "Business Summary",
    "Total Revenue",
    "Low Stock",
    "Most Expensive Product",
    "Customer Count",
    "Product Count",
    "Sales Count",
    "Top Selling Product",
  ];

  const askAI = async (customQuestion?: string) => {
    const userQuestion = customQuestion || question;

    if (!userQuestion.trim()) return;

    setMessages((prev) => [
      ...prev,
      {
        sender: "user",
        text: userQuestion,
      },
    ]);

    setTyping(true);

    setQuestion("");

    setTimeout(() => {

      const q = userQuestion.toLowerCase();

      let reply = "";

            // Greetings
      if (
        q.includes("hello") ||
        q.includes("hi") ||
        q.includes("hey")
      ) {
        reply =
          "👋 Hello! I'm Nova AI.\n\nHow can I help you today?";
      }

      // Business Summary
      else if (q.includes("summary")) {
        reply =
          `📊 Business Summary\n\n` +
          `👥 Customers : ${customers.length}\n` +
          `📦 Products : ${products.length}\n` +
          `🛒 Sales : ${sales.length}\n` +
          `💰 Revenue : ₹${revenue.toLocaleString()}\n` +
          `📈 Products Sold : ${totalProductsSold}`;
      }

      // Revenue
      else if (
        q.includes("revenue") ||
        q.includes("income") ||
        q.includes("earnings")
      ) {
        reply =
          `💰 Total Revenue\n\n` +
          `₹${revenue.toLocaleString()}\n\n` +
          `Generated from ${sales.length} sales.`;
      }

      // Customer Count
      else if (
        q.includes("customer count") ||
        q.includes("how many customers") ||
        q.includes("customers")
      ) {
        reply =
          `👥 Total Customers\n\n` +
          `${customers.length} customers are registered.`;
      }

      // Product Count
      else if (
        q.includes("product count") ||
        q.includes("how many products")
      ) {
        reply =
          `📦 Total Products\n\n` +
          `${products.length} products available.`;
      }

      // Sales Count
      else if (
        q.includes("sales count") ||
        q.includes("how many sales")
      ) {
        reply =
          `🛒 Total Sales\n\n` +
          `${sales.length} completed sales.`;
      }

      // Low Stock
      else if (
        q.includes("low stock") ||
        q.includes("inventory")
      ) {
        if (lowStock.length === 0) {
          reply =
            "✅ Great!\n\nAll products have sufficient stock.";
        } else {
          reply =
            "⚠️ Low Stock Products\n\n" +
            lowStock
              .map(
                (p) =>
                  `• ${p.name} (${p.stock} units)`
              )
              .join("\n");
        }
      }

      // Highest Price Product
      else if (
        q.includes("highest") ||
        q.includes("expensive")
      ) {
        if (products.length === 0) {
          reply = "No products available.";
        } else {
          const expensive = [...products].sort(
            (a, b) => b.price - a.price
          )[0];

          reply =
            `💎 Most Expensive Product\n\n` +
            `${expensive.name}\n\n` +
            `Category : ${expensive.category}\n` +
            `Price : ₹${expensive.price.toLocaleString()}`;
        }
      }

      // Product Search
      else if (q.startsWith("product ")) {
        const keyword = q.replace("product ", "");

        const found = products.find((p) =>
          p.name.toLowerCase().includes(keyword)
        );

        if (found) {
          reply =
            `📦 Product Details\n\n` +
            `Name : ${found.name}\n` +
            `Category : ${found.category}\n` +
            `Price : ₹${found.price}\n` +
            `Stock : ${found.stock}\n` +
            `SKU : ${found.sku}`;
        } else {
          reply = "❌ Product not found.";
        }
      }

      // Customer Search
      else if (q.startsWith("customer ")) {
        const keyword = q.replace("customer ", "");

        const found = customers.find((c) =>
          c.name.toLowerCase().includes(keyword)
        );

        if (found) {
          reply =
            `👤 Customer Details\n\n` +
            `Name : ${found.name}\n` +
            `Email : ${found.email}\n` +
            `Phone : ${found.phone}`;
        } else {
          reply = "❌ Customer not found.";
        }
      }

      // Top Selling Product
      else if (
        q.includes("top selling") ||
        q.includes("best selling")
      ) {
        const counts: Record<string, number> = {};

        sales.forEach((sale: any) => {
          sale.items.forEach((item: any) => {
            counts[item.product.name] =
              (counts[item.product.name] || 0) +
              item.quantity;
          });
        });

        const top = Object.entries(counts).sort(
          (a, b) => b[1] - a[1]
        )[0];

        if (!top) {
          reply = "No sales available.";
        } else {
          reply =
            `🏆 Best Selling Product\n\n` +
            `${top[0]}\n\nSold ${top[1]} units.`;
        }
      }

      // Default
      else {
        reply =
          "🤖 I can help you with:\n\n" +
          "• Business Summary\n" +
          "• Revenue\n" +
          "• Customer Count\n" +
          "• Product Count\n" +
          "• Sales Count\n" +
          "• Low Stock\n" +
          "• Product Search\n" +
          "• Customer Search\n" +
          "• Best Selling Product";
      }

      setTyping(false);

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: reply,
        },
      ]);

    }, 900);

      };

  return (
    <div className="max-w-6xl mx-auto">

      {/* Header */}

      <div className="bg-gradient-to-r from-blue-700 to-indigo-700 rounded-3xl shadow-xl p-8 text-white mb-8">

        <div className="flex items-center gap-5">

          <div className="bg-white/20 p-5 rounded-2xl">
            <Bot size={45} />
          </div>

          <div>

            <h1 className="text-4xl font-bold">
              Nova AI Assistant
            </h1>

            <p className="text-blue-100 mt-2">
              Intelligent ERP Assistant for Products, Customers,
              Sales & Business Analytics
            </p>

          </div>

        </div>

      </div>

      {/* Quick Suggestions */}

      <div className="flex flex-wrap gap-3 mb-6">

        {suggestionQuestions.map((item) => (

          <button
            key={item}
            onClick={() => askAI(item)}
            className="flex items-center gap-2 bg-white shadow-md hover:shadow-lg border rounded-full px-5 py-3 hover:bg-blue-600 hover:text-white transition"
          >
            <Sparkles size={16} />
            {item}
          </button>

        ))}

      </div>

      {/* Stats */}

      <div className="grid md:grid-cols-4 gap-5 mb-8">

        <div className="bg-white rounded-2xl shadow-lg p-5">
          <Users className="text-blue-600 mb-3" size={30} />
          <h3 className="text-3xl font-bold">{customers.length}</h3>
          <p className="text-gray-500">Customers</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-5">
          <Package className="text-green-600 mb-3" size={30} />
          <h3 className="text-3xl font-bold">{products.length}</h3>
          <p className="text-gray-500">Products</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-5">
          <ShoppingCart className="text-purple-600 mb-3" size={30} />
          <h3 className="text-3xl font-bold">{sales.length}</h3>
          <p className="text-gray-500">Sales</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-5">
          <IndianRupee className="text-orange-600 mb-3" size={30} />
          <h3 className="text-3xl font-bold">
            ₹{revenue.toLocaleString()}
          </h3>
          <p className="text-gray-500">Revenue</p>
        </div>

      </div>

      {/* Chat */}

      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">

        <div className="h-[600px] overflow-y-auto p-8 space-y-6 bg-slate-50">

          {messages.map((msg, index) => (

            <div
              key={index}
              className={`flex ${
                msg.sender === "user"
                  ? "justify-end"
                  : "justify-start"
              }`}
            >

              <div
                className={`flex gap-4 max-w-3xl ${
                  msg.sender === "user"
                    ? "flex-row-reverse"
                    : ""
                }`}
              >

                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    msg.sender === "user"
                      ? "bg-blue-600 text-white"
                      : "bg-indigo-600 text-white"
                  }`}
                >
                  {msg.sender === "user" ? (
                    <User size={22} />
                  ) : (
                    <Bot size={22} />
                  )}
                </div>

                <div
                  className={`rounded-2xl px-6 py-4 whitespace-pre-line shadow ${
                    msg.sender === "user"
                      ? "bg-blue-600 text-white"
                      : "bg-white"
                  }`}
                >
                  {msg.text}
                </div>

              </div>

            </div>

          ))}

          {typing && (

            <div className="flex gap-4">

              <div className="w-12 h-12 rounded-full bg-indigo-600 text-white flex items-center justify-center">
                <Bot size={22} />
              </div>

              <div className="bg-white rounded-2xl px-6 py-4 shadow">
                <div className="flex gap-2">
                  <span className="animate-bounce">•</span>
                  <span
                    className="animate-bounce"
                    style={{ animationDelay: ".2s" }}
                  >
                    •
                  </span>
                  <span
                    className="animate-bounce"
                    style={{ animationDelay: ".4s" }}
                  >
                    •
                  </span>
                </div>
              </div>

            </div>

          )}

          <div ref={chatEndRef}></div>

        </div>

        {/* Input */}

        <div className="border-t bg-white p-6 flex gap-4">

          <input
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                askAI();
              }
            }}
            placeholder="Ask Nova AI anything..."
            className="flex-1 border rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-blue-600"
          />

          <button
            onClick={() => askAI()}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 rounded-2xl flex items-center gap-3 transition"
          >
            <Send size={18} />
            Send
          </button>

        </div>

      </div>

    </div>
  );
};

export default AI;
