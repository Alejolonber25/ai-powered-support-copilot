class TicketProcessingError(Exception):
    """Raised when the AI processing fails."""

    pass


class DatabaseError(Exception):
    """Raised when Supabase operations fail."""

    pass
