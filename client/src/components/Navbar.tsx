import {
  FaBell,
  FaMoon,
  FaSearch,
} from "react-icons/fa";

const Navbar = () => {
  return (
    <div className="bg-white h-20 shadow flex items-center justify-between px-8">

      <div className="relative">

        <FaSearch className="absolute left-4 top-4 text-gray-400" />

        <input
          placeholder="Search customers, products..."
          className="pl-12 pr-4 py-3 rounded-xl border w-96 outline-none"
        />

      </div>

      <div className="flex items-center gap-6">

        <button className="text-xl">
          <FaMoon />
        </button>

        <button className="text-xl relative">

          <FaBell />

          <span className="absolute -top-2 -right-2 bg-red-600 rounded-full w-4 h-4 text-[10px] flex items-center justify-center text-white">
            3
          </span>

        </button>

        <div className="flex items-center gap-3">

          <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
            A
          </div>

          <div>

            <p className="font-semibold">
              Admin
            </p>

            <p className="text-xs text-gray-500">
              Super Administrator
            </p>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Navbar;