import React, { useState } from 'react';
import { Search, MapPin, Calendar, Users } from 'lucide-react';

const RideSearchForm: React.FC = () => {
  const [fromCity, setFromCity] = useState('');
  const [toCity, setToCity] = useState('');
  const [date, setDate] = useState('');
  const [passengers, setPassengers] = useState('1');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ fromCity, toCity, date, passengers });
    // In a real app, we would search for rides here
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-5">
      <h3 className="text-lg font-semibold mb-4">Find a Ride</h3>
      
      <form onSubmit={handleSubmit}>
        <div className="space-y-4">
          {/* From Location */}
          <div className="relative">
            <label htmlFor="from" className="block text-sm font-medium text-gray-700 mb-1">From</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <MapPin size={18} className="text-gray-400" />
              </div>
              <input
                type="text"
                id="from"
                value={fromCity}
                onChange={(e) => setFromCity(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                placeholder="Enter departure city"
                required
              />
            </div>
          </div>
          
          {/* To Location */}
          <div className="relative">
            <label htmlFor="to" className="block text-sm font-medium text-gray-700 mb-1">To</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <MapPin size={18} className="text-gray-400" />
              </div>
              <input
                type="text"
                id="to"
                value={toCity}
                onChange={(e) => setToCity(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                placeholder="Enter destination city"
                required
              />
            </div>
          </div>
          
          {/* Date and Passengers */}
          <div className="grid grid-cols-2 gap-4">
            <div className="relative">
              <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">When</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <Calendar size={18} className="text-gray-400" />
                </div>
                <input
                  type="date"
                  id="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                  required
                />
              </div>
            </div>
            
            <div className="relative">
              <label htmlFor="passengers" className="block text-sm font-medium text-gray-700 mb-1">Passengers</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <Users size={18} className="text-gray-400" />
                </div>
                <select
                  id="passengers"
                  value={passengers}
                  onChange={(e) => setPassengers(e.target.value)}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary appearance-none"
                  required
                >
                  <option value="1">1 passenger</option>
                  <option value="2">2 passengers</option>
                  <option value="3">3 passengers</option>
                  <option value="4">4 passengers</option>
                  <option value="5">5 passengers</option>
                </select>
              </div>
            </div>
          </div>
          
          {/* Search Button */}
          <button 
            type="submit"
            className="w-full btn btn-primary flex items-center justify-center gap-2"
          >
            <Search size={18} />
            Search Rides
          </button>
        </div>
      </form>
    </div>
  );
};

export default RideSearchForm;