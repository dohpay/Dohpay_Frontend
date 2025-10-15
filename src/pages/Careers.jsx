import React from "react";
import teamImg from "../assets/group.jpg"; 
import { Link } from "react-router-dom";
export default function Careers() {
  const positions = [
    {
      title: "Business Development & Market Research Intern",
      type: "Internship / Attachment",
      location: "Nairobi, Kenya",
      
    },
    {
      title: "Junior Automation & Product Development Intern (Mechanical/Electrical Focus)",
      type: "Internship / Attachment",
      location: "Nairobi, Kenya",
      
    },
    {
      title: "Digital Marketing & Content Creation Intern",
      type: "Internship / Attachment",
      location: "Remote / Hybrid",
      
    },
    {
      title: "Full-Stack Software Developer Intern",
      type: "Internship / Attachment",
      location: "Nairobi, Kenya / Remote",
      
    },
  ];

  return (
    <section className="bg-white text-gray-900 ">
      {/* Hero Section */}
      <div className="bg-white text-amber-900 py-16 text-center mt-20">
        <h1 className="text-5xl font-bold mb-2">Careers</h1>
        <p className="text-amber-700 font-semibold">Join the DohPay Solutions Team</p>
      </div>

      {/* Intro */}
      <div className="max-w-5xl mx-auto px-6 py-12 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
         Join the team driving innovation
        </h2>
        <p className="text-lg text-gray-700 max-w-3xl mx-auto">
          Our strength lies in a dynamic group of creators, engineers,
          and strategists. We love solving complex problems and delivering
          digital solutions that transform everyday experiences.
        </p>
      </div>

      {/* Team Image */}
     <div className="max-w-4xl mx-auto px-6">
  <img
    src={teamImg}
    alt="DohPay Team collaborating"
    className="rounded-xl shadow-md mb-16 object-cover w-full max-w-md mx-auto"
  />
</div>

      {/* Open Positions */}
      <div className="max-w-6xl mx-auto px-6 pb-20">
        <h3 className="text-3xl font-bold text-center mb-10">
          Currently Open Positions
        </h3>
        <div className="grid md:grid-cols-2 gap-8">
          {positions.map((role) => (
            <div
              key={role.title}
              className="bg-gray-50 border border-gray-200 rounded-lg p-6 shadow hover:shadow-lg transition-shadow"
            >
              <h4 className="text-xl font-semibold text-amber-800 mb-1">
                {role.title}
              </h4>
              <p className="text-sm text-gray-600 mb-3">{role.type}</p>
              <div className="flex items-center justify-between text-gray-700 text-sm">
                <span>📍 {role.location}</span>
              </div>
              <div className="mt-4 text-right">
                <Link
  to="/apply"
  className="inline-block bg-amber-500 text-white px-4 py-2 rounded-md font-medium hover:bg-amber-600 transition-colors"
>
  Apply Now
</Link>

              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Trusted By Section (optional) */}
      <div className="bg-gray-100 py-10 text-center">
        <p className="text-gray-500 text-sm">
          Trusted by innovators and partners across Kenya and beyond.
        </p>
      </div>
    </section>
  );
}
