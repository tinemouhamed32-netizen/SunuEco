export declare class RoutesService {
    optimize(): {
        routeId: string;
        totalDistanceKm: number;
        estimatedDurationMin: number;
        optimizedStops: {
            name: string;
            priority: number;
            latitude: number;
            longitude: number;
        }[];
        recommendation: string;
    };
}
