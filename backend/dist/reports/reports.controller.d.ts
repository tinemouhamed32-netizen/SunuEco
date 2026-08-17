import { ReportsService, ReportStatus } from './reports.service';
declare class CreateReportDto {
    citizenId: string;
    title: string;
    description: string;
    category?: string;
    location?: string;
    latitude?: number;
    longitude?: number;
    priority?: number;
    image?: string;
}
declare class UpdateStatusDto {
    status: ReportStatus;
}
export declare class ReportsController {
    private readonly reportsService;
    constructor(reportsService: ReportsService);
    getAll(): import("./reports.service").ReportItem[];
    getMy(citizenId: string): import("./reports.service").ReportItem[];
    create(dto: CreateReportDto): import("./reports.service").ReportItem;
    updateStatus(id: string, dto: UpdateStatusDto): import("./reports.service").ReportItem | null;
}
export {};
