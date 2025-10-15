import { FaLeaf } from "react-icons/fa";
import { Link } from "react-router-dom";
import beer from "../assets/beer.jpg";
import beertech from "../assets/beertech.jpg";
import { FaArrowRightLong } from "react-icons/fa6";
import Objectives from "../data/Objectives.jsx";
import PricingPlans from "../data/Pricing.jsx";
import UseCases from "../data/UseCases.jsx";
import FeaturesCopy from "../data/Features copy.jsx";
import Components from "../data/Components.jsx";
import {FaBoltLightning } from "react-icons/fa6";


function Projects() {

  return (
    <div>
<section className="bg-yellow-50 mt-20 py-20">
  <div
    className="max-w-6xl mx-auto flex flex-col md:flex-row items-center
               justify-between px-4 md:px-12 lg:px-20 gap-24"
  >
    {/* Image side */}
    <div className="md:w-1/2 flex justify-center md:justify-start">
      <img
        src={beer}
        alt="banner"
        className="w-64 h-64 sm:w-80 sm:h-80 object-cover drop-shadow-xl rounded-full"
      />
    </div>

    {/* Text side */}
    <div className="md:w-1/2 text-center md:text-left">
      <h3 className="text-4xl md:text-3xl font-bold leading-tight text-amber-950">
       KENYA’S FIRST AUTOMATIC <br/> <span className="text-amber-600 text-4xl">BEER DISPENSOR</span>
      </h3>
      <p className="text-md  leading-tight mt-4">
       We're redefining the future of beer service with
intelligent technology that ensures every keg,
draught, and craft beer is served with perfect
precision and unparalleled quality.
      </p>
      
      <div className="mt-20 flex md:justify-end justify-center">
    <Link
      to="/getquote"
      className="inline-block bg-amber-400 text-white text-lg font-medium
                 px-6 py-2 rounded-md hover:bg-black hover:text-amber-400
                 transition-colors duration-300"
    >
      Get A Quote
    </Link>
  </div>
    </div>
  </div>
</section>




     <section id="features" className="py-20 bg-white">
           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
             {/* Heading */}
             <div className="text-center mb-16">
               <h2 className="text-4xl font-bold text-gray-900 mb-4">
                 Advanced Features & Objectives
               </h2>
               <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                 Our automated beer dispensing system combines cutting-edge technology with practical solutions
                 to revolutionize the beverage service industry.
               </p>
             </div>
     
             {/* Features grid */}
             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
               {FeaturesCopy.map((feature, index) => (
                <div
       key={index}
       className="group bg-gray-50 p-8 rounded-xl hover:shadow-lg transition-all duration-300 hover:-translate-y-2"
     >
       <div
         className="flex justify-center items-center mb-4 h-16 w-16 rounded-xl  bg-amber-400 text-white
                    group-hover:bg-white group-hover:text-black"
       >
         {feature.icon}
       </div>
       <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
       <p className="leading-relaxed">{feature.description}</p>
     </div>
     
               ))}
             </div>
     
             {/* Objectives section */}
             {/* <div className="bg-gradient-to-r from-amber-600 to-amber-700 rounded-2xl p-8 text-white">
               <div className="grid lg:grid-cols-2 gap-8 items-center">
                 <div>
                   <h3 className="text-3xl font-bold mb-6">Our Core Objectives</h3>
                   <ul className="space-y-4">
                     {Objectives.map((objective, index) => (
                       <li key={index} className="flex items-center space-x-3">
                         <div className="w-2 h-2 bg-white rounded-full"></div>
                         <span className="text-lg">{objective}</span>
                       </li>
                     ))}
                   </ul>
                 </div>
                 <div className="relative">
                   <img
                     src={beertech}
                     alt="Beer dispensing technology"
                     className="rounded-xl shadow-lg w-full h-64 object-cover"
                   />
                 </div>
               </div>
             </div> */}
           </div>
         </section>
    <section id="use-cases" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-amber-950 mb-4">
            Versatile Applications
          </h2>
          <p className="text-xl text-amber-900 max-w-3xl mx-auto">
            The BABLAZ SIP STATION adapts to diverse environments, bringing
            automated beer dispensing to various industries and expanding
              accessibility to untapped markets.
          </p>
        </div>

        {/* Use cases grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {UseCases.map((useCase, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:transform hover:-translate-y-1 overflow-hidden"
            >
              <div className="text-amber-600 mb-4 rounded-xl  overflow-hidden">{useCase.icon}</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {useCase.title}
              </h3>
              <p className="text-gray-600 text-md mb-4 leading-relaxed">
                {useCase.description}
              </p>
              {/* <div className="space-y-2">
                {useCase.benefits.map((benefit, benefitIndex) => (
                  <div key={benefitIndex} className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-amber-600 rounded-full"></div>
                    <span className="text-xs text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div> */}
            </div>
          ))}
        </div>

        {/* Mission box */}
   
      </div>
    </section>
   
<div className="bg-amber-50 py-16 px-4">
  {/* Card */}
  <div className="max-w-2xl mx-auto bg-amber-950 rounded-xl p-8 text-white shadow-lg">
    <div className="text-center">
      <h3 className="text-2xl font-bold mb-4">Custom Solutions Available</h3>
      <p className="text-lg text-gray-200">
        Need a tailored solution for your unique requirements? Our engineering team can design 
        custom configurations to meet specific operational needs and space constraints.
      </p>
    </div>
  </div>

  {/* Button */}
<div className="flex justify-center mt-8">
  <Link
    to="/getquote"
    className="bg-amber-600 hover:bg-amber-950 text-white px-8 py-3 rounded-md font-semibold shadow-md transition-colors duration-200"
  >
    Request Custom Quote
  </Link>
</div>

</div>

        
    </div>

  );
}

export default Projects;
