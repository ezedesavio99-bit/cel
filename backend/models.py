from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional, Literal
from datetime import datetime, timezone
import uuid


# Allowed enum-like literals
ModelName = Literal[
    "iPhone 16 Pro Max",
    "iPhone 16 Pro",
    "iPhone 15 Pro Max",
    "iPhone 15 Pro",
    "iPhone 14 Pro Max",
    "iPhone 14 Pro",
    "iPhone 14",
    "iPhone 13 Pro Max",
    "iPhone 13 Pro",
    "iPhone 13",
    "iPhone 12 Pro Max",
    "iPhone 12",
    "iPhone 11",
]

Capacity = Literal["64GB", "128GB", "256GB", "512GB", "1TB"]
Condition = Literal["Nuevo", "Usado excelente", "Usado muy bueno", "Reacondicionado"]
Availability = Literal["Disponible", "Reservado", "Vendido"]


class ProductSpecs(BaseModel):
    model_config = ConfigDict(extra="ignore")

    pantalla: str = ""
    chip: str = ""
    camara: str = ""
    bateria: str = ""
    conectividad: str = ""
    resistencia: str = ""
    peso: str = ""


class Product(BaseModel):
    model_config = ConfigDict(extra="ignore")

    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    slug: str
    model: ModelName
    capacity: Capacity
    color: str
    color_hex: str = "#1F2937"
    condition: Condition
    battery_health: Optional[int] = None  # percentage, only for used
    price_usd: float
    price_ars: Optional[float] = None
    availability: Availability = "Disponible"
    warranty_months: int = 6
    featured: bool = False
    images: List[str] = Field(default_factory=list)
    description: str = ""
    highlights: List[str] = Field(default_factory=list)
    specs: ProductSpecs = Field(default_factory=ProductSpecs)
    tags: List[str] = Field(default_factory=list)
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class ProductCreate(BaseModel):
    slug: str
    model: ModelName
    capacity: Capacity
    color: str
    color_hex: str = "#1F2937"
    condition: Condition
    battery_health: Optional[int] = None
    price_usd: float
    price_ars: Optional[float] = None
    availability: Availability = "Disponible"
    warranty_months: int = 6
    featured: bool = False
    images: List[str] = Field(default_factory=list)
    description: str = ""
    highlights: List[str] = Field(default_factory=list)
    specs: ProductSpecs = Field(default_factory=ProductSpecs)
    tags: List[str] = Field(default_factory=list)


class ComparisonModel(BaseModel):
    model_config = ConfigDict(extra="ignore")

    model: str
    chip: str
    pantalla: str
    camara: str
    bateria: str
    capacidades: str
    precio_desde: str
    recomendado_para: str
    image: str = ""
