import { Link, useLocation } from "react-router-dom";
import {
  FaHome,
  FaUsers,
  FaBoxOpen,
  FaShoppingCart,
  FaRobot,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

const Sidebar = () => {
  const location = useLocation();

  const menus = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <FaHome />,
    },
    {
      name: "Customers",
      path: "/customers",
      icon: <FaUsers />,
    },
    {
      name: "Products",
      path: "/products",
      icon: <FaBoxOpen />,
    },
    {
      name: "Sales",
      path: "/sales",
      icon: <FaShoppingCart />,
    },
    {
      name: "Nova AI",
      path: "/ai",
      icon: <FaRobot />,
    },
    {
      name: "Settings",
      path: "/settings",
      icon: <FaCog />,
    },
  ];

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <div className="w-72 bg-slate-950 text-white fixed h-screen shadow-2xl">

      <div className="p-6 border-b border-slate-800">

        <div className="flex items-center gap-3">

          <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center text-2xl font-bold">
            N
          </div>

          <div>

            <h1 className="text-2xl font-bold">
              NovaERP
            </h1>

            <p className="text-xs text-slate-400">
              Smart Business Platform
            </p>

          </div>

        </div>

      </div>

      <div className="mt-8">

        {menus.map((menu) => (

          <Link
            key={menu.path}
            to={menu.path}
            className={`mx-3 mb-2 flex items-center gap-4 rounded-xl px-5 py-4 transition-all duration-300 hover:bg-blue-600 hover:scale-[1.02]
            ${
              location.pathname === menu.path
                ? "bg-blue-600"
                : ""
            }`}
          >
            <span className="text-lg">
              {menu.icon}
            </span>

            {menu.name}

          </Link>

        ))}

      </div>

      <div className="absolute bottom-6 left-0 w-full px-3">

        <button
          onClick={logout}
          className="w-full rounded-xl bg-red-600 py-4 hover:bg-red-700 transition"
        >
          <div className="flex justify-center items-center gap-3">
            <FaSignOutAlt />
            Logout
          </div>
        </button>

      </div>

    </div>
  );
};
export default Sidebar;