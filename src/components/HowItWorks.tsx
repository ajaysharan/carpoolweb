import React from 'react';
import { Search, Car, Users, CreditCard } from 'lucide-react';

const steps = [
  {
    icon: <Search className="w-10 h-10 text-white" />,
    title: 'Search for a Ride',
    description: 'Enter your departure and destination cities, date, and number of passengers.',
    color: 'bg-primary'
  },
  {
    icon: <Car className="w-10 h-10 text-white" />,
    title: 'Choose Your Ride',
    description: 'Browse available rides, check driver profiles, and select the best option for you.',
    color: 'bg-accent'
  },
  {
    icon: <CreditCard className="w-10 h-10 text-white" />,
    title: 'Book & Pay Securely',
    description: 'Reserve your seat and pay securely through our platform with any payment method.',
    color: 'bg-success'
  },
  {
    icon: <Users className="w-10 h-10 text-white" />,
    title: 'Travel & Connect',
    description: 'Meet your driver at the pickup point, enjoy your journey, and rate your experience.',
    color: 'bg-primary-dark'
  }
];

const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works\" className="section bg-white">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">How RideShare <span className="text-primary">Works</span></h2>
          <p className="text-gray-600">
            Getting from one city to another has never been easier. Our simple 4-step process connects drivers with empty seats to passengers looking for a ride.
          </p>
        </div>
        
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gray-200 -translate-y-1/2 z-0"></div>
          
          {/* Steps */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => (
              <div key={index} className="flex flex-col items-center text-center">
                <div className={`flex items-center justify-center w-20 h-20 rounded-full ${step.color} mb-6 shadow-lg`}>
                  {step.icon}
                </div>
                <div className="bg-white py-2 px-4 rounded-full mb-4">
                  <span className="font-bold text-primary">Step {index + 1}</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
        
        {/* CTA Card */}
        <div className="mt-20 bg-gradient-to-r from-primary to-primary-dark rounded-2xl p-8 text-white text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">Ready to Get Started?</h3>
          <p className="mb-6 max-w-2xl mx-auto">
            Join thousands of travelers already saving money and making connections on their city-to-city journeys.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="btn bg-white text-primary hover:bg-gray-100">
              Offer a Ride
            </button>
            <button className="btn bg-accent hover:bg-accent-dark text-white">
              Find a Ride
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;