import logging
from contextlib import asynccontextmanager
from fastapi import FastAPI, HTTPException, status
from app.models import TicketRequest, TicketResponse
from app.services import process_ticket_ai, update_ticket_db
from app.exceptions import DatabaseError

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("api")


@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("Service starting...")
    yield
    logger.info("Service shutting down...")


app = FastAPI(title="AI Ticket Copilot", version="1.0.0", lifespan=lifespan)


@app.get("/health", status_code=200)
def health_check():
    return {"status": "ok"}


@app.post("/process-ticket", response_model=TicketResponse)
async def process_ticket_endpoint(ticket: TicketRequest):
    try:
        analysis = await process_ticket_ai(ticket.description)
        result = await update_ticket_db(ticket.id, analysis)
        return result

    except DatabaseError as e:
        raise HTTPException(
            status_code=(
                status.HTTP_404_NOT_FOUND
                if "not found" in str(e)
                else status.HTTP_500_INTERNAL_SERVER_ERROR
            ),
            detail=str(e),
        )
    except Exception as e:
        logger.critical(f"Unhandled error: {e}")
        raise HTTPException(status_code=500, detail="Internal Server Error")
