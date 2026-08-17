from fastapi import APIRouter
from app.models.schemas import DemandPredictionRequest, RouteOptimizationRequest, RecommendationResponse
from app.services.optimizer import predict_demand, optimize_route, generate_recommendations

router = APIRouter()

@router.get('/health')
def health():
    return {'status': 'ok', 'service': 'sunu-eco-ai'}

@router.post('/predict-demand')
def predict_demand_route(payload: DemandPredictionRequest):
    items = [zone.model_dump() for zone in payload.zones]
    return predict_demand(items)

@router.post('/optimize-route')
def optimize_route_route(payload: RouteOptimizationRequest):
    stops = [stop.model_dump() for stop in payload.stops]
    return optimize_route(stops)

@router.post('/recommendations')
def recommendations(payload: DemandPredictionRequest):
    zones = [zone.model_dump() for zone in payload.zones]
    return generate_recommendations(zones)
