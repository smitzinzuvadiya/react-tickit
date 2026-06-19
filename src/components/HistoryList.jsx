import React, { useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { motion } from 'framer-motion';

const HistoryList = () => {
  const [query, setQuery] = useState("");

  const [historyData] = useState(() => {
    const rawItems = [
      { route: "Parvat Gam to Sahara Darwaja", amount: 15, status: "Success" },
      { route: "Adajan to Vesu", amount: 20, status: "Success" },
      { route: "Piplod to Udhna", amount: 15, status: "Success" },
      { route: "Varachha to Ring Road", amount: 8, status: "Failed" },
      { route: "Kamrej to Surat Station", amount: 25, status: "Success" },
      { route: "Athwa Gate to City Light", amount: 15, status: "Success" },
      { route: "Rander to Sachin", amount: 30, status: "Success" },
      { route: "Bhestan to Katargam", amount: 20, status: "Success" },
      { route: "Chowk Bazar to Navsari Bazar", amount: 10, status: "Failed" },
      { route: "Pal to Majura Gate", amount: 15, status: "Success" },
      { route: "Dindoli to Sahara Darwaja", amount: 20, status: "Success" },
      { route: "Udhna to Surat Station", amount: 15, status: "Success" },
      { route: "Piplod to Dumas", amount: 25, status: "Success" },
      { route: "Vesu to Adajan", amount: 20, status: "Success" },
      { route: "Katargam to Varachha", amount: 15, status: "Success" },
      { route: "Sachin to Bhestan", amount: 15, status: "Failed" },
      { route: "Ring Road to Athwa Gate", amount: 10, status: "Success" },
      { route: "Surat Station to Rander", amount: 25, status: "Success" },
      { route: "Majura Gate to Pal", amount: 15, status: "Success" },
      { route: "Navsari Bazar to Chowk Bazar", amount: 10, status: "Success" }
    ];
    
    let currentDate = new Date();
    const itemsWithDates = rawItems.map((item, index) => {
      // Subtract between 6 and 48 hours for each step backwards
      const hoursToSubtract = 6 + (index * 2) + (Math.random() * 24);
      currentDate = new Date(currentDate.getTime() - (hoursToSubtract * 60 * 60 * 1000));
      
      const day = currentDate.toLocaleDateString('en-GB', { day: '2-digit' });
      const month = currentDate.toLocaleDateString('en-GB', { month: 'short' });
      const time = currentDate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
      
      return {
        ...item,
        date: `${day} ${month}, ${time}`,
        groupMonth: currentDate.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })
      };
    });

    const grouped = [];
    itemsWithDates.forEach(item => {
      let group = grouped.find(g => g.month === item.groupMonth);
      if (!group) {
        group = { id: grouped.length + 1, month: item.groupMonth, items: [] };
        grouped.push(group);
      }
      group.items.push(item);
    });

    return grouped;
  });

  return (
    <div className="mt-2 bg-white pb-10">
      <div className="px-4 pt-4 pb-3 sticky top-[68px] bg-white z-10 border-b border-gray-100 shadow-sm">
        <h2 className="text-[17px] font-bold text-gray-900 mb-4 tracking-tight">Payment History</h2>
        <div className="flex space-x-3">
          <div className="flex-1 flex items-center border-2 border-gray-100 rounded-[10px] px-3 py-2 bg-gray-50 focus-within:border-blue-200 transition-colors">
            <Search size={18} className="text-[#00baf2] mr-2" />
            <input 
              type="text" 
              placeholder="Search or filter payments" 
              className="flex-1 outline-none text-[15px] bg-transparent text-gray-800 placeholder-gray-500"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <button className="p-2 border-2 border-gray-100 rounded-[10px] bg-gray-50 hover:bg-gray-100 transition-colors flex items-center justify-center">
            <SlidersHorizontal size={20} className="text-[#00baf2]" />
          </button>
        </div>
      </div>

      <div className="px-4 space-y-6 mt-4">
        {historyData.map(group => {
          const filteredItems = group.items.filter(item => item.route.toLowerCase().includes(query.toLowerCase()));
          if (filteredItems.length === 0) return null;
          
          return (
            <div key={group.id}>
              <h3 className="font-bold text-gray-900 text-[14px] mb-2">{group.month}</h3>
              <div className="space-y-0">
                {filteredItems.map((item, idx) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={idx} 
                    className="flex justify-between items-center py-4 border-b border-gray-100 last:border-0"
                  >
                    <div className="flex space-x-3 items-center">
                      <div className="w-11 h-11 rounded-full border border-gray-200 flex items-center justify-center bg-white flex-shrink-0 relative overflow-hidden shadow-sm">
                         <img src="/local/brts-removebg-preview.png" className="w-7 h-7 object-contain" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 text-[15px]">{item.route}</p>
                        <p className="text-xs text-gray-500 mt-1">{item.date}</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end pl-2 flex-shrink-0">
                      <span className="font-bold text-gray-900 text-[15px]">&#8377;{item.amount}</span>
                      {item.status === 'Failed' && (
                        <span className="text-[11px] font-semibold text-red-500 flex items-center mt-1 bg-red-50 px-1.5 py-0.5 rounded">
                          <span className="w-1.5 h-1.5 bg-red-500 rounded-full mr-1"></span> Failed
                        </span>
                      )}
                      {item.status === 'Success' && (
                        <span className="text-[10px] font-medium text-gray-400 mt-1 flex items-center">
                          Paid from <img src="/local/download.png" className="w-4 h-3 object-contain ml-1 grayscale opacity-60" />
                        </span>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  );
};

export default HistoryList;
