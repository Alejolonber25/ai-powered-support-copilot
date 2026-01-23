import React from 'react';
import type { Ticket } from '../types/ticket';
import { TicketCard } from './TicketCard';

interface Props {
  tickets: Ticket[];
}

export const TicketList: React.FC<Props> = ({ tickets }) => {
  if (!tickets.length) return <p>No tickets yet</p>;
  return (
    <div>
      {tickets.map((ticket) => (
        <TicketCard key={ticket.id} ticket={ticket} />
      ))}
    </div>
  );
};
