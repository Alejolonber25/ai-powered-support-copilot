# python-api

**URL:** https://ai-powered-support-copilot.onrender.com

## Setup & Run

Install dependencies:

```bash
pip install -r requirements.txt
````

Configure environment variables by creating a `.env` file

```env
SUPABASE_URL=your_supabase_project_url
SUPABASE_KEY=your_supabase_service_or_anon_key
LLM_MODEL=gemini-3-flash-preview
GOOGLE_API_KEY=your_google_api_key
```

Then run the service with:

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000 --app-dir  # python-api
```

## API Endpoints

#### `GET /health`

Health check endpoint used by the deployment platform to verify that the
service is running correctly.
Returns a simple status response and does not depend on external services.

**Response example:**

```json
{
  "status": "ok"
}
```

---

#### `POST /process-ticket`

Processes a support ticket using an LLM to determine its category and sentiment.

The endpoint:

* Receives the ticket description and its identifier
* Performs AI-based classification
* Updates the corresponding ticket record in Supabase
* Marks the ticket as processed

**Request body example:**

```json
{
  "id": "uuid-string",
  "description": "The application crashes when I try to upload a file."
}
```

**Response example:**

```json
{
  "category": "Técnico",
  "sentiment": "Negativo",
  "processed": true
}
```

