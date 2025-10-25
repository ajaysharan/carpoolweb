import React, { useState, useEffect } from "react";
import Swiper from "swiper/bundle";
import 'swiper/css/bundle';
import AxiosHelper from "../helper/AxiosHelper";

interface HeroProps {
  onGetStartedClick: () => void;}

const Hero: React.FC<HeroProps> = ({ onGetStartedClick }) => {
  const [services, setServices] = useState([]);
  useEffect(() => {
    // Fetch services from the API
    const fetchServices = async () => {
      try {
        const data = await AxiosHelper.getData("getall-ourServices");
        if (data?.status) {
          setServices(data.data?.record);
        }
      } catch (error) {
        console.log("Error while fetching Service: ", error);
      }
    };
    fetchServices();
  }, []);
  useEffect(() => {
    if (services.length > 0) {
      // Initialize Swiper AFTER services are rendered
      new Swiper(".services-swiper", {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        autoplay: { delay: 3000 },
        navigation: {
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        },
        breakpoints: {
          640: { slidesPerView: 1.5 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 4 },
        },
      });
    }
  }, [services]);
  return (
    <>
      <section className="relative  to-white overflow-hidden py-16">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                Your City, Your Ride –{" "}
                <span className="text-primary">Effortlessly Shared</span>
              </h1>
              <p className="text-lg text-gray-600 max-w-lg">
                Connect with travelers heading your way. Save money, reduce
                emissions, and make new connections with our city-to-city
                Ride sharing platform.
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={onGetStartedClick}
                  className="btn btn-primary"
                  role="button"
                  aria-label="Get Started with Ride Sharing"
                >
                  Get Started{" "}
                </button>
                <a
                  href="#how-it-works"
                  className="btn btn-outline"
                  role="link"
                  aria-label="Learn more about how it works"
                >
                  Learn More{" "}
                </a>
              </div>
              <div className="grid grid-cols-3 gap-4 text-center pt-4">
                {[
                  { label: "Active Users", value: "26K+" },
                  { label: "Cities", value: "500+" },
                  { label: "Satisfaction", value: "99%" },
                ].map((stat, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-lg bg-white shadow-md transition hover:shadow-lg"
                  >
                    <p className="text-2xl font-bold text-primary">
                      {stat.value}
                    </p>
                    <p className="text-sm text-gray-600">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative h-[500px] flex items-center justify-center animate-float">
              <video
                className="rounded-2xl shadow-xl border-4 border-white w-full max-w-[500px] object-cover"
                autoPlay
                muted
                loop
                playsInline
              >
                <source src="/video/ride-animation.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-1/3   rounded-full blur-3xl translate-x-1/3 -translate-y-1/3"></div>
        <div className="absolute bottom-0 left-0 w-1/4 h-1/4  rounded-full blur-3xl -translate-x-1/3 translate-y-1/3"></div>
      </section>
    {/* our popular services section */}
      <section className="relative  py-20 overflow-hidden">
        <div className="relative z-10 container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-4xl font-bold text-black mb-4">
              Our Popular Services
            </h2>
            <p className="text-black/70 ">
            Get where you need to go—quickly, safely, and affordably. Our most popular ride-sharing services are designed with your convenience in mind. Whether its a daily commute, a late-night ride, or a trip across town, our trusted drivers and seamless booking experience ensure you are always in control. Choose from a range of ride options to suit your budget and travel style.
            </p>
          </div>
          <div className="mt-12 px-8">
            <div className="swiper services-swiper">
              <div className="swiper-wrapper">
                {services.map((service: any, i) => (
                  <div key={i} className="swiper-slide p-4 rounded-xl  group">
                    <div
                      className={`
                        rounded-xl p-3 text-center shadow-md  transition-all duration-500 ease-in-out
                        ${i % 2 === 0 ? "translate-y-6" : "-translate-y-6"}
                        rounded-xl group hover:bg-gradient-to-t hover:from-blue-300 hover:to-blue-600 hover:text-white
                        ${service.isActive ? "bg-[#f1f1f1]" : "bg-gray-200"}
                      `}
                    >
                      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-white p-4 flex items-center justify-center shadow">
                        <img
                          src={service.image}
                          alt={service.heading}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <h3 className="text-lg font-semibold">
                        {service.heading}
                      </h3>
                      <p className="text-sm mt-2 overflow-hidden">{service.description}</p>
                      <a
                        href="#"
                        className={`mt-4 inline-block px-4 py-2 rounded-md font-medium text-sm transition-colors duration-300 bg-gray-400 text-white group-hover:bg-white group-hover:text-black`}
                      >
                        View Details <i className="fa fa-arrow-right ms-2"></i>
                      </a>
                    </div>
                  </div>
                ))}
             
              </div>
              {/* Swiper Navigation */}
              <div className="swiper-button-next text-gray-400 rounded-full w-6 h-6"></div>
              <div className="swiper-button-prev text-gray-400 rounded-full w-6 h-6"></div>
            </div>
          </div>
        </div>
      
        <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-blue-800/40 rounded-full blur-3xl translate-x-[100] -translate-y-1/3"></div>
        <div className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-blue-800/40 rounded-full blur-3xl -translate-x-[100] translate-y-1/3"></div>
      </section>  
    </>
  );
};

export default Hero;
// import React, { useState, useEffect } from "react";
// import Swiper from "swiper/bundle";
// import "swiper/css/bundle";
// import AxiosHelper from "../helper/AxiosHelper";

// interface HeroProps {
//   onGetStartedClick: () => void;
// }

// const Hero: React.FC<HeroProps> = ({ onGetStartedClick }) => {
//   const [services, setServices] = useState([]);

//   useEffect(() => {
//     const fetchServices = async () => {
//       try {
//         const data = await AxiosHelper.getData("getall-ourServices");
//         if (data?.status) {
//           setServices(data.data?.record);
//         }
//       } catch (error) {
//         console.log("Error while fetching Service: ", error);
//       }
//     };
//     fetchServices();
//   }, []);

//   useEffect(() => {
//     if (services.length > 0) {
//       new Swiper(".services-swiper", {
//         slidesPerView: 1,
//         spaceBetween: 20,
//         loop: true,
//         autoplay: { delay: 3000 },
//         navigation: {
//           nextEl: ".swiper-button-next",
//           prevEl: ".swiper-button-prev",
//         },
//         breakpoints: {
//           640: { slidesPerView: 1.5 },
//           768: { slidesPerView: 2 },
//           1024: { slidesPerView: 4 },
//         },
//       });
//     }
//   }, [services]);

//   return (
//     <>
//       {/* Hero Section */}
//       <section className="relative to-white overflow-hidden py-16">
//         <div className="container-custom">
//           <div className="grid md:grid-cols-2 gap-12 items-center">
//             <div className="animate-fade-in space-y-6">
//               <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
//                 Your City, Your Ride –{" "}
//                 <span className="text-primary">Effortlessly Shared</span>
//               </h1>
//               <p className="text-lg text-gray-600 max-w-lg">
//                 Connect with travelers heading your way. Save money, reduce
//                 emissions, and make new connections with our city-to-city
//                 Ride sharing platform.
//               </p>
//               <div className="flex flex-wrap gap-4">
//                 <button
//                   onClick={onGetStartedClick}
//                   className="btn btn-primary"
//                   role="button"
//                   aria-label="Get Started with Ride Sharing"
//                 >
//                   Get Started
//                 </button>
//                 <a
//                   href="#how-it-works"
//                   className="btn btn-outline"
//                   role="link"
//                   aria-label="Learn more about how it works"
//                 >
//                   Learn More
//                 </a>
//               </div>
//               <div className="grid grid-cols-3 gap-4 text-center pt-4">
//                 {[
//                   { label: "Active Users", value: "26K+" },
//                   { label: "Cities", value: "500+" },
//                   { label: "Satisfaction", value: "99%" },
//                 ].map((stat, i) => (
//                   <div
//                     key={i}
//                     className="p-4 rounded-lg bg-white shadow-md transition hover:shadow-lg"
//                   >
//                     <p className="text-2xl font-bold text-primary">
//                       {stat.value}
//                     </p>
//                     <p className="text-sm text-gray-600">{stat.label}</p>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             <div className="relative h-[500px] flex items-center justify-center animate-float">
//               <video
//                 className="rounded-2xl shadow-xl border-4 border-white w-full max-w-[500px] object-cover"
//                 autoPlay
//                 muted
//                 loop
//                 playsInline
//               >
//                 <source src="/video/ride-animation.mp4" type="video/mp4" />
//                 Your browser does not support the video tag.
//               </video>
//             </div>
//           </div>
//         </div>

//         <div className="absolute top-0 right-0 w-1/3 h-1/3 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3"></div>
//         <div className="absolute bottom-0 left-0 w-1/4 h-1/4 rounded-full blur-3xl -translate-x-1/3 translate-y-1/3"></div>
//       </section>

//       {/* Our Popular Services Section */}
//       <section className="relative py-20 overflow-hidden">
//         <div className="relative z-10 container mx-auto px-4">
//           <div className="text-center max-w-2xl mx-auto">
//             <h2 className="text-4xl font-bold text-black mb-4">
//               Our Popular Services
//             </h2>
//             <p className="text-black/70">
//               Get where you need to go—quickly, safely, and affordably. Our
//               most popular ride-sharing services are designed with your
//               convenience in mind. Whether it's a daily commute, a late-night
//               ride, or a trip across town, our trusted drivers and seamless
//               booking experience ensure you're always in control. Choose from a
//               range of ride options to suit your budget and travel style.
//             </p>
//           </div>

//           <div className="mt-12 px-8">
//             <div className="swiper services-swiper">
//               <div className="swiper-wrapper">
//                 {services.map((service: any, i) => (
//                   <div key={i} className="swiper-slide p-4 rounded-xl group">
//                     <div
//                       className={`rounded-xl p-3 text-center shadow-md transition-all duration-500 ease-in-out
//                         ${i % 2 === 0 ? "translate-y-6" : "-translate-y-6"}
//                         group hover:bg-gradient-to-t hover:from-blue-300 hover:to-blue-600 hover:text-white
//                         ${service.isActive ? "bg-[#f1f1f1]" : "bg-gray-200"}`}
//                     >
//                       <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-white p-4 flex items-center justify-center shadow">
//                         <img
//                           src={service.image}
//                           alt={service.heading}
//                           className="w-full h-full object-contain"
//                         />
//                       </div>
//                       <h3 className="text-lg font-semibold">
//                         {service.heading}
//                       </h3>
//                       <p className="text-sm mt-2 overflow-hidden">
//                         {service.description}
//                       </p>
//                       <a
//                         href="#"
//                         className="mt-4 inline-block px-4 py-2 rounded-md font-medium text-sm transition-colors duration-300 bg-gray-400 text-white group-hover:bg-white group-hover:text-black"
//                       >
//                         View Details <i className="fa fa-arrow-right ms-2"></i>
//                       </a>
//                     </div>
//                   </div>
//                 ))}
//               </div>

//               {/* Swiper Navigation */}
//               <div className="swiper-button-next text-gray-400 rounded-full w-6 h-6"></div>
//               <div className="swiper-button-prev text-gray-400 rounded-full w-6 h-6"></div>
//             </div>
//           </div>
//         </div>

//         <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-blue-800/40 rounded-full blur-3xl translate-x-[100] -translate-y-1/3"></div>
//         <div className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-blue-800/40 rounded-full blur-3xl -translate-x-[100] translate-y-1/3"></div>
//       </section>
//     </>
//   );
// };

// export default Hero;
