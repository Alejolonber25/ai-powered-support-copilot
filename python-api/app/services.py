import logging
from supabase import create_client, Client
from langchain_google_genai import ChatGoogleGenerativeAI
from app.config import settings
from app.models import TicketAnalysis, TicketResponse, Category, Sentiment
from app.prompts import ticket_processing_prompt, parser
from app.exceptions import DatabaseError

logger = logging.getLogger(__name__)

supabase: Client = create_client(settings.SUPABASE_URL, settings.SUPABASE_KEY)

llm = ChatGoogleGenerativeAI(
    model=settings.LLM_MODEL,
    temperature=0,
    google_api_key=settings.GOOGLE_API_KEY,
    max_retries=2,
)

chain = ticket_processing_prompt | llm | parser


async def process_ticket_ai(description: str) -> TicketAnalysis:
    try:
        logger.info("Invoking LLM for analysis")
        return await chain.ainvoke({"description": description})
    except Exception as e:
        logger.error(f"LLM Processing failed: {e}")
        # Here I am handling any error that occurs while processing the ticket with the AI.
        # For now, I return a default result so that the workflow continues without interruption.
        # In a production environment, I could choose to raise my custom exception
        # (TicketProcessingError) so that these cases are flagged for manual review.
        return TicketAnalysis(category=Category.TECNICO, sentiment=Sentiment.NEUTRAL)


async def update_ticket_db(ticket_id: str, analysis: TicketAnalysis) -> TicketResponse:
    try:
        data = {
            "category": analysis.category.value,
            "sentiment": analysis.sentiment.value,
            "processed": True,
        }

        response = supabase.table("tickets").update(data).eq("id", ticket_id).execute()

        if not response.data:
            raise DatabaseError(f"Ticket {ticket_id} not found or update failed")

        return TicketResponse(
            id=ticket_id,
            category=analysis.category,
            sentiment=analysis.sentiment,
            processed=True,
        )
    except Exception as e:
        logger.error(f"Supabase error: {e}")
        raise DatabaseError(str(e))
