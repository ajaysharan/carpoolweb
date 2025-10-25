import React from 'react';
import { Search, Clock, CreditCard, Shield, Map, Users, Star, Car } from 'lucide-react';

const features = [
  {
    icon: <Search className="text-primary group-hover:text-white w-6 h-6" />,
    title: 'Quick Search',
    description: 'Find your perfect ride in seconds with our smart search algorithm.'
  },
  {
    icon: <Clock className="text-primary group-hover:text-white w-6 h-6" />,
    title: 'Flexible Scheduling',
    description: 'Choose rides that fit your schedule, with options for every time of day.'
  },
  {
    icon: <CreditCard className="text-primary group-hover:text-white group-hover:text-white w-6 h-6" />,
    title: 'Secure Payments',
    description: 'Pay securely through our app with multiple payment options.'
  },
  {
    icon: <Shield className="text-primary group-hover:text-white w-6 h-6" />,
    title: 'Verified Profiles',
    description: 'Travel with confidence knowing all users are verified for safety.'
  },
  {
    icon: <Map className="text-primary group-hover:text-white w-6 h-6" />,
    title: 'Real-time Tracking',
    description: 'Track your ride in real-time and share your journey with friends.'
  },
  {
    icon: <Users className="text-primary group-hover:text-white w-6 h-6" />,
    title: 'Community Ratings',
    description: 'Choose the best drivers and passengers based on community ratings.'
  },
  {
    icon: <Star className="text-primary group-hover:text-white w-6 h-6" />,
    title: 'Loyalty Rewards',
    description: 'Earn points for every ride and redeem them for discounts and perks.'
  },
  {
    icon: <Car className="text-primary group-hover:text-white w-6 h-6" />,
    title: 'Multiple Vehicle Options',
    description: 'Choose from economy, comfort, or premium rides based on your preference.'
  }
];

const Features: React.FC = () => {
  return (
    <section id="features\" className="section bg-gray-50">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Features Designed for <span className="text-primary">Better Travel</span></h2>
          <p className="text-gray-600">
            We've crafted a seamless experience with everything you need for safe, affordable, and enjoyable city-to-city travel.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="card hover:shadow-xl hover:-translate-y-1 group"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;