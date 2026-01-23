from enum import Enum
from pydantic import BaseModel, Field


class Category(str, Enum):
    TECNICO = "Técnico"
    FACTURACION = "Facturación"
    COMERCIAL = "Comercial"


class Sentiment(str, Enum):
    POSITIVO = "Positivo"
    NEUTRAL = "Neutral"
    NEGATIVO = "Negativo"


class TicketAnalysis(BaseModel):
    category: Category = Field(description="Classification of the ticket")
    sentiment: Sentiment = Field(description="Detected sentiment")


class TicketRequest(BaseModel):
    id: str = Field(..., description="Supabase UUID")
    description: str = Field(..., min_length=5, description="Ticket content")


class TicketResponse(BaseModel):
    id: str
    category: Category
    sentiment: Sentiment
    processed: bool
