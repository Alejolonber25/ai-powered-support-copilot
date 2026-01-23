import React, { useState } from 'react';
import { supabase } from '../api/supabaseClient';

export const TicketForm: React.FC = () => {
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;

    setIsSubmitting(true);

    try {
      const { error } = await supabase
        .from('tickets')
        .insert([
          { 
            description, 
            processed: false
          }
        ]);

      if (error) throw error;
      
      setDescription('');
    } catch (error) {
      console.error('Error creating ticket:', error);
      alert('Error al crear el ticket');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-8 bg-white p-4 rounded-lg shadow-sm border">
      <h2 className="text-lg font-semibold mb-3">Nuevo Ticket de Soporte</h2>
      <textarea
        className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none resize-none"
        rows={3}
        placeholder="Describe tu problema aquí"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        disabled={isSubmitting}
      />
      <div className="mt-2 flex justify-end">
        <button
          type="submit"
          disabled={isSubmitting || !description.trim()}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50 transition-colors"
        >
          {isSubmitting ? 'Enviando...' : 'Crear Ticket'}
        </button>
      </div>
    </form>
  );
};