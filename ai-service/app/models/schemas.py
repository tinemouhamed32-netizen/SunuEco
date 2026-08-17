from pydantic import BaseModel
from typing import List, Optional


class ZoneInput(BaseModel):
    name: str
    waste_volume: float
    priority: int
    density: float


class DemandPredictionRequest(BaseModel):
    zones: List[ZoneInput]


class RouteStop(BaseModel):
    name: str
    latitude: float
    longitude: float
    priority: int


class RouteOptimizationRequest(BaseModel):
    stops: List[RouteStop]


class RecommendationItem(BaseModel):
    zone: str
    action: str
    confidence: float


class RecommendationResponse(BaseModel):
    recommendations: List[RecommendationItem]
