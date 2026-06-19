import React from 'react';
import { ArrowLeft, Landmark, Castle, MapPin, Building2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SelectCity = () => {
  const navigate = useNavigate();

  const cities = [
    { name: 'Ahmedabad', isNew: false, Icon: Landmark },
    { name: 'Goa', isNew: false, Icon: Castle },
    { name: 'Nashik', isNew: false, Icon: MapPin },
    { name: 'Surat', isNew: true, Icon: Building2 },
    { name: 'Mumbai', isNew: true, Icon: Landmark }
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-black selection:bg-blue-100 max-w-md mx-auto relative shadow-xl">
      {/* Header */}
      <div className="pt-4 px-4 pb-2 sticky top-0 bg-white z-10">
        <button 
          className="p-2 -ml-2 rounded-full hover:bg-gray-100 transition-colors focus:outline-none"
          onClick={() => {}}
        >
          <ArrowLeft size={24} className="text-black" />
        </button>
        <h1 className="text-[26px] font-bold mt-4 mb-2 tracking-tight">Select your City</h1>
      </div>

      {/* City List */}
      <div className="mt-2 pb-6">
        {cities.map((city, idx) => (
          <div 
            key={idx} 
            className="flex items-center pl-4 cursor-pointer hover:bg-gray-50 active:bg-gray-100 transition-colors"
            onClick={() => navigate('/buy-ticket', { state: { city: city.name } })}
          >
            {/* Icon Circle */}
            <div className="w-[52px] h-[52px] rounded-full bg-blue-50/50 flex items-center justify-center flex-shrink-0 mr-4 border border-blue-50">
               <city.Icon size={24} className="text-blue-900" strokeWidth={1.5} />
            </div>
            
            {/* Text & Divider Container */}
            <div className="flex-1 flex items-center border-b border-gray-100 py-5 pr-4">
              <span className="text-[17px] font-medium text-gray-900">{city.name}</span>
              {city.isNew && (
                <span className="ml-3 px-2 py-0.5 bg-[#1eb582] text-white text-[11px] font-bold rounded flex items-center shadow-sm tracking-wide">
                  Newly Added
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SelectCity;
