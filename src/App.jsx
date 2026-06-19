import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import SelectCity from './SelectCity';
import BuyTicket from './BuyTicket';
import OldPage from './OldPage';
import TicketQR from './TicketQR';
import TicketDetails from './TicketDetails';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<SelectCity />} />
        <Route path="/buy-ticket" element={<BuyTicket />} />
        <Route path="/old-page" element={<OldPage />} />
        <Route path="/ticket" element={<TicketQR />} />
        <Route path="/ticket/details" element={<TicketDetails />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
