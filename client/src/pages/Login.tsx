import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../services/auth.service";
import toast from "react-hot-toast";

const Login = () => {
  const navigate = useNavigate();

  const [role, setRole] = useState("admin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    if (role === "user") {
      toast.success("Opening User Portal...");
      navigate("/dashboard");
      return;
    }

    try {
      const data = await login(email, password);

      localStorage.setItem("token", data.token);

      toast.success("Welcome to Nexora ERP");

      navigate("/dashboard");
    } catch {
      toast.error("Invalid Credentials");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 flex items-center justify-center px-6">

      <div className="w-full max-w-6xl grid lg:grid-cols-2 bg-white/10 backdrop-blur-xl rounded-3xl overflow-hidden shadow-2xl">

        <div className="hidden lg:flex flex-col justify-center items-center p-12 text-white">

          <img
            src="/logo.png"
            className="w-36 mb-8"
          />

          <h1 className="text-5xl font-bold">
            Nexora ERP
          </h1>

          <p className="mt-6 text-xl text-blue-100 text-center">
            Enterprise Intelligence.
            Simplified.
          </p>

          <div className="mt-12 space-y-4 text-lg">

            <p>✔ Customer Management</p>

            <p>✔ Inventory Tracking</p>

            <p>✔ Sales Analytics</p>

            <p>✔ AI Ready Platform</p>

          </div>

        </div>

        <div className="bg-white p-12">

          <h2 className="text-4xl font-bold mb-3">
            Welcome Back
          </h2>

          <p className="text-gray-500 mb-8">
            Sign in to continue
          </p>

          <div className="flex gap-4 mb-6">

            <button
              onClick={() => setRole("admin")}
              className={`flex-1 p-3 rounded-xl ${
                role === "admin"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200"
              }`}
            >
              Admin
            </button>

            <button
              onClick={() => setRole("user")}
              className={`flex-1 p-3 rounded-xl ${
                role === "user"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200"
              }`}
            >
              User
            </button>

          </div>

          {role === "admin" && (
            <>
              <input
                className="w-full border rounded-xl p-4 mb-5"
                placeholder="Admin Email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
              />

              <input
                type="password"
                className="w-full border rounded-xl p-4 mb-5"
                placeholder="Password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
              />
            </>
          )}

          {role === "user" && (
            <div className="bg-blue-50 p-5 rounded-xl mb-5">

              <h3 className="font-bold">
                Demo User Portal
              </h3>

              <p className="text-sm text-gray-600 mt-2">
                Browse products and sales reports.
              </p>

            </div>
          )}

          <button
            onClick={handleLogin}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-xl text-lg font-semibold transition"
          >
            {role === "admin"
              ? "Admin Login"
              : "Continue as User"}
          </button>

        </div>

      </div>

    </div>
  );
};

export default Login;