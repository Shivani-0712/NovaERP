import { useState } from "react";
import toast from "react-hot-toast";
import {
  Building2,
  User,
  Mail,
  Phone,
  Globe,
  Palette,
  Save,
} from "lucide-react";

const Settings = () => {
  const [settings, setSettings] = useState({
    companyName: "NovaERP Pvt Ltd",
    owner: "Admin",
    email: "admin@novaerp.com",
    phone: "+91 9876543210",
    website: "www.novaerp.com",
    address: "Hyderabad, India",
    currency: "INR (₹)",
    gst: "18%",
    theme: "Light",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setSettings({
      ...settings,
      [e.target.name]: e.target.value,
    });
  };

  const saveSettings = () => {
    toast.success("Settings Saved Successfully");
  };

  return (
    <div className="space-y-8">

      {/* Header */}

      <div>
        <h1 className="text-4xl font-bold text-slate-800">
          Company Settings
        </h1>

        <p className="text-gray-500 mt-2">
          Manage your ERP preferences and company profile.
        </p>
      </div>

      {/* Company Details */}

      <div className="bg-white rounded-2xl shadow-xl p-8">

        <div className="flex items-center gap-3 mb-8">

          <Building2
            size={30}
            className="text-blue-600"
          />

          <h2 className="text-2xl font-bold">
            Company Information
          </h2>

        </div>

        <div className="grid md:grid-cols-2 gap-6">

          <div>

            <label className="font-semibold">
              Company Name
            </label>

            <input
              name="companyName"
              value={settings.companyName}
              onChange={handleChange}
              className="w-full mt-2 border rounded-xl p-3"
            />

          </div>

          <div>

            <label className="font-semibold">
              Owner
            </label>

            <input
              name="owner"
              value={settings.owner}
              onChange={handleChange}
              className="w-full mt-2 border rounded-xl p-3"
            />

          </div>

          <div>

            <label className="font-semibold">
              Email
            </label>

            <input
              name="email"
              value={settings.email}
              onChange={handleChange}
              className="w-full mt-2 border rounded-xl p-3"
            />

          </div>

          <div>

            <label className="font-semibold">
              Phone
            </label>

            <input
              name="phone"
              value={settings.phone}
              onChange={handleChange}
              className="w-full mt-2 border rounded-xl p-3"
            />

          </div>

          <div>

            <label className="font-semibold">
              Website
            </label>

            <input
              name="website"
              value={settings.website}
              onChange={handleChange}
              className="w-full mt-2 border rounded-xl p-3"
            />

          </div>

          <div>

            <label className="font-semibold">
              Address
            </label>

            <input
              name="address"
              value={settings.address}
              onChange={handleChange}
              className="w-full mt-2 border rounded-xl p-3"
            />

          </div>

        </div>

      </div>

      {/* ERP Settings */}

      <div className="bg-white rounded-2xl shadow-xl p-8">

        <div className="flex items-center gap-3 mb-8">

          <Palette
            size={30}
            className="text-purple-600"
          />

          <h2 className="text-2xl font-bold">
            ERP Preferences
          </h2>

        </div>

        <div className="grid md:grid-cols-3 gap-6">

          <div>

            <label className="font-semibold">
              Currency
            </label>

            <select
              name="currency"
              value={settings.currency}
              onChange={handleChange}
              className="w-full mt-2 border rounded-xl p-3"
            >
              <option>INR (₹)</option>
              <option>USD ($)</option>
              <option>EUR (€)</option>
            </select>

          </div>

          <div>

            <label className="font-semibold">
              GST
            </label>

            <select
              name="gst"
              value={settings.gst}
              onChange={handleChange}
              className="w-full mt-2 border rounded-xl p-3"
            >
              <option>5%</option>
              <option>12%</option>
              <option>18%</option>
              <option>28%</option>
            </select>

          </div>

          <div>

            <label className="font-semibold">
              Theme
            </label>

            <select
              name="theme"
              value={settings.theme}
              onChange={handleChange}
              className="w-full mt-2 border rounded-xl p-3"
            >
              <option>Light</option>
              <option>Dark</option>
            </select>

          </div>

        </div>

      </div>

      {/* Admin Profile */}

      <div className="bg-white rounded-2xl shadow-xl p-8">

        <div className="flex items-center gap-3 mb-8">

          <User
            size={30}
            className="text-green-600"
          />

          <h2 className="text-2xl font-bold">
            Administrator
          </h2>

        </div>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-slate-100 rounded-xl p-6 text-center">

            <User
              size={45}
              className="mx-auto text-blue-600"
            />

            <h3 className="mt-4 font-bold">
              {settings.owner}
            </h3>

          </div>

          <div className="bg-slate-100 rounded-xl p-6 text-center">

            <Mail
              size={40}
              className="mx-auto text-green-600"
            />

            <p className="mt-4">
              {settings.email}
            </p>

          </div>

          <div className="bg-slate-100 rounded-xl p-6 text-center">

            <Phone
              size={40}
              className="mx-auto text-orange-600"
            />

            <p className="mt-4">
              {settings.phone}
            </p>

          </div>

        </div>

      </div>

      {/* Footer */}

      <div className="flex justify-end">

        <button
          onClick={saveSettings}
          className="flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold transition"
        >

          <Save size={22} />

          Save Settings

        </button>

      </div>

    </div>
  );
};

export default Settings;