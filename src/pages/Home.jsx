import bannerimg from "../assets/460beb05b0f96d79511b7ad23ba66540.jpg"
import { Link } from "react-router-dom";
import sipjoint from "../assets/sipjoint.jpg"
import ku from "../assets/ku.png"
import mazuri from "../assets/mazuri.jpg"
import chandaria from "../assets/chandaria.jpeg"
import klub from "../assets/klubwear.jpg"
import m1 from "../assets/M1_Consulting.png"
import dearcrafts from "../assets/Dear crafts logo.jpg"
import { GiCheckMark } from "react-icons/gi";
import Testimonials from "../data/Testimonials";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css"
const Home = () => {
    const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
  };
  return (
    <div className="min-h-screen">
      <main className="bg-white text-gray-800">
      {/* 1. Banner Section */}
<section className="bg-yellow-50  mt-6 py-20 flex justify-center items-center">
  <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10 px-4">

    {/* Text side */}
  
    <div className="md:w-5/12 text-center md:text-left">
      <h3 className="text-4xl md:text-5xl font-bold leading-tight">
 DohPay <span className="text-yellow-400">Solutions</span>
</h3>
      <h3 className="text-xl md:text-xl font-bold leading-tight">
  Driving growth and sustainable innovation<br/>
  in Kenya’s alcohol industry with cutting-edge technology
</h3>
<p className="mt-4 max-w-2xl mx-auto text-lg font-semibold">
Where technology meets tradition—delivering high-impact solutions that help Kenya’s alcohol industry grow, operate efficiently, and delight customers every step of the way
</p>
<Link
  to="/about"
  className="
    inline-block
     
    bg-amber-400 text-black text-lg font-medium
    m-2
    px-6 py-2 rounded-md
    hover:bg-black hover:text-amber-400
    transition-colors duration-300
  "
>
  About Us
</Link>

{/* <Link
  to="/admin"
  className="
    inline-block
     
    bg-amber-400 text-black text-lg font-medium
    m-2
    px-6 py-2 rounded-md
    hover:bg-black hover:text-amber-400
    transition-colors duration-300
  "
>
  Admin
</Link> */}
    </div>

    {/* Image side */}
    <div className="md:w-7/12 flex justify-center md:justify-end">
  <img
    src={bannerimg}
    alt="banner image"
    className="w-64 h-64 sm:w-80 sm:h-80 object-cover drop-shadow-xl rounded-full"
  />
</div>

  </div>
</section>



      {/* 2. Main Product Highlight */}
      <section className="py-16 px-6 max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-semibold mb-8">Your Gateway to a New Beverage Experience.</h2>
        <div className="border rounded-lg p-8 shadow">
          {/* Replace with image + details of main product */}
           
          <img src={sipjoint} alt="bablaz sipjoint" />         
          <button className="bg-amber-700 text-white px-6 py-2 m-2 rounded hover:bg-amber-400 hover:text-black hover:font-bold">
            
            <Link to="/projects">Visit Bablaz Sipjoint</Link>
          </button>
        </div>
      </section>

      {/* 3. Trusted Partners */}
  <section className="bg-gray-100 py-16 px-6">
  <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
    {/* Left side: heading & text */}
    <div className="text-center md:text-left bg-amber-950 rounded-md h-full flex flex-col p-6">
      <h2 className="text-4xl font-bold text-white mb-4 gap-4 flex ">
        Our Partners
        <GiCheckMark/>
      </h2>
      <p className="text-white text-lg">
        We collaborate with industry leaders, universities, and creative brands
        to deliver impactful solutions. These partners help us scale innovation
        and create lasting value.
      </p>
    </div>

    {/* Right side: partner logos */}
  <div className="flex flex-wrap justify-center md:justify-start gap-6">
  {[
    { img: ku, name: "Kenyatta University" },
    { img: mazuri, name: "Mazuri Creative Studio" },
    { img: chandaria, name: "Chandaria Business Innovation & Incubation Centre" },
    { img: klub, name: "Klubwear Apparels" },
    { img: dearcrafts, name: "Dear Craftz" }, 
    { img: m1, name: "M1 Consulting" },
  ].map((partner) => (
    <div
      key={partner.name}
      className="w-40 bg-white text-amber-950 rounded-md shadow-md flex flex-col
                 items-center justify-between p-3 hover:shadow-lg transition-shadow duration-200"
    >
      {partner.img ? (
        <img
          src={partner.img}
          alt={partner.name}
          className="max-h-16 max-w-[80%] object-contain mb-2"
        />
      ) : (
        <div className="flex-1 flex items-center justify-center mb-2">
          <span className="text-amber-700 font-medium text-base text-center">
            {partner.name}
          </span>
        </div>
      )}

      {/* Name always shown below */}
      {partner.img && (
        <span className="text-sm font-medium text-center text-amber-900">
          {partner.name}
        </span>
      )}
    </div>
  ))}
</div>

  </div>
</section>


      {/* 4. Testimonials */}
      <section className="py-16 px-6 max-w-4xl mx-auto">
      <h2 className="text-3xl font-semibold text-center mb-8">
        What Our Clients Say
      </h2>

      <Slider {...settings}>
        {Testimonials.map((t, i) => (
          <div key={i} className="px-6">
            <div className="border rounded-lg p-8 shadow text-center">
              <p className="italic text-lg mb-4">“{t.text}”</p>
              <p className="font-semibold">{t.name}</p>
            </div>
          </div>
        ))}
      </Slider>
    </section>

     
    </main>
    
    </div>
  );
};

export default Home;