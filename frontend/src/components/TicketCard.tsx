import React from 'react';
import type { Ticket } from '../types/ticket';

interface Props {
  ticket: Ticket;
}

export const TicketCard: React.FC<Props> = ({ ticket }) => {
  const sentimentColor: Record<string, string> = {
    Positivo: 'text-green-600 bg-green-50 border-green-200',
    Neutral: 'text-gray-600 bg-gray-50 border-gray-200',
    Negativo: 'text-red-600 bg-red-50 border-red-200',
    Pending: 'text-blue-500 bg-blue-50 border-blue-200 animate-pulse',
  };

  const isPending = !ticket.processed || !ticket.sentiment;
  const currentSentiment = isPending ? 'Pending' : ticket.sentiment;
  
  const containerClass = `border rounded-lg p-4 mb-3 shadow-sm transition-all duration-300 ${
    isPending ? 'border-blue-200 bg-blue-50/30' : 'bg-white'
  }`;

  return (
    <div className={containerClass}>
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-semibold text-lg text-gray-800">
            {ticket.category || 'Analizando categoría...'}
          </h3>
          <p className="text-sm text-gray-500 mt-1">ID: {ticket.id.slice(0, 8)}...</p>
        </div>

        <span
          className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide border ${
            sentimentColor[currentSentiment] || sentimentColor['Neutral']
          }`}
        >
          {isPending ? 'Procesando IA...' : ticket.sentiment}
        </span>
      </div>

      <p className="mt-3 text-gray-700 leading-relaxed">{ticket.description}</p>
      
      <div className="mt-4 flex items-center justify-between text-xs text-gray-400">
        <span>{new Date(ticket.created_at).toLocaleString()}</span>
        {isPending && (
            <span className="flex items-center gap-1 text-blue-500">
                <svg className="animate-spin h-3 w-3" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Esperando análisis
            </span>
        )}
      </div>
    </div>
  );
};