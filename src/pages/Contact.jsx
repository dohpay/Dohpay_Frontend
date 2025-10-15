import React, { useState } from "react";
import { MdOutlineLocationOn, MdEmail } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import { toast } from "react-toastify";
import { api } from "../data/api.js";
function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`${api}/contacts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Failed to send message");

      toast.success("Message received! We'll get back to you shortly.");
      setFormData({ name: "", email: "", message: "" });
    } catch (err) {
      console.error(err);
      toast.error("Could not send message. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Page Title */}
        <div className="text-center mt-20 sm:mb-14 ">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Contact Us
          </h1>
          <p className="text-base sm:text-lg text-gray-600">
            We’d love to hear from you—reach out anytime.
          </p>
        </div>

        {/* Contact Info + Form */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {/* Left: Contact Info */}
          <div className="bg-pink-100/60 p-6 sm:p-8 rounded-xl shadow-lg">
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              Get In Touch
            </h3>
            <p className="text-gray-700 mb-6 sm:mb-8">
              Communicate with us through any of the contacts below:
            </p>

            <div className="space-y-6">
              <ContactItem
                icon={<MdEmail className="text-white text-2xl" />}
                title="Email Address"
                content="dohpaysolutions@gmail.com"
              />

              <ContactItem
                icon={<FaPhoneAlt className="text-white text-2xl" />}
                title="Phone Number"
                content={
                  <>
                    <p className="text-md font-semibold">+254 796 325851</p>
                    <p className="text-md font-semibold">+254 795 569037</p>
                  </>
                }
              />

              <ContactItem
                icon={<MdOutlineLocationOn className="text-white text-2xl" />}
                title="Location"
                content={
                  <p>
                    Chandaria Business Incubation and Innovation Centre <br />
                    Kenya Drive, Nairobi, Kenya
                  </p>
                }
              />
            </div>
          </div>

          {/* Right: Message Form */}
          <div className="bg-amber-100 p-6 sm:p-8 rounded-xl shadow-lg">
            <h2 className="text-xl sm:text-2xl font-bold text-center mb-6">
              Send a Message
            </h2>
            <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
              <InputField
                label="Name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
              />
              <InputField
                label="Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
              />
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={4}
                  className="mt-1 w-full rounded-md border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-amber-500 text-white py-3 rounded-md font-medium hover:bg-amber-600 transition-colors disabled:opacity-50"
              >
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-12 sm:mt-16">
          <h2 className="text-center text-xl sm:text-2xl font-bold mb-6">
            Our Location
          </h2>
          <div className="h-64 sm:h-80 w-full rounded-xl shadow-lg overflow-hidden">
            <iframe
              className="w-full h-full max-w-full"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.969461672527!2d36.93609489999999!3d-1.1819156!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f3f74418122c5%3A0x2bd9a1158ccc560f!2sChandaria%20Business%20Incubation%20and%20Innovation%20Centre%2C%20Kenya%20Drive%2C%20Nairobi!5e0!3m2!1sen!2ske!4v1758104225390!5m2!1sen!2ske"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Map"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Reusable Subcomponents */
const ContactItem = ({ icon, title, content }) => (
  <div className="flex items-start gap-4">
    <div className="bg-amber-500/80 rounded-full p-3 flex items-center justify-center">
      {icon}
    </div>
    <div className="text-gray-700">
      <h4 className="font-semibold">{title}</h4>
      <div>{content}</div>
    </div>
  </div>
);

const InputField = ({ label, name, value, onChange, type = "text" }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700">{label}</label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      className="mt-1 w-full rounded-md border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500"
      required
    />
  </div>
);

export default Contact;
