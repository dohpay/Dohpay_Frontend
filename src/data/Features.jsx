import { FaLeaf } from "react-icons/fa";
import {FaBoltLightning,FaTemperatureEmpty, FaBook,FaRegHeart } from "react-icons/fa6";
import { GoGear } from "react-icons/go"; 
 const Features = [
    {
      icon: <FaBoltLightning className="w-8 h-8" />,
      title: 'Automated Dispensing',
      description:
        'Fully automated beer dispensing system that operates with precision and consistency, eliminating human error and ensuring perfect pours every time.',
    },
    {
      icon: <FaTemperatureEmpty className="w-8 h-8" />,
      title: 'Temperature Control',
      description:
        'Advanced temperature management system maintains optimal beer temperature, preserving taste and quality while preventing flatness.',
    },
    {
      icon: <FaBook className="w-8 h-8" />,
      title: 'Record Keeping',
      description:
        'Comprehensive data logging and analytics system tracks dispensing patterns, inventory levels, and system performance metrics.',
    },
    {
      icon: <GoGear className="w-8 h-8" />,
      title: 'Electrical Integration',
      description:
        'Sophisticated electrical components ensure reliable operation with smart sensors, automated controls, and real-time monitoring.',
    },
    {
      icon: <FaLeaf className="w-8 h-8" />,
      title: 'Enhanced Hygiene',
      description:
        'Contactless operation and automated cleaning cycles maintain the highest hygiene standards, reducing contamination risks.',
    },
    {
      icon: <FaRegHeart className="w-8 h-8" />,
      title: 'Self-Service Ready',
      description:
        'User-friendly interface enables customers to serve themselves efficiently, reducing wait times and improving satisfaction.',
    },
  ];
  export default Features