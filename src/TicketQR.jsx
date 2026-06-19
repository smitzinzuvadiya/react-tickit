import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Ticket, ChevronRight } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const TicketQR = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const passedRoute = location.state?.route || 'Ahmedabad \u2192 Iskcon Cross';
  const passedTicketText = location.state?.ticketText || '1 Adult Ticket';
  const passedPrice = location.state?.price || '15';
  
  const [fromStation, toStation] = passedRoute.split(' \u2192 ').length === 2 
    ? passedRoute.split(' \u2192 ') 
    : ['Ahmedabad', 'Iskcon Cross'];
  const [isFromEditable, setIsFromEditable] = useState(true);
  const [isToEditable, setIsToEditable] = useState(true);
  const [isDateEditable, setIsDateEditable] = useState(true);

  const [currentDate] = useState(() => {
    const now = new Date();
    const dateStr = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
    return `${dateStr}, ${timeStr}`;
  });

  // Setup countdown timer state
  const [timeLeft, setTimeLeft] = useState({
    hours: 2,
    minutes: 59,
    seconds: 41
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (value) => value.toString().padStart(2, '0');

  const handleBackClick = () => {
    navigate(-1);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans selection:bg-blue-100 pb-3">
      
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4">
        <div className="flex items-center space-x-3">
          <button 
            onClick={handleBackClick}
            className="p-1.5 -ml-1.5 hover:bg-gray-100 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-gray-200"
          >
            <ArrowLeft size={22} className="text-gray-700" />
          </button>
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 bg-blue-50 rounded flex items-center justify-center">
              <Ticket size={14} className="text-blue-500 transform -rotate-45" />
            </div>
            <span className="font-semibold text-gray-800 text-sm">1 QR Ticket</span>
          </div>
        </div>
        <button className="text-teal-600 text-[13px] font-semibold hover:text-teal-700 transition-colors">
          Help
        </button>
      </div>

      {/* Route Section */}
      <div className="px-6 pt-2 pb-4">
        <div className="flex items-center justify-between space-x-2">
          <span 
            className="text-[20px] font-bold text-gray-900 tracking-tight truncate outline-none min-w-[80px]"
            contentEditable={isFromEditable}
            onBlur={() => setIsFromEditable(false)}
            suppressContentEditableWarning={true}
          >{fromStation}</span>
          <span className="text-gray-400 text-lg font-light flex-shrink-0">&rarr;</span>
          <span 
            className="text-[20px] font-bold text-gray-900 tracking-tight truncate text-right outline-none min-w-[80px]"
            contentEditable={isToEditable}
            onBlur={() => setIsToEditable(false)}
            suppressContentEditableWarning={true}
          >{toStation}</span>
        </div>
      </div>

      {/* Main QR Section */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="flex flex-col items-center px-8"
      >
        <p className="text-[11px] text-gray-500 mb-4 font-medium tracking-wide">
          Scan this QR at Entry & Exit Points
        </p>
        
        {/* QR Code Container */}
        <div className="w-full max-w-[260px] aspect-square bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.06)] border border-gray-100 p-4 flex items-center justify-center relative group">
          {/* Mock QR Code Image */}
          <img 
            src="https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=Ticket123456789&color=111111" 
            alt="Ticket QR Code" 
            className="w-full h-full object-contain"
          />
          
          {/* Scanner alignment corners */}
          <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-blue-500/80 rounded-tl-lg"></div>
          <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-blue-500/80 rounded-tr-lg"></div>
          <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-blue-500/80 rounded-bl-lg"></div>
          <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-blue-500/80 rounded-br-lg"></div>

          {/* Scanning laser animation */}
          <motion.div 
            className="absolute left-0 right-0 h-0.5 bg-blue-500/50 shadow-[0_0_8px_rgba(59,130,246,0.8)]"
            animate={{ top: ['10%', '90%', '10%'] }}
            transition={{ duration: 3, ease: "linear", repeat: Infinity }}
          />
        </div>
      </motion.div>

      {/* Validity Timer Section */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-6 flex flex-col items-center px-4"
      >
        <p className="text-[12px] text-gray-400 font-medium mb-1">Your ticket is valid for</p>
        
        <div className="flex items-baseline space-x-1 justify-center mt-2">
          {/* Hours */}
          <div className="flex flex-col items-center w-14">
            <span className="text-[36px] font-light text-gray-800 tabular-nums tracking-wide">
              {formatTime(timeLeft.hours)}
            </span>
            <span className="text-[9px] text-gray-400 font-bold tracking-widest mt-1">HOURS</span>
          </div>
          
          <span className="text-2xl text-gray-300 font-light pb-4">:</span>
          
          {/* Minutes */}
          <div className="flex flex-col items-center w-14">
            <span className="text-[36px] font-light text-gray-800 tabular-nums tracking-wide">
              {formatTime(timeLeft.minutes)}
            </span>
            <span className="text-[9px] text-gray-400 font-bold tracking-widest mt-1">MINUTES</span>
          </div>
          
          <span className="text-2xl text-gray-300 font-light pb-4">:</span>
          
          {/* Seconds */}
          <div className="flex flex-col items-center w-14">
            <span className="text-[36px] font-light text-gray-800 tabular-nums tracking-wide">
              {formatTime(timeLeft.seconds)}
            </span>
            <span className="text-[9px] text-gray-400 font-bold tracking-widest mt-1">SECONDS</span>
          </div>
        </div>
      </motion.div>

      {/* Spacer to push details to the bottom */}
      <div className="flex-1 min-h-[10px]"></div>

      {/* Bottom Details Bar */}
      <div className="px-6 pt-2 pb-1 mt-auto">
          <div className="flex items-center justify-between border-t border-gray-100 pt-5">
            <button 
              onClick={() => navigate('/ticket/details', { state: { route: passedRoute, price: passedPrice, ticketText: passedTicketText } })}
              className="text-[13px] font-semibold text-gray-700 flex items-center hover:text-gray-900 transition-colors"
            >
              View Details
              <ChevronRight size={16} className="ml-0.5 text-gray-400" />
            </button>
            <div className="flex flex-col items-end">
              <span 
                className="text-[13px] text-gray-800 font-medium outline-none min-w-[50px] text-right"
                contentEditable={isDateEditable}
                onBlur={() => setIsDateEditable(false)}
                suppressContentEditableWarning={true}
              >{currentDate}</span>
              <span className="text-[10px] text-gray-400 mt-1 tracking-widest">ID: 84365947429</span>
            </div>
          </div>
      </div>
      
    </div>
  );
};

export default TicketQR;
