import { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import sipjoint from "../assets/beer.jpg";
import {api} from "../data/api"

function Quote() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    businessType: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ Same style as Apply.jsx
    const endpoint = `${api}/quotes/createQuote`;

    fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })
      .then(async (res) => {
        if (!res.ok) {
          const errorText = await res.text();
          let message = errorText;
          try {
            const json = JSON.parse(errorText);
            if (json.error) message = json.error;
          } catch (_) {}
          throw new Error(message || "Failed to submit quote request");
        }
        return res.json();
      })
      .then(() => {
        toast.success("Quote request submitted successfully!", {
          position: "top-center",
          autoClose: 3000,
        });
        // Reset form
        setFormData({
          name: "",
          email: "",
          phone: "",
          businessType: "",
          message: "",
        });
      })
      .catch((err) => {
        toast.error(err.message || "Something went wrong.", {
          position: "top-center",
          autoClose: 4000,
        });
      });
  };

  return (
    <div className="min-h-screen bg-amber-50 flex items-center justify-center py-16 px-4 mt-20">
      <ToastContainer />
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 bg-white rounded-2xl shadow-lg p-8">
        {/* Left: Image */}
        <div className="flex items-center justify-center bg-amber-100 rounded-xl">
          <img
            src={sipjoint}
            alt="BABLAZ SIPJOINT"
            className="rounded-xl object-cover w-full h-full"
          />
        </div>

        {/* Right: Form */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Request a Custom Quote
          </h2>
          <p className="text-gray-600 mb-8">
            Show your interest in the BABLAZ SIPJOINT system by filling out the form below.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Type of Business
              </label>
              <select
                name="businessType"
                required
                value={formData.businessType}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500"
              >
                <option value="">Select a business type</option>
                <option>Restaurants</option>
                <option>Pubs</option>
                <option>Supermarkets</option>
                <option>Cinemas</option>
                <option>Nightclubs</option>
                <option>Sport Complexes</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Message (Optional)
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                placeholder="Tell us more about your requirements..."
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-amber-600 hover:bg-amber-700 text-white py-3 px-4 rounded-md font-semibold transition-colors"
            >
              Send Quote Request
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Quote;
