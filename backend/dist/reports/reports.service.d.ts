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
export declare class ReportsService {
    findAll(): ReportItem[];
    findByCitizen(citizenId: string): ReportItem[];
    create(data: Partial<ReportItem> & {
        citizenId: string;
        title: string;
        description: string;
    }): ReportItem;
    updateStatus(reportId: string, status: ReportStatus): ReportItem | null;
}
