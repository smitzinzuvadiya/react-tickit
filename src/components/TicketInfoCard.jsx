import React, { useState } from 'react';
import { MapPin, Calendar, Users, Hash } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const TicketInfoCard = () => {
  const location = useLocation();
  const passedRoute = location.state?.route || 'Gondal Chokadi \u2192 West Zone Office';
  const passedTicketText = location.state?.ticketText || '1 Adult';
  const [currentDate] = useState(() => {
    const now = new Date();
    const dateStr = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
    return `${dateStr}, ${timeStr}`;
  });

  return (
    <div className="bg-white px-4">
      <div className="py-4 border-b border-gray-100 flex items-start space-x-4">
        <div className="mt-1 flex-shrink-0 bg-[#e8f8fd] p-2 rounded-lg">
          <MapPin size={20} className="text-[#00baf2]" />
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-center">
            <p className="text-[15px] font-semibold text-gray-900">Route Details</p>
          </div>
          <p className="text-sm text-gray-500 mt-1">{passedRoute}</p>
        </div>
      </div>

      <div className="py-4 border-b border-gray-100 flex items-start space-x-4">
        <div className="mt-1 flex-shrink-0 bg-gray-50 p-2 rounded-lg">
          <Calendar size={20} className="text-gray-700" />
        </div>
        <div className="flex-1">
          <p className="text-[15px] font-semibold text-gray-900">Date & Time</p>
          <p className="text-sm text-gray-500 mt-1">{currentDate}</p>
        </div>
      </div>
      
      <div className="py-4 border-b border-gray-100 flex items-start space-x-4">
        <div className="mt-1 flex-shrink-0 bg-gray-50 p-2 rounded-lg">
          <Hash size={20} className="text-gray-700" />
        </div>
        <div className="flex-1">
          <p className="text-[15px] font-semibold text-gray-900">Booking ID</p>
          <p className="text-sm text-gray-500 mt-1">84365947429</p>
        </div>
      </div>
      
      <div className="py-4 flex items-start space-x-4">
        <div className="mt-1 flex-shrink-0 bg-gray-50 p-2 rounded-lg">
          <Users size={20} className="text-gray-700" />
        </div>
        <div className="flex-1">
          <p className="text-[15px] font-semibold text-gray-900">Passengers</p>
          <p className="text-sm text-gray-500 mt-1">{passedTicketText} (Local - AC)</p>
        </div>
      </div>
    </div>
  );
};

export default TicketInfoCard;
