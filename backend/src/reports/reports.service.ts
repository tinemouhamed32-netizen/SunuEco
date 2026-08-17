import { Injectable } from '@nestjs/common';

export type ReportStatus = 'submitted' | 'in_review' | 'accepted' | 'in_progress' | 'resolved';

export interface ReportItem {
  id: string;
  citizenId: string;
  title: string;
  description: string;
  category: string;
  location: string;
  latitude: number;
  longitude: number;
  status: ReportStatus;
  priority: number;
  createdAt: string;
  image?: string;
}

const reports: ReportItem[] = [
  {
    id: 'r-101',
    citizenId: 'u-001',
    title: 'Bac à ordures saturé',
    description: 'Le bac de déchets est complètement saturé près du marché central.',
    category: 'Municipal waste',
    location: 'Grand Dakar, Plateau',
    latitude: 14.6937,
    longitude: -17.4441,
    status: 'in_progress',
    priority: 4,
    createdAt: '2026-08-14T09:20:00Z',
  },
  {
    id: 'r-102',
    citizenId: 'u-001',
    title: 'Décharge sauvage',
    description: 'Accumulation de déchets plastiques et encombrants près de la route.',
    category: 'Illegal dumping',
    location: 'Dakar-Guédiawaye',
    latitude: 14.718,
    longitude: -17.451,
    status: 'accepted',
    priority: 5,
    createdAt: '2026-08-15T10:00:00Z',
  },
  {
    id: 'r-103',
    citizenId: 'u-004',
    title: 'Canal obstrué',
    description: 'Encombrement dans le canal principal lié aux déchets ménagers.',
    category: 'Drainage blockage',
    location: 'Mbour',
    latitude: 14.421,
    longitude: -16.958,
    status: 'submitted',
    priority: 3,
    createdAt: '2026-08-16T11:40:00Z',
  },
];

@Injectable()
export class ReportsService {
  findAll() {
    return reports;
  }

  findByCitizen(citizenId: string) {
    return reports.filter((report) => report.citizenId === citizenId);
  }

  create(data: Partial<ReportItem> & { citizenId: string; title: string; description: string }) {
    const item: ReportItem = {
      id: `r-${Date.now()}`,
      citizenId: data.citizenId,
      title: data.title,
      description: data.description,
      category: data.category ?? 'Others',
      location: data.location ?? 'Zone non précisée',
      latitude: data.latitude ?? 14.6937,
      longitude: data.longitude ?? -17.4441,
      status: 'submitted',
      priority: data.priority ?? 2,
      createdAt: new Date().toISOString(),
      image: data.image,
    };
    reports.unshift(item);
    return item;
  }

  updateStatus(reportId: string, status: ReportStatus) {
    const report = reports.find((item) => item.id === reportId);
    if (!report) {
      return null;
    }
    report.status = status;
    return report;
  }
}
