import { RoutesService } from './routes.service';
export declare class RoutesController {
    private readonly routesService;
    constructor(routesService: RoutesService);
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
