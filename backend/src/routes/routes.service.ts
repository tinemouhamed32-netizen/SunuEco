import { Injectable } from '@nestjs/common';

@Injectable()
export class RoutesService {
  optimize() {
    return {
      routeId: 'rt-2026-08',
      totalDistanceKm: 18.4,
      estimatedDurationMin: 96,
      optimizedStops: [
        { name: 'Plateau', priority: 5, latitude: 14.6937, longitude: -17.4441 },
        { name: 'Avenue Lamine Gueye', priority: 4, latitude: 14.691, longitude: -17.447 },
        { name: 'Mbour Centre', priority: 3, latitude: 14.421, longitude: -16.958 },
      ],
      recommendation: 'Prioriser les zones de forte densité avant l’heure de pointe.',
    };
  }
}
