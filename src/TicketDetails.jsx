import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from './components/Header';
import TicketInfoCard from './components/TicketInfoCard';
import PaymentCard from './components/PaymentCard';
import HistoryList from './components/HistoryList';

const TicketDetails = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gray-100 font-sans selection:bg-blue-100 flex justify-center pb-0">
      <div className="w-full max-w-[375px] bg-[#f5f7fa] min-h-screen shadow-2xl relative flex flex-col">
        <Header title="Ticket Details" rightText="UPI Settings" onBack={() => navigate(-1)} />

        <div className="flex-1 overflow-y-auto scrollbar-hide pb-10">
          <TicketInfoCard />
          <PaymentCard />
          <HistoryList />
        </div>
      </div>
    </div>
  );
};

export default TicketDetails;
