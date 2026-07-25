import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.routes";
import userRoutes from "./routes/user.routes";
import customerRoutes from "./routes/customer.routes";
import productRoutes from "./routes/product.routes";
import saleRoutes from "./routes/sale.routes";
import dashboardRoutes from "./routes/dashboard.routes";

const app = express();

// Middleware
app.use(cors());

app.use(express.json());

// Health Check
app.get("/", (_req, res) => {
  res.send("Mini ERP CRM Backend Running 🚀");
});

// API Routes
app.use("/api/auth", authRoutes);

app.use("/api/users", userRoutes);

app.use("/api/customers", customerRoutes);

app.use("/api/products", productRoutes);

app.use("/api/sales", saleRoutes);

app.use("/api/dashboard", dashboardRoutes);

export default app;