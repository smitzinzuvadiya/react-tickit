import React, { useState } from 'react';
import { ArrowLeft, ChevronDown, ArrowUpDown } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const BuyTicket = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const city = location.state?.city || 'Surat';

  const [fromCity, setFromCity] = useState('Sahara Darwaja');
  const [toCity, setToCity] = useState('Parvat Gam Brts');
  const [passenger, setPassenger] = useState('1 Adult');

  return (
    <div className="min-h-screen bg-white font-sans text-black max-w-md mx-auto shadow-xl relative pb-10 selection:bg-blue-100">
      {/* Header */}
      <div className="flex items-start justify-between px-4 pt-4 pb-2 bg-white sticky top-0 z-10">
        <div className="flex items-start space-x-3">
          <button
            onClick={() => navigate(-1)}
            className="p-1 -ml-1 mt-0.5 rounded-full hover:bg-gray-100 transition-colors focus:outline-none"
          >
            <ArrowLeft size={24} className="text-black" />
          </button>
          <div className="flex flex-col">
            <h1 className="text-[21px] font-bold tracking-tight text-gray-900 leading-tight mt-0.5">Buy City Bus Ticket</h1>
            <div className="flex items-center text-[15px] font-semibold text-gray-900 cursor-pointer mt-1 w-fit hover:opacity-70 transition-opacity">
              {city} <ChevronDown size={18} className="ml-0.5" />
            </div>
          </div>
        </div>
        <button className="text-[#00baf2] text-sm font-semibold hover:text-blue-500 transition-colors mt-2">
          Help
        </button>
      </div>

      {/* Recent Orders */}
      <div className="px-5 mt-8">
        <h2 className="text-[20px] font-bold text-gray-900 mb-5 tracking-tight">Recent Orders</h2>

        <div className="space-y-4">
          {/* Card 1 */}
          <div className="border border-gray-200 rounded-xl p-4 shadow-sm relative">
            <p className="text-[13px] text-gray-500 font-medium mb-4">1 Adult Ticket</p>
            <div className="flex items-center space-x-2 w-3/4">
              <span className="text-[15px] font-bold text-gray-900 truncate">Parvat Patiya Ju...</span>
              <span className="text-gray-400 font-light flex-shrink-0">&rarr;</span>
              <span className="text-[15px] font-bold text-gray-900 truncate">Parvat G...</span>
            </div>

            <button
              onClick={() => navigate('/old-page', { state: { route: 'Parvat Patiya Ju... \u2192 Parvat G...', price: 4, ticketText: '1 Adult Ticket' } })}
              className="absolute top-4 right-4 border border-[#00baf2] text-[#00baf2] rounded-full px-5 py-1.5 text-sm font-semibold hover:bg-blue-50 transition-colors"
            >
              Buy &#8377;4
            </button>
          </div>

          {/* Card 2 */}
          <div className="border border-gray-200 rounded-xl p-4 shadow-sm relative">
            <p className="text-[13px] text-gray-500 font-medium mb-4">1 Adult Ticket</p>
            <div className="flex flex-col w-[70%]">
              <div className="flex items-center space-x-2">
                <span className="text-[15px] font-bold text-gray-900 truncate">Parvat Patiya ...</span>
                <span className="text-gray-400 font-light flex-shrink-0">&rarr;</span>
                <span className="text-[15px] font-bold text-gray-900 truncate">Bhathena Ca...</span>
              </div>
              <p className="text-[12px] text-gray-400 mt-1 font-medium">Via Dindoli Gam</p>
            </div>

            <button
              onClick={() => navigate('/old-page', { state: { route: 'Parvat Patiya ... \u2192 Bhathena Ca...', price: 8, ticketText: '1 Adult Ticket' } })}
              className="absolute top-4 right-4 border border-[#00baf2] text-[#00baf2] rounded-full px-5 py-1.5 text-sm font-semibold hover:bg-blue-50 transition-colors"
            >
              Buy &#8377;8
            </button>
          </div>
        </div>
      </div>

      {/* Buy New Ticket */}
      <div className="px-5 mt-10">
        <h2 className="text-[18px] font-bold text-gray-900 mb-4 tracking-tight">Buy New Ticket</h2>

        <div className="border border-gray-200 rounded-2xl p-4 shadow-sm bg-white">

          {/* Inputs */}
          <div className="space-y-4">
            {/* From */}
            <div className="relative border border-gray-300 rounded-lg px-3 py-2.5 focus-within:border-gray-400 transition-colors">
              <label className="absolute -top-2.5 left-3 bg-white px-1 text-[13px] text-gray-500 font-medium leading-none">From</label>
              <input type="text" value={fromCity} onChange={(e) => setFromCity(e.target.value)} className="w-full text-[16px] text-gray-900 font-medium outline-none bg-transparent pt-0.5" />
            </div>

            {/* To */}
            <div className="relative border border-gray-300 rounded-lg px-3 py-2.5 focus-within:border-gray-400 transition-colors">
              <label className="absolute -top-2.5 left-3 bg-white px-1 text-[13px] text-gray-500 font-medium leading-none">To</label>
              <input type="text" value={toCity} onChange={(e) => setToCity(e.target.value)} className="w-full text-[16px] text-gray-900 font-medium outline-none bg-transparent pt-0.5" />
            </div>

            {/* Passenger */}
            <div className="relative border border-gray-300 rounded-lg px-3 py-2.5 flex items-center justify-between cursor-pointer hover:bg-gray-50 transition-colors">
              <label className="absolute -top-2.5 left-3 bg-white px-1 text-[13px] text-gray-500 font-medium leading-none">Passenger</label>
              <input type="text" readOnly value={passenger} className="w-full text-[16px] text-gray-900 font-medium outline-none bg-transparent cursor-pointer pt-0.5" />
              <ChevronDown size={20} className="text-gray-500" />
            </div>
          </div>

          {/* Buy Button */}
          <button
            onClick={() => navigate('/old-page', { state: { route: `${fromCity} \u2192 ${toCity}`, price: 15, ticketText: passenger + ' Ticket' } })}
            className="w-full mt-6 bg-[#00baf2] text-white rounded-[10px] py-3 text-[17px] font-bold hover:bg-[#00a3d9] transition-colors flex items-center justify-center space-x-1.5"
          >
            <span>Buy Ticket for &#8377;15</span>
          </button>

          {/* Info */}
          <div className="mt-4 flex items-start space-x-2 text-gray-500">
            <div className="w-[14px] h-[14px] rounded-full border border-gray-400 flex items-center justify-center flex-shrink-0 mt-[2px]">
              <span className="text-[10px] font-bold italic leading-none mb-[1px]">i</span>
            </div>
            <p className="text-[12px] font-medium leading-tight">All bus tickets will be valid for 2 hours post booking</p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default BuyTicket;
