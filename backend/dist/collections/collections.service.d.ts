export type MissionStatus = 'assigned' | 'in_progress' | 'completed';
export interface MissionItem {
    id: string;
    agentId: string;
    title: string;
    zone: string;
    status: MissionStatus;
    priority: number;
    estimatedTime: number;
    route: Array<{
        name: string;
        latitude: number;
        longitude: number;
    }>;
}
export declare class CollectionsService {
    findMissions(): MissionItem[];
    updateMissionStatus(id: string, status: MissionStatus): MissionItem | null;
}
