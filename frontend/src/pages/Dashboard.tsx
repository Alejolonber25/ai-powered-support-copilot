import React from 'react';
import { useTickets } from '../hooks/useTickets';
import { TicketList } from '../components/TicketList';
import { TicketForm } from '../components/TicketForm';

export const Dashboard: React.FC = () => {
  const { tickets, loading } = useTickets();

  return (
    <div className="max-w-3xl mx-auto p-4 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">AI Support Co-Pilot</h1>
      
      <TicketForm />

      <h2 className="text-xl font-semibold mb-3 text-gray-700">Tickets Recientes</h2>
      
      {loading ? (
        <p className="text-center text-gray-500 mt-10">Cargando tickets...</p>
      ) : (
        <TicketList tickets={tickets} />
      )}
    </div>
  );
};