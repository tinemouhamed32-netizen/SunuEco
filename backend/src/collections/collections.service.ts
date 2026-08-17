import { Injectable } from '@nestjs/common';

export type MissionStatus = 'assigned' | 'in_progress' | 'completed';

export interface MissionItem {
  id: string;
  agentId: string;
  title: string;
  zone: string;
  status: MissionStatus;
  priority: number;
  estimatedTime: number;
  route: Array<{ name: string; latitude: number; longitude: number }>;
}

const missions: MissionItem[] = [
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

@Injectable()
export class CollectionsService {
  findMissions() {
    return missions;
  }

  updateMissionStatus(id: string, status: MissionStatus) {
    const mission = missions.find((item) => item.id === id);
    if (!mission) {
      return null;
    }
    mission.status = status;
    return mission;
  }
}
