import React from 'react';
import { useLocation } from 'react-router-dom';

const PaymentCard = () => {
  const location = useLocation();
  const passedPrice = location.state?.price || '15';
  const walletBalance = localStorage.getItem('paytmBalance') || '350';
  return (
    <div className="bg-white mt-2 px-4 pb-2 shadow-sm border-t border-b border-gray-50">
      <div className="py-4 flex items-center justify-between border-b border-gray-100">
        <div className="flex items-center space-x-3">
           <div className="w-10 h-10 border border-gray-100 rounded flex items-center justify-center p-1 bg-white">
             <img src="/local/download.png" alt="Paytm" className="w-full h-full object-contain" />
           </div>
           <div className="flex flex-col">
             <span className="font-semibold text-gray-900 text-[15px]">Paytm Wallet</span>
             <span className="text-[12px] text-gray-500 font-medium">Balance: &#8377;{walletBalance}</span>
           </div>
        </div>
        <span className="font-bold text-gray-900 text-lg">&#8377;{passedPrice}</span>
      </div>
      <div className="py-4 flex justify-between items-center">
         <div>
            <p className="text-sm font-semibold text-gray-800">Transaction Status</p>
            <p className="text-xs text-gray-400 mt-1">Txn ID: 394829348923</p>
         </div>
         <span className="bg-green-50 text-green-600 border border-green-200 text-[11px] px-2.5 py-1 rounded-md font-bold uppercase tracking-wide flex items-center">
           <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1.5"></span> Confirmed
         </span>
      </div>
    </div>
  );
};

export default PaymentCard;
