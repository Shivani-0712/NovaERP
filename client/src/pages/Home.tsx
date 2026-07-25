import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage:
          "url('/background.jpg')",
      }}
    >
      <div className="bg-black/60 backdrop-blur-md p-12 rounded-3xl text-center text-white shadow-2xl w-[500px]">

        <img
          src="/logo.png"
          className="w-28 mx-auto mb-6"
        />

        <h1 className="text-5xl font-bold">
          NovaERP
        </h1>

        <p className="mt-4 text-gray-300">
          Smart Business Management Platform
        </p>

        <button
          onClick={() => navigate("/products")}
          className="w-full mt-10 bg-blue-600 hover:bg-blue-700 p-4 rounded-xl font-semibold"
        >
          Continue as User
        </button>

        <button
          onClick={() => navigate("/login")}
          className="w-full mt-5 bg-slate-800 hover:bg-slate-700 p-4 rounded-xl"
        >
          Admin Login
        </button>

      </div>
    </div>
  );
};

export default Home;