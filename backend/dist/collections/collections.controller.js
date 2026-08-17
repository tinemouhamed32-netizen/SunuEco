"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CollectionsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const collections_service_1 = require("./collections.service");
class UpdateMissionDto {
    status;
}
let CollectionsController = class CollectionsController {
    collectionsService;
    constructor(collectionsService) {
        this.collectionsService = collectionsService;
    }
    getMissions() {
        return this.collectionsService.findMissions();
    }
    updateStatus(id, dto) {
        return this.collectionsService.updateMissionStatus(id, dto.status);
    }
};
exports.CollectionsController = CollectionsController;
__decorate([
    (0, common_1.Get)('missions'),
    (0, swagger_1.ApiOperation)({ summary: 'Lister les missions d’une collecte' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Missions collectées' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], CollectionsController.prototype, "getMissions", null);
__decorate([
    (0, common_1.Patch)('missions/:id/status'),
    (0, swagger_1.ApiOperation)({ summary: 'Mettre à jour le statut d’une mission' }),
    (0, swagger_1.ApiBody)({ type: UpdateMissionDto }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, UpdateMissionDto]),
    __metadata("design:returntype", void 0)
], CollectionsController.prototype, "updateStatus", null);
exports.CollectionsController = CollectionsController = __decorate([
    (0, swagger_1.ApiTags)('collections'),
    (0, common_1.Controller)('collections'),
    __metadata("design:paramtypes", [collections_service_1.CollectionsService])
], CollectionsController);
//# sourceMappingURL=collections.controller.js.map