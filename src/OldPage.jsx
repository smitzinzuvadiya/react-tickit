import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const OldPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const passedRoute = location.state?.route || 'Gondal Ch... \u2192 West Zon...';
  const passedPrice = location.state?.price || '15';
  const passedTicketText = location.state?.ticketText || '1 Adult Ticket';

  const [timeLeft, setTimeLeft] = useState(3600);
  const [isRouteEditable, setIsRouteEditable] = useState(true);
  const [isDateEditable, setIsDateEditable] = useState(true);
  const [currentDate] = useState(() => {
    const now = new Date();
    const dateStr = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
    return `${dateStr}, ${timeStr}`;
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;

  const formatTime = (val) => String(val).padStart(2, '0');

  return (
    <div className="bg-[#f8f8f8] m-0 p-0 h-screen overflow-hidden font-sans text-center">
      <div className="bg-[#e8f8fd] h-screen flex flex-col items-center overflow-hidden mx-auto max-w-md shadow-md">
        
        {/* Header */}
        <div className="flex items-center justify-between bg-white w-full py-1 px-3">
          <span 
            className="text-2xl cursor-pointer text-black ml-2 hover:opacity-70 transition-opacity"
            onClick={() => navigate(-1)}
          >&larr;</span>
          <img src="/local/download.png" className="w-[80px] h-[60px] object-contain" alt="Paytm Logo" />
          <span className="text-sm text-[#5c98d3] cursor-pointer mr-2">Help</span>
        </div>

        {/* BRTS Logo */}
        <div className="mt-2 mb-1">
          <img src="/local/brts-removebg-preview.png" alt="BRTS Logo" className="w-[64px] h-[64px] object-contain" />
        </div>

        {/* Pay Container */}
        <div className="flex-1 w-full flex flex-col items-center justify-center">
          <div 
            className="text-[20px] font-bold text-black p-1 inline-block min-w-[200px] my-1 outline-none" 
            contentEditable={isRouteEditable}
            onBlur={() => setIsRouteEditable(false)}
            suppressContentEditableWarning={true}
          >
            {passedRoute}
          </div>
          
          <p className="text-base text-gray-500 my-0.5">
            {passedTicketText} <br /> Local - AC
          </p>
          
          <h1 className="flex gap-2 items-center justify-center text-2xl text-black my-1 font-bold">
            &#8377;{passedPrice}
            <img src="/local/light-green-verified-badge-18767 (1).png" className="w-5 h-5 object-contain" alt="Verified" />
          </h1>
          
          <p className="text-[16px] font-semibold text-[rgb(64,63,63)] my-1">
            TICKET BOOKED SUCCESSFULLY
          </p>
          
          <p 
            className="text-base text-gray-500 my-1 outline-none" 
            contentEditable={isDateEditable}
            onBlur={() => setIsDateEditable(false)}
            suppressContentEditableWarning={true}
          >
            {currentDate}
          </p>

          {/* Countdown Container */}
          <div className="text-center w-full max-w-[320px] bg-white py-4 px-0 mt-4 mb-3 rounded-[10px] shadow-sm">
            <p className="text-base text-gray-500 mb-2">Your ticket is valid for</p>
            
            {timeLeft > 0 ? (
              <div className="text-[28px] font-bold tracking-[2px] flex justify-center mb-3">
                {formatTime(hours)} : {formatTime(minutes)} : {formatTime(seconds)}
              </div>
            ) : (
              <div className="text-[28px] font-bold tracking-[2px] flex justify-center mb-3">
                Expired
              </div>
            )}
            
            <div className="flex text-center justify-center text-[10px] gap-4 text-gray-500 uppercase mt-1 mb-3">
              <span>HOURS</span>
              <span>MINUTES</span>
              <span>SECONDS</span>
            </div>
            
            <button 
              onClick={() => navigate('/ticket', { state: { route: passedRoute, price: passedPrice, ticketText: passedTicketText } })}
              className="bg-[#0077ff] text-white py-2 px-10 border-none rounded-[5px] text-sm cursor-pointer hover:bg-blue-600 transition-colors"
            >
              View your Tickets
            </button>
          </div>
        </div>

        {/* Bottom Lines */}
        <div className="w-full h-[15px] bg-[#4294f1] mt-auto"></div>
        <div className="w-full h-[15px] bg-[#24217c]"></div>

      </div>
    </div>
  );
};

export default OldPage;
