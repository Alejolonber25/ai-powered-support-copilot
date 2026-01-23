from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import PydanticOutputParser
from app.models import TicketAnalysis, Category, Sentiment

parser = PydanticOutputParser(pydantic_object=TicketAnalysis)

CATEGORY_DEFINITIONS = {
    Category.TECNICO: "Problemas de hardware, conexión a internet lenta, cortes, fallas de equipos o configuración de software.",
    Category.FACTURACION: "Dudas sobre facturas, cobros indebidos, reembolsos, métodos de pago o errores administrativos.",
    Category.COMERCIAL: "Solicitudes de cambio de plan, nuevas contrataciones, cancelaciones de servicio o información de ventas.",
}

SENTIMENT_DEFINITIONS = {
    Sentiment.POSITIVO: "Expresa gratitud, satisfacción, felicidad o emoción por el servicio.",
    Sentiment.NEUTRAL: "Consultas objetivas, reportes informativos o descripciones del problema sin carga emocional fuerte.",
    Sentiment.NEGATIVO: "Expresa frustración, enojo, quejas por mal servicio, amenazas de cancelación o sarcasmo.",
}


def format_definitions(definitions_dict):
    """
    Convert the dictionary of definitions into a formatted list of strings.
    """
    return "\n".join(
        [f"- **{key.value}**: {desc}" for key, desc in definitions_dict.items()]
    )


SYSTEM_TEMPLATE = """
Eres un experto Analista de Soporte al Cliente con IA.
Tu tarea es clasificar tickets de soporte y analizar el sentimiento del cliente.

### REGLAS DE CATEGORIZACIÓN:
{category_rules}

### GUÍA DE SENTIMIENTO:
{sentiment_rules}

### ESTRATEGIA DE ANÁLISIS:
1. Analiza el texto del usuario cuidadosamente.
2. Si un ticket menciona múltiples temas (ej. falla técnica y solicitud de descuento), prioriza la **causa raíz** del problema.
3. Responde estrictamente en formato JSON.

{format_instructions}
"""

ticket_processing_prompt = ChatPromptTemplate.from_messages(
    [
        ("system", SYSTEM_TEMPLATE),
        ("human", "{description}"),
    ]
).partial(
    format_instructions=parser.get_format_instructions(),
    category_rules=format_definitions(CATEGORY_DEFINITIONS),
    sentiment_rules=format_definitions(SENTIMENT_DEFINITIONS),
)
