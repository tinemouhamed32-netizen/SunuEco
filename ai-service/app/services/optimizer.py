from math import sqrt
from typing import List, Dict, Any


def score_zone(zone: Dict[str, Any]) -> float:
    waste_score = (zone.get('waste_volume', 0) / 500) * 0.45
    density_score = zone.get('density', 0) * 0.35
    priority_score = zone.get('priority', 1) / 5 * 0.20
    return round(waste_score + density_score + priority_score, 3)


def predict_demand(zones: List[Dict[str, Any]]) -> Dict[str, Any]:
    items = []
    for zone in zones:
        items.append({
            'name': zone['name'],
            'waste_volume': zone.get('waste_volume', 0),
            'priority': zone.get('priority', 1),
            'density': zone.get('density', 0),
            'prediction_score': score_zone(zone),
            'recommended_trucks': max(1, int(zone.get('priority', 1) + zone.get('density', 0) * 2)),
        })
    return {'zones': items, 'high_priority_zones': [item['name'] for item in items if item['prediction_score'] >= 0.7]}


def optimize_route(stops: List[Dict[str, Any]]) -> Dict[str, Any]:
    sorted_stops = sorted(stops, key=lambda stop: (-stop.get('priority', 1), stop.get('name', '')))
    total_distance = 0.0
    previous = sorted_stops[0]
    for stop in sorted_stops[1:]:
        dx = stop['latitude'] - previous['latitude']
        dy = stop['longitude'] - previous['longitude']
        total_distance += sqrt(dx * dx + dy * dy) * 100
        previous = stop

    return {
        'route_id': 'ai-opt-01',
        'optimized_stops': sorted_stops,
        'total_distance_km': round(total_distance, 2),
        'estimated_duration_min': max(30, int(len(sorted_stops) * 18 + 30)),
        'recommendation': 'Prioriser les points à fort impact et densité élevée avant les heures de pointe.',
    }


def generate_recommendations(zones: List[Dict[str, Any]]) -> Dict[str, Any]:
    suggestions = []
    for zone in zones:
        if zone.get('priority', 1) >= 4:
            suggestions.append({
                'zone': zone['name'],
                'action': 'Augmenter la fréquence de collecte et renforcer la vigilance sur la zone.',
                'confidence': round(min(0.99, 0.65 + zone.get('priority', 1) * 0.08), 2),
            })
    return {'recommendations': suggestions or [{'zone': 'Dakar Centre', 'action': 'Renforcer la collecte sur la zone la plus dense', 'confidence': 0.72}]}
