"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CollectionsService = void 0;
const common_1 = require("@nestjs/common");
const missions = [
    {
        id: 'm-001',
        agentId: 'u-002',
        title: 'Collecte route de Dakar Centre',
        zone: 'Plateau',
        status: 'assigned',
        priority: 5,
        estimatedTime: 90,
        route: [
            { name: 'Marché central', latitude: 14.6937, longitude: -17.4441 },
            { name: 'Avenue Lamine Gueye', latitude: 14.691, longitude: -17.447 },
            { name: 'Place de la Nation', latitude: 14.688, longitude: -17.45 },
        ],
    },
    {
        id: 'm-002',
        agentId: 'u-002',
        title: 'Collecte déchets plastiques',
        zone: 'Mbour',
        status: 'in_progress',
        priority: 4,
        estimatedTime: 75,
        route: [
            { name: 'Mbour Centre', latitude: 14.421, longitude: -16.958 },
            { name: 'Route de l’Arrondissement', latitude: 14.424, longitude: -16.962 },
        ],
    },
];
let CollectionsService = class CollectionsService {
    findMissions() {
        return missions;
    }
    updateMissionStatus(id, status) {
        const mission = missions.find((item) => item.id === id);
        if (!mission) {
            return null;
        }
        mission.status = status;
        return mission;
    }
};
exports.CollectionsService = CollectionsService;
exports.CollectionsService = CollectionsService = __decorate([
    (0, common_1.Injectable)()
], CollectionsService);
//# sourceMappingURL=collections.service.js.map