from fastapi import FastAPI, APIRouter, HTTPException, Query
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone

from models import Product, ProductCreate
from seed_data import PRODUCTS, COMPARISON_MODELS


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI(title="Nova iPhone Store API")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# ------------------- HEALTH -------------------
@api_router.get("/")
async def root():
    return {"message": "Nova iPhone Store API", "status": "ok"}


# ------------------- STATUS (kept for template compat) -------------------
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class StatusCheckCreate(BaseModel):
    client_name: str


@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_obj = StatusCheck(**input.model_dump())
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    await db.status_checks.insert_one(doc)
    return status_obj


@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    items = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    for it in items:
        if isinstance(it.get('timestamp'), str):
            it['timestamp'] = datetime.fromisoformat(it['timestamp'])
    return items


# ------------------- PRODUCTS -------------------
def _serialize_product(doc: dict) -> dict:
    """Ensure datetime serialization & strip _id."""
    if not doc:
        return doc
    doc.pop('_id', None)
    if isinstance(doc.get('created_at'), datetime):
        doc['created_at'] = doc['created_at'].isoformat()
    return doc


async def _seed_products_if_empty():
    count = await db.products.count_documents({})
    if count > 0:
        logger.info(f"Products collection has {count} items - skipping seed.")
        return
    logger.info("Seeding products collection with starter catalog...")
    for p in PRODUCTS:
        product = Product(**p)
        doc = product.model_dump()
        doc['created_at'] = doc['created_at'].isoformat()
        await db.products.insert_one(doc)
    logger.info(f"Inserted {len(PRODUCTS)} products.")


@api_router.get("/products")
async def list_products(
    model: Optional[str] = Query(None),
    capacity: Optional[str] = Query(None),
    condition: Optional[str] = Query(None),
    color: Optional[str] = Query(None),
    availability: Optional[str] = Query(None),
    price_range: Optional[str] = Query(None, description="under_500 | 500_800 | 800_1200 | over_1200"),
    featured: Optional[bool] = Query(None),
    q: Optional[str] = Query(None, description="text search"),
    sort: Optional[str] = Query("featured", description="featured | price_asc | price_desc | newest"),
    limit: int = Query(60, ge=1, le=200),
):
    query: dict = {}
    if model:
        query['model'] = model
    if capacity:
        query['capacity'] = capacity
    if condition:
        query['condition'] = condition
    if color:
        query['color'] = {"$regex": color, "$options": "i"}
    if availability:
        query['availability'] = availability
    if featured is not None:
        query['featured'] = featured

    if price_range:
        ranges = {
            "under_500": {"$lt": 500},
            "500_800": {"$gte": 500, "$lte": 800},
            "800_1200": {"$gt": 800, "$lte": 1200},
            "over_1200": {"$gt": 1200},
        }
        if price_range in ranges:
            query['price_usd'] = ranges[price_range]

    if q:
        regex = {"$regex": q, "$options": "i"}
        query['$or'] = [
            {"model": regex},
            {"color": regex},
            {"slug": regex},
            {"tags": regex},
            {"description": regex},
            {"capacity": regex},
        ]

    cursor = db.products.find(query, {"_id": 0})

    sort_map = {
        "featured": [("featured", -1), ("price_usd", -1)],
        "price_asc": [("price_usd", 1)],
        "price_desc": [("price_usd", -1)],
        "newest": [("created_at", -1)],
    }
    cursor = cursor.sort(sort_map.get(sort, sort_map["featured"]))
    items = await cursor.to_list(limit)
    return [_serialize_product(it) for it in items]


@api_router.get("/products/filters")
async def get_filter_options():
    """Return canonical filter option lists for the catalog UI."""
    models_distinct = await db.products.distinct("model")
    colors_distinct = await db.products.distinct("color")
    return {
        "models": [
            "iPhone 16 Pro Max", "iPhone 16 Pro",
            "iPhone 15 Pro Max", "iPhone 15 Pro",
            "iPhone 14 Pro Max", "iPhone 14 Pro", "iPhone 14",
            "iPhone 13 Pro Max", "iPhone 13 Pro", "iPhone 13",
            "iPhone 12 Pro Max", "iPhone 12",
            "iPhone 11",
        ],
        "capacities": ["64GB", "128GB", "256GB", "512GB", "1TB"],
        "conditions": ["Nuevo", "Usado excelente", "Usado muy bueno", "Reacondicionado"],
        "colors": sorted(colors_distinct) if colors_distinct else [],
        "availabilities": ["Disponible", "Reservado", "Vendido"],
        "price_ranges": [
            {"id": "under_500", "label": "Menos de USD 500"},
            {"id": "500_800", "label": "USD 500 – 800"},
            {"id": "800_1200", "label": "USD 800 – 1200"},
            {"id": "over_1200", "label": "Más de USD 1200"},
        ],
        "available_models_in_db": sorted(models_distinct) if models_distinct else [],
    }


@api_router.get("/products/{slug}")
async def get_product(slug: str):
    doc = await db.products.find_one({"slug": slug}, {"_id": 0})
    if not doc:
        raise HTTPException(status_code=404, detail="Producto no encontrado")
    return _serialize_product(doc)


@api_router.get("/products/{slug}/related")
async def get_related(slug: str, limit: int = 4):
    base = await db.products.find_one({"slug": slug}, {"_id": 0})
    if not base:
        raise HTTPException(status_code=404, detail="Producto no encontrado")
    # Find products of similar model family or capacity
    family = base['model'].split(" ")[1]  # eg 15, 14, 13
    cursor = db.products.find(
        {
            "slug": {"$ne": slug},
            "$or": [
                {"model": {"$regex": family, "$options": "i"}},
                {"capacity": base['capacity']},
            ],
        },
        {"_id": 0},
    ).limit(limit)
    items = await cursor.to_list(limit)
    return [_serialize_product(it) for it in items]


@api_router.post("/products", response_model=Product)
async def create_product(input: ProductCreate):
    """Demo create endpoint (no auth — intended for future admin panel)."""
    product = Product(**input.model_dump())
    doc = product.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.products.insert_one(doc)
    return product


# ------------------- COMPARATOR -------------------
@api_router.get("/comparison")
async def get_comparison():
    return {"models": COMPARISON_MODELS}


# ------------------- ROUTER INCLUDE & MIDDLEWARE -------------------
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@app.on_event("startup")
async def on_startup():
    await _seed_products_if_empty()


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
