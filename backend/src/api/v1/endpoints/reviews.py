import math
from fastapi import APIRouter, HTTPException, status, Query, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import func, select, desc
from sqlalchemy.orm import selectinload
from sqlalchemy.exc import IntegrityError

from ....core.database import get_db
from ....core.dependencies import get_current_user
from ....models.models import User, Product, Review, Order, OrderItem, OrderStatus
from ....schemas.review_schemas import ReviewCreate, ReviewResponse, ProductReviewSummaryResponse

router = APIRouter(
    prefix="/products",
    tags=["Product Reviews"]
)

@router.post("/{product_id}/reviews", response_model=ReviewResponse, status_code=status.HTTP_201_CREATED)
async def create_product_review(
    product_id: int,
    review_in: ReviewCreate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    prod_stmt = select(Product).where(Product.id == product_id, Product.is_active.is_(True))
    product = (await db.execute(prod_stmt)).scalar_one_or_none()
    if not product:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Product not found")

    verify_order_stmt = (
        select(Order.id)
        .join(OrderItem, OrderItem.order_id == Order.id)
        .where(Order.user_id == current_user.id,Order.status == OrderStatus.DELIVERED, OrderItem.product_id == product_id)
        .limit(1)
    )
    is_delivered = (await db.execute(verify_order_stmt)).scalar_one_or_none()
    if not is_delivered:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Verified Buyers Only")

    existing_review_stmt = select(Review.id).where(Review.user_id == current_user.id , Review.product_id == product_id)
    existing_review = (await db.execute(existing_review_stmt)).scalar_one_or_none()
    if existing_review:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Review Already Exists")

    new_review = Review(
        user_id= current_user.id,
        product_id = product_id,
        order_id=is_delivered,
        rating = review_in.rating,
        comment= review_in.comment,
    )
    db.add(new_review)

    try:
        await db.commit()
        await db.refresh(new_review)
    # except IntegrityError:
    #     await db.rollback()
    # raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Review Already Exists")
    except IntegrityError as e:
        await db.rollback()
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,detail=str(e.orig))
    
    return ReviewResponse(
        id=new_review.id,
        product_id=new_review.product_id,
        user_id=new_review.user_id,
        reviewer_name=current_user.full_name,
        rating=new_review.rating,
        comment=new_review.comment,
        created_at=new_review.created_at,
    )

@router.get("/{product_id}/reviews", response_model=ProductReviewSummaryResponse)
async def list_all_reviews(
    product_id: int,
    page: int = Query(1, ge=1, description="Page Number"),
    page_size: int = Query(10, ge=1, le=50, description="Reviews Per Page"),
    db: AsyncSession = Depends(get_db)
):
    prod_stmt = select(Product.id).where(Product.id == product_id)
    product = (await db.execute(prod_stmt)).scalar_one_or_none()
    if not product:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Product not found")

    stats_stmt = select(func.count(Review.id), func.coalesce(func.avg(Review.rating), 0.0),).where(Review.product_id == product_id)
    total_reviews, avg_rating = (await db.execute(stats_stmt)).one()

    offset = (page-1)*page_size
    reviews_stmt = (
        select(Review)
        .where(Review.product_id == product_id)
        .options(selectinload(Review.user))
        .order_by(desc(Review.created_at))
        .offset(offset)
        .limit(page_size)
    )
    reviews = (await db.execute(reviews_stmt)).scalars().all()

    items = [
        ReviewResponse(
            id=r.id,
            product_id=r.product_id,
            user_id=r.user_id,
            reviewer_name=r.user.full_name if r.user else "Customer",
            rating=r.rating,
            comment=r.comment,
            created_at=r.created_at,
        )
        for r in reviews
    ]

    total_pages = math.ceil(total_reviews/page_size) if total_reviews > 0 else 1

    return ProductReviewSummaryResponse(
        product_id=product_id,
        average_rating=round(float(avg_rating), 2),
        total_reviews=total_reviews,
        items=items,
        page=page,
        page_size=page_size,
        pages=total_pages,
    )

@router.delete("/{product_id}/reviews/{review_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_review(
    product_id: int,
    review_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)   
):
    stmt = select(Review).where(Review.id == review_id, Review.product_id == product_id)
    review = (await db.execute(stmt)).scalar_one_or_none()

    if not review:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Product not found")

    if review.user_id != current_user.id and current_user.role != "ADMIN":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN, detail="Access forbidden: You can only delete your own reviews.",
        )

    await db.delete(review)
    await db.commit()