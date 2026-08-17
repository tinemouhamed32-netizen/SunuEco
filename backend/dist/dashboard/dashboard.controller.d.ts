import { DashboardService } from './dashboard.service';
export declare class DashboardController {
    private readonly dashboardService;
    constructor(dashboardService: DashboardService);
    overview(): {
        totalReports: number;
        resolvedReports: number;
        activeMissions: number;
        avgPriority: number;
        cityImpact: string;
        zones: {
            name: string;
            score: number;
            wasteVolume: number;
        }[];
    };
    map(): {
        hotspots: {
            name: string;
            latitude: number;
            longitude: number;
            severity: number;
        }[];
        collectionPoints: {
            name: string;
            latitude: number;
            longitude: number;
        }[];
    };
}
