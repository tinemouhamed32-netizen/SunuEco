export type UserRole = 'citizen' | 'agent' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface ReportItem {
  id: string;
  citizenId: string;
  title: string;
  description: string;
  category: string;
  location: string;
  latitude: number;
  longitude: number;
  status: string;
  priority: number;
  createdAt: string;
}

export interface MissionItem {
  id: string;
  agentId: string;
  title: string;
  zone: string;
  status: string;
  priority: number;
  estimatedTime: number;
  route: Array<{ name: string; latitude: number; longitude: number }>;
}

export interface DashboardSummary {
  totalReports: number;
  resolvedReports: number;
  activeMissions: number;
  avgPriority: number;
  cityImpact: string;
  zones: Array<{ name: string; score: number; wasteVolume: number }>;
}
