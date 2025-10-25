import { FaCarSide } from "react-icons/fa";
import { IoLocationOutline } from "react-icons/io5";
import { RiRoadsterLine, RiUserAddLine } from "react-icons/ri";

const HowToGetStarted = () => {
  const steps = [
    {
      icon: <RiUserAddLine />,
      title: "Create your account",
      desc: "Sign up in seconds and unlock a world of convenient travel.Join now to book rides, track drivers, and manage trips with ease.",
    },
    {
      icon: <RiRoadsterLine />,
      title: "Find a Taxi",
      desc: "Effortlessly locate a nearby taxi whenever you need it.Quick, reliable, and safe — your ride is just a tap away.",
    },
    {    
      icon: <FaCarSide />,
      title: "Meet your driver",
      desc: "“Easily connect with your driver and enjoy a smooth, personalized experience from pickup to drop-off.”",
    },
    {
      icon: <IoLocationOutline />,
      title: "Enjoy your trip",
      desc: "Sit back, relax, and let us handle the journey.Comfort, safety, and convenience — every mile of the way.",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex justify-center mb-10">
          <div className="text-center max-w-xl">
            <h2 className="text-3xl font-bold capitalize text-gray-800 mb-4">
              How to get started
            </h2>
            <p className="text-gray-600">
              Suspendisse ultrice gravida dictum fusce placerat ultricies fusce
              integer quis auctor elit sed vulputate mi sit.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
  {steps.map((step, index) => (
    <div
      key={index}
      className="card group hover:shadow-xl hover:-translate-y-1 text-center transition-all duration-300"
    >
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4 group-hover:bg-primary transition-colors">
        <span className="text-3xl text-primary group-hover:text-white transition-colors">
          {step.icon}
        </span>
      </div>
      <h3 className="text-xl font-semibold capitalize mb-2 text-gray-800 group-hover:text-primary transition-colors">
        {step.title}
      </h3>
      <p className="text-gray-600 text-sm group-hover:text-gray-800 transition-colors">
        {step.desc}
      </p>
    </div>
  ))}
</div>

        {/* <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div
              key={index}
              className="card hover:shadow-xl hover:-translate-y-1 group text-center"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                <span className="w-10 h-10 mx-auto ">{step.icon}</span>

              
              </div>

              <h3 className="text-xl font-semibold capitalize mb-2 text-gray-800">
                {step.title}
              </h3>
              <p className="text-gray-600 text-sm">{step.desc}</p>
            </div>
          ))}
        </div> */}
      </div>
    </section>
  );
};
export default HowToGetStarted;
