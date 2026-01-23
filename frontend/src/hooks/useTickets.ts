import { useEffect, useState } from 'react';
import { supabase } from '../api/supabaseClient';
import type { RealtimePostgresChangesPayload } from '@supabase/supabase-js';
import type { Ticket } from '../types/ticket';

export const useTickets = () => {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTickets = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('tickets')
        .select('*')
        .order('created_at', { ascending: false })
        .returns<Ticket[]>(); 
      
      if (error) console.error("Error fetching tickets:", error);
      if (data) setTickets(data);
      setLoading(false);
    };

    fetchTickets();

    console.log("Iniciando suscripción a canales...");
    
    const subscription = supabase
      .channel('tickets-realtime')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'tickets' },
        (payload: RealtimePostgresChangesPayload<Ticket>) => {
          console.log('Cambio detectado en Supabase:', payload);

          setTickets((prev) => {
            if (payload.eventType === 'DELETE') {
              return prev.filter(t => t.id !== payload.old.id);
            }

            const newTicket = payload.new as Ticket;

            const exists = prev.find((t) => t.id === newTicket.id);
            
            if (exists) {
              return prev.map((t) => (t.id === newTicket.id ? newTicket : t));
            } else {
              return [newTicket, ...prev];
            }
          });
        }
      )
      .subscribe((status) => {
        console.log("Estado de la suscripción:", status);
      });

    return () => {
      supabase.removeChannel(subscription);
    };
  }, []);

  return { tickets, loading };
};