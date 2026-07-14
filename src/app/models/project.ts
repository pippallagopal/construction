export interface Project {
  id: string;
  name: string;
  status: 'Compliant' | 'Non-Compliant' | 'In Review';
  violations: number;
  tickets: number;
  createdAt: Date;
}
