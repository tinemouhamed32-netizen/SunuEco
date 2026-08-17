export declare class DashboardService {
    getOverview(): {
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
    getMapData(): {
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
