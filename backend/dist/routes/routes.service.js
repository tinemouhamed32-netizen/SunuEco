"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoutesService = void 0;
const common_1 = require("@nestjs/common");
let RoutesService = class RoutesService {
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
};
exports.RoutesService = RoutesService;
exports.RoutesService = RoutesService = __decorate([
    (0, common_1.Injectable)()
], RoutesService);
//# sourceMappingURL=routes.service.js.map