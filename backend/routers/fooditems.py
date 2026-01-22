from datetime import datetime
import math
from typing import Annotated, Optional
from zoneinfo import ZoneInfo
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from starlette import status
from database import get_db
from models import FoodItems
from routers.auth import check_user_admin, get_current_user
from schemas import Availability, FoodCategory, FoodRequest, UserRole


router = APIRouter(
    prefix='/FoodItems',
    tags=['FoodItems']
)
db_dependency = Annotated[Session,Depends(get_db)]
user_dependency = Annotated[Session,Depends(get_current_user)]

@router.get("/")
async def get_food_items(db:db_dependency,
                         category_filter:Optional[FoodCategory]=None,
                         availablity_filter:Optional[Availability]=None,
                         min_price: Optional[float]=None,
                         max_price:Optional[float]=None,
                         limit:Optional[int]=10,
                         page:Optional[int]=1,
                         search:Optional[str]=None):
    query =db.query(FoodItems).filter(FoodItems.deleted==False)
    if category_filter != None :
        query=query.filter(FoodItems.category==category_filter)
    if availablity_filter != None:
        query=query.filter(FoodItems.is_available==availablity_filter)
    if min_price is not None:
        query=query.filter(FoodItems.price>=min_price)
    if max_price is not None:
        query=query.filter(FoodItems.price<=max_price)
    if search:
        query = query.filter(FoodItems.name.ilike(f"%{search}%"))
    total_count = query.count()
    if limit is not None:
        if page is not None and page>0:
            query=query.offset((page-1)*limit)
        query = query.limit(limit)
    
    return { 
        "items": query.all(),
        "total_count": total_count,
        "page": page,
        "limit": limit,
        "total_pages": math.ceil(total_count // limit + (1 if total_count % limit else 0)) if limit else 1
    }

@router.post("/")
async def add_food_items(db:db_dependency,
                         user:user_dependency,
                         food_request:FoodRequest):
    check_user_admin(user)
    new_food = FoodItems( **food_request.model_dump())
    db.add(new_food)
    db.commit()
    db.refresh(new_food)
    return new_food

@router.put("/")
async def update_food_item(db:db_dependency,
                           user:user_dependency,
                           food_id:int,
                           food_request:FoodRequest):
    check_user_admin(user)
    update_food=db.query(FoodItems).filter(FoodItems.deleted==False).filter(FoodItems.id==food_id).first()
    if not update_food:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,detail="Food Item Not Found")
    if food_request.name is not None:
        update_food.name=food_request.name
    if food_request.category is not None:
        update_food.category=FoodCategory(food_request.category)
    if food_request.price is not None:
        update_food.price = food_request.price
    if food_request.img_url is not None:
        update_food.img_url = food_request.img_url
    update_food.updated_at=datetime.now(ZoneInfo("Asia/Kolkata"))
    
    db.commit()
    db.refresh(update_food)
    return(update_food)

@router.delete("/")
async def delete_food_item(db:db_dependency,
                           user:user_dependency,
                           food_id:int):
    check_user_admin(user)
    food_item=db.query(FoodItems).filter(FoodItems.deleted==False).filter(FoodItems.id==food_id).first()
    if not food_item:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,detail="Food Not Found")
    food_item.deleted = True
    food_item.updated_at=datetime.now(ZoneInfo("Asia/Kolkata"))
    db.commit()
    db.refresh(food_item)
    return {"message":"Food item has been deleted"}

@router.patch("/")
async def update_availablity_food_item(db:db_dependency,
                                       user:user_dependency,
                                       food_id:int,
                                       availablity_request:Availability):
    check_user_admin(user)
    food_item = db.query(FoodItems).filter(FoodItems.deleted==False).filter(FoodItems.id==food_id).first()
    if not food_item:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,detail="Food not found")
    food_item.is_available=availablity_request
    food_item.updated_at=datetime.now(ZoneInfo("Asia/Kolkata"))
    db.commit()
    db.refresh(food_item)
    return food_item
    