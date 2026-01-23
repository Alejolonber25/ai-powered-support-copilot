# supabase

This directory contains the database schema and security configuration for the project.

## Design Notes

- For simplicity and faster iteration, tickets are inserted directly from the frontend using Supabase. In a production environment, this would be handled by a backend service to enforce authentication, stricter RLS policies, input validation, rate limiting, and protection against abuse.
  
  This approach was intentionally chosen to keep the scope focused on AI processing and real-time integration.

- A Supabase webhook triggers an n8n workflow that orchestrates the call to the AI microservice. The service always responds with JSON, and when a ticket is classified as negative, it includes a notification flag to trigger an alert (future).