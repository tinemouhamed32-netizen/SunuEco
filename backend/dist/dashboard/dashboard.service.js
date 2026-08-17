"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DashboardService = void 0;
const common_1 = require("@nestjs/common");
let DashboardService = class DashboardService {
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
};
exports.DashboardService = DashboardService;
exports.DashboardService = DashboardService = __decorate([
    (0, common_1.Injectable)()
], DashboardService);
//# sourceMappingURL=dashboard.service.js.map