from pydantic import BaseModel, ConfigDict, Field
from decimal import Decimal
from datetime import datetime

class ReviewCreate(BaseModel):
    rating: int = Field(..., ge=1, le=5, description="Rating b/w 1 & 5")
    comment: str | None = Field(None, max_length=1000, description="Comment for a Product")

class ReviewResponse(BaseModel):
    id: int
    product_id: int
    user_id: int
    reviewer_name: str
    rating: int
    comment: str | None = None
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)

class ProductReviewSummaryResponse(BaseModel):
    product_id: int
    average_rating: Decimal
    total_reviews: int
    items: list[ReviewResponse]
    page: int
    page_size: int
    pages: int