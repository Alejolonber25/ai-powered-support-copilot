export interface Ticket {
  id: string;
  description: string;
  category: 'Técnico' | 'Facturación' | 'Comercial';
  sentiment: 'Positivo' | 'Neutral' | 'Negativo';
  processed: boolean;
  created_at: string;
}
