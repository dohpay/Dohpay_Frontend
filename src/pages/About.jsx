// src/pages/About.jsx
import React from "react";
import { FaEye } from "react-icons/fa6";
import { GiBullseye } from "react-icons/gi";
import logo from "../assets/dohpaysolutions_cover2.jpeg";
import { TbBulb } from "react-icons/tb";
import { FaBalanceScale } from "react-icons/fa";
import { FaUsers } from "react-icons/fa";
import { FaLeaf } from "react-icons/fa";
import { FaUserCheck } from "react-icons/fa";
import { FaStar } from "react-icons/fa";
import { FaUserTie } from "react-icons/fa";
import {Team} from "../data/Team.jsx"


const About = () => {
  return (
    <main className="bg-white text-gray-800">
      {/* Hero / Intro */}
      <section className="bg-white text-black py-16 px-6 text-center">
        <div className="py-20 shadow">
          {/* Heading row */}
          <div className="flex justify-center items-center gap-3 mb-6  ">
            <h1 className="text-4xl md:text-5xl font-bold text-amber-700">
              About Us
            </h1>
           
          </div>

          {/* Paragraph */}
          <p className="max-w-3xl mx-auto text-lg md:text-xl text-amber-950">
            Dohpay Solutions is a specialized technology and service provider
            transforming the Kenyan alcohol industry. We design and deploy
            cutting-edge dispensing technology, data-driven intelligence, and
            smart engineering to help breweries, distributors, and hospitality
            venues achieve growth, efficiency, and an exceptional customer
            experience.
          </p>
        </div>
      </section>


        {/* Mission & Vision */}
      <section className="max-w-5xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 bg-amber-100 items-stretch">
        {/* Mission */}
        <div className="bg-white h-full flex flex-col justify-center p-8 rounded-md">
          <h2 className="text-3xl font-bold mb-4 text-amber-600 gap-5 flex items-center">
            Our Mission
            <GiBullseye className="fill-amber-600 text-4xl" />
          </h2>
          <p>
            To harness cutting-edge technology and innovative engineering to
            develop and implement sustainable solutions that address critical
            challenges, create lasting impact, and empower individuals and
            communities to thrive across Africa.
          </p>
        </div>

        {/* Vision */}
        <div className="bg-white h-full flex flex-col justify-center p-8 rounded-md">
          <h2 className="text-3xl font-bold mb-4 text-amber-800 gap-6 flex items-center">
            Our Vision
            <FaEye className="fill-amber-800 text-4xl" />
          </h2>
          <p>
            To be the leading force in Africa's sustainable development,
            empowering communities and fostering a technologically advanced,
            environmentally conscious, and economically vibrant continent.
          </p>
        </div>
      </section>


<section className="mt-16 px-6">
  <div className="max-w-4xl mx-auto text-center bg-amber-500 rounded-xl drop-shadow-2xl p-10">
    <h2 className="text-3xl font-bold text-amber-950 mb-8">
      Our Core Values
    </h2>

    <div className="grid grid-cols-2 md:grid-cols-3 gap-y-6 gap-x-4 ">
      <div className="flex items-center justify-center space-x-2">
        <TbBulb className="text-black text-xl" />
        <span className="text-lg font-medium text-amber-950">Innovation</span>
      </div>

      <div className="flex items-center justify-center space-x-2">
        <FaBalanceScale className="text-black text-xl" />
        <span className="text-lg font-medium text-amber-950">Integrity</span>
      </div>

      <div className="flex items-center justify-center space-x-2">
        <FaUserCheck className="text-black text-xl" />
        <span className="text-lg font-medium text-amber-950">Customer Centricity</span>
      </div>

      <div className="flex items-center justify-center space-x-2">
        <FaUsers className="text-black text-xl" />
        <span className="text-lg font-medium text-amber-950">Collaboration</span>
      </div>

      <div className="flex items-center justify-center space-x-2">
        <FaLeaf className="text-black text-xl" />
        <span className="text-lg font-medium text-amber-950">Sustainability</span>
      </div>

      <div className="flex items-center justify-center space-x-2">
        <FaStar className="text-black text-xl" />
        <span className="text-lg font-medium text-amber-950">Excellence</span>
      </div>
    </div>
  </div>
</section>



    

      {/* Leadership */}
      {/* <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
             <h2 className="text-3xl font-bold mb-6 text-amber-800 gap-4 flex items-center justify-center">
            <FaUserTie/>
            Our Leadership
            
          </h2>
          
         
          <p>
            Our leadership team brings together expertise in technology,
            engineering, and beverage operations. They share a passion for
            creating scalable solutions that blend innovation with real-world
            impact, ensuring that every Dohpay product—like our flagship Bablaz
            SipJoint platform—delivers measurable value to partners and
            communities.
          </p>
        </div>
      </section> */}

      {/* Team */}
     <section className="max-w-5xl mx-auto px-6 py-16">
      <h2 className="text-3xl font-bold mb-6 text-amber-800 text-center">
        Our Team
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {Team.map((member) => (
          <div
            key={member.id}
            className="bg-white rounded-lg shadow p-6 text-center"
          >
            <div className="w-24 h-24 mx-auto mb-4 bg-amber-300 rounded-full overflow-hidden">
              <img
                src={member.img}
                alt={member.name}
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="font-semibold text-xl">{member.name}</h3>
            <p className="text-sm text-gray-600">{member.role}</p>
          </div>
        ))}
      </div>
    </section>
    </main>
  );
};

export default About;
