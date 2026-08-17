import { CollectionsService, MissionStatus } from './collections.service';
declare class UpdateMissionDto {
    status: MissionStatus;
}
export declare class CollectionsController {
    private readonly collectionsService;
    constructor(collectionsService: CollectionsService);
    getMissions(): import("./collections.service").MissionItem[];
    updateStatus(id: string, dto: UpdateMissionDto): import("./collections.service").MissionItem | null;
}
export {};
