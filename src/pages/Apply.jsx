import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { api } from "../data/api";
function Apply() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    position: "",
    coverLetter: null,
    resume: null,
  });

  const positions = [
    "Business Development & Market Research Intern",
    "Junior Automation & Product Development Intern",
    "Digital Marketing & Content Creation Intern",
    "Full Stack Software Developer Intern",
  ];

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const endpoint =` ${api}/apply`;
    const payload = new FormData();
    Object.entries(formData).forEach(([key, val]) => {
      if (val) payload.append(key, val);
    });

    fetch(endpoint, {
      method: "POST",
      body: payload,
    })
      .then(async (res) => {
        if (!res.ok) {
          const errorText = await res.text();
          let message = errorText;
          try {
            const json = JSON.parse(errorText);
            if (json.message) message = json.message;
          } catch (_) {}

          if (res.status === 409) {
            toast.error(
              message || "You have already applied for this position.",
              {
                position: "top-center",
                autoClose: 4000,
              }
            );
          } else {
            toast.error(message || "There was a problem submitting your application.", {
              position: "top-center",
              autoClose: 4000,
            });
          }
          return;
        }

        // ✅ Show success toast
        toast.success("Application submitted successfully!", {
          position: "top-center",
          autoClose: 3000,
        });

        // ✅ Refresh the page after 3.5s (enough time to see the toast)
        setTimeout(() => {
          window.location.reload();
        }, 3500);
      })
      .catch((err) => {
        console.error(err);
        toast.error("There was a problem submitting your application.", {
          position: "top-center",
          autoClose: 4000,
        });
      });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
      <ToastContainer />

      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-900">
          Apply to Dohpay Solutions
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Full Name */}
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

          {/* Email */}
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

          {/* Position */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Position
            </label>
            <select
              name="position"
              required
              value={formData.position}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500"
            >
              <option value="">Select a position</option>
              {positions.map((pos) => (
                <option key={pos} value={pos}>
                  {pos}
                </option>
              ))}
            </select>
          </div>

          {/* Cover Letter */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Upload Cover Letter (PDF/DOC)
            </label>
            <input
              type="file"
              name="coverLetter"
              accept=".pdf,.doc,.docx"
              required
              onChange={handleChange}
              className="mt-1 block w-full text-gray-700"
            />
          </div>

          {/* Resume */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Upload Resume (PDF/DOC)
            </label>
            <input
              type="file"
              name="resume"
              accept=".pdf,.doc,.docx"
              required
              onChange={handleChange}
              className="mt-1 block w-full text-gray-700"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-amber-600 text-white py-3 px-4 rounded-md font-semibold hover:bg-amber-700 transition-colors"
          >
            Submit Application
          </button>
        </form>
      </div>
    </div>
  );
}

export default Apply;
