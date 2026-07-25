import { useEffect, useMemo, useRef, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";

import Sidebar from "../components/Sidebar";

import {
  FaBell,
  FaSearch,
  FaChevronRight,
  FaAngleDown,
  FaUserCircle,
} from "react-icons/fa";

const notifications = [
  "Product stock running low.",
  "New customer registered.",
  "Today's sales updated.",
];

const MainLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const profileRef = useRef<HTMLDivElement>(null);
  const notificationRef = useRef<HTMLDivElement>(null);

  const user = JSON.parse(
    localStorage.getItem("user") || "{}"
  );

  const [loadingTime, setLoadingTime] = useState(new Date());

  const [search, setSearch] = useState("");

  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  const [showNotifications, setShowNotifications] =
    useState(false);

  const [showProfileMenu, setShowProfileMenu] =
    useState(false);

  const pathParts = location.pathname
    .split("/")
    .filter(Boolean);

  const pageTitle =
    pathParts[pathParts.length - 1]
      ?.replace("-", " ")
      .replace(/\b\w/g, (l) => l.toUpperCase()) ||
    "Dashboard";

  const breadcrumb = pathParts.map((item) =>
    item
      .replace("-", " ")
      .replace(/\b\w/g, (l) => l.toUpperCase())
  );

  const hour = loadingTime.getHours();

  const greeting =
    hour < 12
      ? "Good Morning"
      : hour < 18
      ? "Good Afternoon"
      : "Good Evening";

  const searchablePages = useMemo(
    () => [
      {
        name: "Dashboard",
        path: "/dashboard",
      },
      {
        name: "Customers",
        path: "/customers",
      },
      {
        name: "Products",
        path: "/products",
      },
      {
        name: "Sales",
        path: "/sales",
      },
      {
        name: "Settings",
        path: "/settings",
      },
      {
        name: "Nova AI",
        path: "/ai",
      },
    ],
    []
  );

  const filteredPages = search
    ? searchablePages.filter((item) =>
        item.name
          .toLowerCase()
          .includes(search.toLowerCase())
      )
    : [];

  useEffect(() => {
    const timer = setInterval(() => {
      setLoadingTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  useEffect(() => {
    const handleClickOutside = (
      e: MouseEvent
    ) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(
          e.target as Node
        )
      ) {
        setShowProfileMenu(false);
      }

      if (
        notificationRef.current &&
        !notificationRef.current.contains(
          e.target as Node
        )
      ) {
        setShowNotifications(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () =>
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
  }, []);

    return (
    <div
      className={`flex min-h-screen transition-colors duration-300 ${
        darkMode
          ? "bg-slate-900 text-white"
          : "bg-slate-100 text-slate-900"
      }`}
    >
      {/* Sidebar */}
      <Sidebar />

      {/* Main */}
      <div className="ml-72 flex-1">

        {/* Header */}

        <header
          className={`sticky top-0 z-50 h-20 flex justify-between items-center px-8 shadow-md border-b ${
            darkMode
              ? "bg-slate-800 border-slate-700"
              : "bg-white border-slate-200"
          }`}
        >
          {/* Left */}

          <div>

            {/* Breadcrumb */}

            <div className="flex items-center text-sm text-gray-500">

              <span>Dashboard</span>

              {breadcrumb.map((item, index) => (

                <div
                  key={index}
                  className="flex items-center"
                >

                  <FaChevronRight className="mx-2 text-xs" />

                  <span>{item}</span>

                </div>

              ))}

            </div>

            <h1 className="text-3xl font-bold mt-1">

              {pageTitle}

            </h1>

            <p className="text-gray-500 mt-1">

              {greeting},{" "}

              {user?.name || "Administrator"} 👋

            </p>

          </div>

          {/* Search */}

          <div className="relative hidden xl:block">

            <div
              className={`flex items-center rounded-xl px-5 py-3 w-[380px] ${
                darkMode
                  ? "bg-slate-700"
                  : "bg-slate-100"
              }`}
            >

              <FaSearch className="text-gray-400 mr-3" />

              <input
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                onKeyDown={(e) => {
                  if (
                    e.key === "Enter" &&
                    filteredPages.length > 0
                  ) {
                    navigate(filteredPages[0].path);
                    setSearch("");
                  }
                }}
                placeholder="Search pages..."
                className="bg-transparent outline-none w-full"
              />

            </div>

            {filteredPages.length > 0 && (

              <div className="absolute mt-2 w-full bg-white rounded-xl shadow-xl overflow-hidden z-50">

                {filteredPages.map((item) => (

                  <button
                    key={item.path}
                    onClick={() => {
                      navigate(item.path);
                      setSearch("");
                    }}
                    className="block w-full text-left px-5 py-3 hover:bg-blue-50"
                  >

                    {item.name}

                  </button>

                ))}

              </div>

            )}

          </div>

          {/* Right */}

          <div className="flex items-center gap-5">

            {/* Date */}

            <div className="text-right">

              <h3 className="font-semibold">

                {loadingTime.toLocaleDateString()}

              </h3>

              <p className="text-sm text-gray-500">

                {loadingTime.toLocaleTimeString()}

              </p>

            </div>

            {/* Dark Mode */}

            <button
              onClick={() =>
                setDarkMode(!darkMode)
              }
              className="bg-slate-100 rounded-full p-3 hover:bg-slate-200 transition"
            >

              {darkMode ? "☀️" : "🌙"}

            </button>

                        {/* Notifications */}

            <div
              className="relative"
              ref={notificationRef}
            >
              <button
                onClick={() =>
                  setShowNotifications(!showNotifications)
                }
                className="relative bg-slate-100 hover:bg-slate-200 rounded-full p-3 transition"
              >
                <FaBell size={20} />

                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {notifications.length}
                </span>
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-3 w-80 bg-white rounded-2xl shadow-xl border overflow-hidden z-50">

                  <div className="px-5 py-4 border-b font-bold">
                    Notifications
                  </div>

                  {notifications.map((note, index) => (
                    <div
                      key={index}
                      className="px-5 py-4 border-b last:border-none hover:bg-slate-50"
                    >
                      {note}
                    </div>
                  ))}

                </div>
              )}
            </div>

            {/* Profile */}

            <div
              className="relative"
              ref={profileRef}
            >
              <button
                onClick={() =>
                  setShowProfileMenu(!showProfileMenu)
                }
                className="flex items-center gap-3 bg-slate-100 rounded-xl px-4 py-2 hover:bg-slate-200 transition"
              >
                <FaUserCircle
                  size={42}
                  className="text-blue-600"
                />

                <div className="hidden lg:block text-left">
                  <h3 className="font-semibold">
                    {user?.name || "Administrator"}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {user?.role || "Super Administrator"}
                  </p>
                </div>

                <FaAngleDown />
              </button>

              {showProfileMenu && (
                <div className="absolute right-0 mt-3 w-60 bg-white rounded-2xl shadow-xl border overflow-hidden z-50">

                  <button
                    onClick={() => {
                      navigate("/dashboard");
                      setShowProfileMenu(false);
                    }}
                    className="block w-full text-left px-5 py-3 hover:bg-slate-100"
                  >
                    📊 Dashboard
                  </button>

                  <button
                    onClick={() => {
                      navigate("/settings");
                      setShowProfileMenu(false);
                    }}
                    className="block w-full text-left px-5 py-3 hover:bg-slate-100"
                  >
                    ⚙ Settings
                  </button>

                  <button
                    onClick={() => {
                      localStorage.clear();
                      navigate("/login");
                    }}
                    className="block w-full text-left px-5 py-3 text-red-600 hover:bg-red-50"
                  >
                    🚪 Logout
                  </button>

                </div>
              )}
            </div>

          </div>

        </header>

        {/* Page Content */}

        <main
          className={`p-8 min-h-[calc(100vh-80px)] ${
            darkMode
              ? "bg-slate-900 text-white"
              : "bg-slate-100 text-slate-900"
          }`}
        >
          <Outlet />
        </main>

      </div>

    </div>
  );
};

export default MainLayout;