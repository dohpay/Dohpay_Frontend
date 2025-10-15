import { FaLeaf } from "react-icons/fa";
import {FaBoltLightning,FaTemperatureEmpty, FaBook,FaRegHeart,FaWifi } from "react-icons/fa6";
import { TbDashboard } from "react-icons/tb";
import { GiValve } from "react-icons/gi";
import { CgSmartphoneChip } from "react-icons/cg";



const Components = [
    {
      icon: < CgSmartphoneChip className="w-8 h-8" />,
      name: 'Smart Control Unit',
      description:
        'Advanced microprocessor-based control system that manages all dispensing operations with precision timing and flow control.',
      specifications: [
        'ARM Cortex-M4 Processor',
        'Real-time OS',
        '256MB RAM',
        'Ethernet & WiFi connectivity',
      ],
    },
    {
      icon: <FaTemperatureEmpty className="w-8 h-8" />,
      name: 'Temperature Management System',
      description:
        'Precision cooling system with multiple temperature zones to maintain optimal beer temperature across different varieties.',
      specifications: [
        '±0.5°C accuracy',
        'Multi-zone cooling',
        'Energy efficient compressor',
        'Automatic defrost cycle',
      ],
    },
    {
      icon: <GiValve className="w-8 h-8" />,
      name: 'Flow Control Valves',
      description:
        'High-precision solenoid valves with flow sensors ensure accurate dispensing volumes and prevent waste.',
      specifications: [
        'Stainless steel construction',
        'Food-grade materials',
        '0.1ml accuracy',
        'Self-cleaning mechanism',
      ],
    },
    {
      icon: <FaBoltLightning className="w-8 h-8" />,
      name: 'Power Management',
      description:
        'Efficient power distribution system with backup capabilities and energy monitoring for optimal performance.',
      specifications: [
        '220V/110V compatibility',
        'UPS backup system',
        'Power monitoring',
        'Surge protection',
      ],
    },
    {
      icon: <TbDashboard className="w-8 h-8" />,
      name: 'Pressure Regulation',
      description:
        'Automated CO2 pressure management system maintains optimal carbonation levels for perfect beer quality.',
      specifications: [
        'Digital pressure sensors',
        'Automatic regulation',
        'CO2 monitoring',
        'Leak detection',
      ],
    },
    {
      icon: <FaWifi className="w-8 h-8" />,
      name: 'IoT Connectivity',
      description:
        'Cloud-connected system enables remote monitoring, diagnostics, and over-the-air updates for seamless operation.',
      specifications: [
        '4G/WiFi connectivity',
        'Cloud dashboard',
        'Remote diagnostics',
        'OTA updates',
      ],
    },
  ];
   export default Components