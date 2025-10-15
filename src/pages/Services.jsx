import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const ServiceCard = ({ id, imgUrl, name, description, amount, duration }) => {
  return (
    <div className="bg-white/80 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
      <div className="relative">
        <img
          src={imgUrl}
          alt={name}
          className="w-full h-96 object-cover transition-all duration-300"
        />
        <div className="absolute top-4 right-4 bg-black/70 text-white px-4 py-2 rounded-full">
          ${amount}
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-2xl font-bold text-gray-800 mb-3">{name}</h3>
        <p className="text-gray-600 mb-4">{description}</p>
      </div>
      <Link 
        to="/booking" 
        state={{ id, name, amount }}  // Pass the service details
        className="block text-center bg-black text-pink-500 hover:bg-white border-2 border-pink-500 py-2 px-4 rounded-full transition-all duration-300"
      >
        Book Now
      </Link>
    </div>
  );
};

const Services = () => {
  const [services, setServices] = useState([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const getServices = async () => {
    try {
      setIsLoading(true);
      const response = await fetch("http://localhost:3000/api/services/allservices");
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      const data = await response.json();
      console.log("Fetched services:", data);
      setServices(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error(error.message);
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getServices();
  }, []);

  // Filter services based on the search term
  const filteredServices = services.filter((service) =>
    service.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Our Services</h1>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Discover our range of premium beauty services designed to enhance your natural beauty and provide you with a luxurious, relaxing experience.
          </p>
          {/* Search Input */}
          <div className="max-w-lg mx-auto">
            <input
              type="text"
              placeholder="Search for services..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full border border-gray-300 rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {isLoading ? (
            <p>Please wait...</p>
          ) : error ? (
            <p>{error}</p>
          ) : filteredServices.length > 0 ? (
            filteredServices.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))
          ) : (
            <p>No services available.</p>
          )}
        </div>

        <div className="mt-16 text-center">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Ready to Experience Luxury?</h2>
          <p className="text-gray-600 mb-8">
            Book your appointment today and let our expert team take care of you.
          </p>
          <Link
            to="/booking"
            className="inline-block bg-pink-500 text-white hover:bg-pink-600 py-3 px-8 rounded-full transition-all duration-300"
          >
            Schedule Your Visit
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Services;
