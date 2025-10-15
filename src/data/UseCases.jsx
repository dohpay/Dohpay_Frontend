import chef from "../assets/chef.jpg";
import club from "../assets/club.jpg";
import cinemas from "../assets/cinemas.jpg";
import supermarkets from "../assets/supermarkets.jpg";
import sports from "../assets/sports.jpg";
import bars from "../assets/bars.jpg";

const UseCases = [
  {
    icon: <img src={bars} alt="Bars and Pubs" className="w-full" />,
    title: "Bars and Pubs",
    description:
      "Perfect for high-volume establishments requiring consistent quality and reduced wait times.",
  },
  {
    icon: <img src={chef} alt="Restaurants" className="w-full" />,
    title: "Restaurants",
    description:
      "Enhance dining experience with automated beer service that complements your culinary offerings.",
  },
  {
    icon: <img src={club} alt="Night Clubs" className="w-full" />,
    title: "Night Clubs",
    description:
      "Handle peak-hour demands with automated systems that keep the party going.",
    
  },

  {
    icon: <img src={cinemas} alt="Cinemas & Theaters" className="w-full" />,
    title: "Cinemas & Theaters",
    description:
      "Enhance the entertainment experience with convenient beverage service",
    
  },
  {
    icon: <img src={sports} alt="Sports Complexes & Stadiums" className="w-full" />,
    title: "Sports Complexes & Stadiums",
    description:
      "Serve large crowds efficiently during sporting events and competitions.Serve large crowds efficiently during sporting events and competitions.",
    
  },
  {
    icon: <img src={supermarkets} alt="Supermarkets and Shopping Malls" className="w-full" />,
    title: "Supermarkets and Shopping Malls",
    description:
      "Expand beverage offerings with automated dispensing in grocery environments.",

  },
];

export default UseCases;
