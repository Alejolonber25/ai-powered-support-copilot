# python-api

**URL:** https://ai-powered-support-copilot.onrender.com

### API Endpoints

#### `GET /health`
Health check endpoint used by the deployment platform to verify that the
service is running correctly.  
Returns a simple status response and does not depend on external services.

**Response example:**
```json
{
  "status": "ok"
}
````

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
  "ticket_id": "uuid-string",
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
