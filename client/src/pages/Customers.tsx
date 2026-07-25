import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  UserCircle2,
  Mail,
  Phone,
  MapPin,
  Users,
} from "lucide-react";

import Loading from "../components/Loading";

import {
  getCustomers,
  createCustomer,
  updateCustomer,
  deleteCustomer,
} from "../services/customer.service";

import type { Customer } from "../types/Customer";

const Customers = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
  });

  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = async () => {
    try {
      const data = await getCustomers();

      setCustomers(data.customers);

      setLoading(false);
    } catch {
      toast.error("Failed to load customers");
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

    try {
      if (editingId) {
        await updateCustomer(editingId, form);

        toast.success("Customer Updated");

        setEditingId(null);
      } else {
        await createCustomer(form);

        toast.success("Customer Added");
      }

      setForm({
        name: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        state: "",
      });

      loadCustomers();
    } catch {
      toast.error("Operation Failed");
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Delete this customer?")) return;

    try {
      await deleteCustomer(id);

      toast.success("Customer Deleted");

      loadCustomers();
    } catch (error: any) {
      toast.error(
        error?.response?.data?.message ||
          "Delete failed"
      );
    }
  };

  const filteredCustomers = customers.filter(
    (customer) =>
      customer.name
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      customer.email
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      customer.phone.includes(search) ||
      customer.city
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="space-y-8">

      {/* Header */}

      <div>

        <h1 className="text-4xl font-bold text-slate-800">
          Customer Management
        </h1>

        <p className="text-gray-500 mt-2">
          Manage customer information and relationships.
        </p>

      </div>

      {/* Statistics */}

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-blue-600 rounded-2xl text-white p-6 shadow-xl">

          <div className="flex justify-between">

            <div>

              <p>Total Customers</p>

              <h2 className="text-4xl font-bold mt-2">
                {customers.length}
              </h2>

            </div>

            <Users size={40} />

          </div>

        </div>

      </div>

      {/* Search */}

      <input
        type="text"
        placeholder="🔍 Search Customer..."
        className="w-full border rounded-xl p-4 shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Form */}

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-xl p-6 grid grid-cols-3 gap-5"
      >

        <input
          name="name"
          placeholder="Customer Name"
          className="border rounded-xl p-3"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          name="email"
          placeholder="Email"
          className="border rounded-xl p-3"
          value={form.email}
          onChange={handleChange}
        />

        <input
          name="phone"
          placeholder="Phone"
          className="border rounded-xl p-3"
          value={form.phone}
          onChange={handleChange}
          required
        />

        <input
          name="address"
          placeholder="Address"
          className="border rounded-xl p-3"
          value={form.address}
          onChange={handleChange}
          required
        />

        <input
          name="city"
          placeholder="City"
          className="border rounded-xl p-3"
          value={form.city}
          onChange={handleChange}
        />

        <input
          name="state"
          placeholder="State"
          className="border rounded-xl p-3"
          value={form.state}
          onChange={handleChange}
        />

        <button className="col-span-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-4 font-semibold">

          {editingId
            ? "Update Customer"
            : "Add Customer"}

        </button>

      </form>

      {/* Customer Cards */}

      <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-6">

        {filteredCustomers.map((customer) => (

          <div
            key={customer.id}
            className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition duration-300"
          >

            <div className="flex items-center gap-4">

              <UserCircle2
                size={60}
                className="text-blue-600"
              />

              <div>

                <h2 className="text-xl font-bold">
                  {customer.name}
                </h2>

                <p className="text-gray-500">
                  Customer
                </p>

              </div>

            </div>

            <div className="mt-6 space-y-3">

              <div className="flex gap-2 items-center">

                <Mail
                  size={18}
                  className="text-blue-500"
                />

                <span>{customer.email}</span>

              </div>

              <div className="flex gap-2 items-center">

                <Phone
                  size={18}
                  className="text-green-500"
                />

                <span>{customer.phone}</span>

              </div>

              <div className="flex gap-2 items-center">

                <MapPin
                  size={18}
                  className="text-red-500"
                />

                <span>

                  {customer.city}, {customer.state}

                </span>

              </div>

            </div>

            <div className="flex gap-3 mt-6">

              <button
                onClick={() => {
                  setEditingId(customer.id);

                  setForm({
                    name: customer.name,
                    email: customer.email,
                    phone: customer.phone,
                    address: customer.address,
                    city: customer.city,
                    state: customer.state,
                  });
                }}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-2"
              >
                Edit
              </button>

              <button
                onClick={() =>
                  handleDelete(customer.id)
                }
                className="flex-1 bg-red-600 hover:bg-red-700 text-white rounded-xl py-2"
              >
                Delete
              </button>

            </div>

          </div>

        ))}

        {filteredCustomers.length === 0 && (

          <div className="col-span-3 bg-white rounded-2xl shadow-lg p-10 text-center">

            <h2 className="text-2xl font-bold text-gray-500">
              No Customers Found
            </h2>

            <p className="text-gray-400 mt-2">
              Try another search or add a customer.
            </p>

          </div>

        )}

      </div>

    </div>
  );
};

export default Customers;