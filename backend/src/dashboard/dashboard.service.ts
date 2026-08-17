import { Injectable } from '@nestjs/common';

@Injectable()
export class DashboardService {
  getOverview() {
    return {
      totalReports: 124,
      resolvedReports: 81,
      activeMissions: 14,
      avgPriority: 3.8,
      cityImpact: 'Très positif',
      zones: [
        { name: 'Dakar Centre', score: 92, wasteVolume: 480 },
        { name: 'Guédiawaye', score: 78, wasteVolume: 360 },
        { name: 'Mbour', score: 66, wasteVolume: 240 },
      ],
    };
  }

  getMapData() {
    return {
      hotspots: [
        { name: 'Plateau', latitude: 14.6937, longitude: -17.4441, severity: 5 },
        { name: 'Guédiawaye', latitude: 14.718, longitude: -17.451, severity: 4 },
        { name: 'Mbour', latitude: 14.421, longitude: -16.958, severity: 3 },
      ],
      collectionPoints: [
        { name: 'Point centre', latitude: 14.695, longitude: -17.446 },
        { name: 'Point sud', latitude: 14.71, longitude: -17.453 },
      ],
    };
  }
}
