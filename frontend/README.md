# frontend

**URL:** https://dashing-alpaca-34b001.netlify.app

## Features

- **Real-time Updates**  
  Utilizes Supabase Subscriptions to reflect data changes instantly.

- **Responsive UI**  
  Clean interface with dynamic state handling (`Procesando` / `Positivo` / `Negativo` / `Neutro`).

- **Optimistic UI**  
  Immediate user feedback upon ticket creation.

---

## Setup & Run

### 1. Install dependencies

```bash
npm install
````

### 2. Configure Environment

Create a `.env` file in the project root:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_KEY=your_supabase_anon_key
```

