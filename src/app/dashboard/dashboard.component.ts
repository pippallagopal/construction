import { Component, OnInit } from '@angular/core';
import { ChartConfiguration, ChartData, ChartType } from 'chart.js';
import { ProjectService } from '../services/project.service';
import { Project } from '../models/project';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  
  // Summary Cards Data
  summaryCards: any[] = [];
  recentProjects: any[] = [];

  // Doughnut Chart Configuration
  public doughnutChartLabels: string[] = [ 'Compliant', 'Non-Compliant', 'In Review' ];
  public doughnutChartData: ChartData<'doughnut'> = {
    labels: this.doughnutChartLabels,
    datasets: [{ data: [0, 0, 0], backgroundColor: ['#10B981', '#EF4444', '#F59E0B'], hoverBackgroundColor: ['#059669', '#DC2626', '#D97706'], borderWidth: 2 }]
  };
  public doughnutChartType: ChartType = 'doughnut';
  public doughnutChartOptions: any = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '75%',
    plugins: { legend: { display: false }, tooltip: { enabled: true } }
  };
  
  // Legend Data for HTML
  compliantCount = 0;
  nonCompliantCount = 0;
  inReviewCount = 0;
  overallCompliance = 0;

  constructor(private projectService: ProjectService) {}

  ngOnInit(): void {
    this.projectService.getProjects().subscribe(projects => {
      this.calculateMetrics(projects);
    });
  }

  private calculateMetrics(projects: Project[]) {
    const totalProjects = projects.length;
    this.compliantCount = projects.filter(p => p.status === 'Compliant').length;
    this.nonCompliantCount = projects.filter(p => p.status === 'Non-Compliant').length;
    this.inReviewCount = projects.filter(p => p.status === 'In Review').length;
    
    const totalViolations = projects.reduce((acc, p) => acc + p.violations, 0);
    const pendingTickets = projects.reduce((acc, p) => acc + p.tickets, 0);
    
    this.overallCompliance = totalProjects > 0 ? Math.round((this.compliantCount / totalProjects) * 100) : 0;

    this.summaryCards = [
      { title: 'Total Projects', value: totalProjects, icon: 'bi-folder', trend: '↑ 12% this month', trendColor: 'text-success', iconBg: 'bg-primary text-primary bg-opacity-10' },
      { title: 'Compliant Projects', value: this.compliantCount, icon: 'bi-check-circle', trend: '↑ 40% this month', trendColor: 'text-success', iconBg: 'bg-success text-success bg-opacity-10' },
      { title: 'Total Violations', value: totalViolations, icon: 'bi-exclamation-triangle', trend: '↓ 15% this month', trendColor: 'text-danger', iconBg: 'bg-danger text-danger bg-opacity-10' },
      { title: 'Pending Tickets', value: pendingTickets, icon: 'bi-ticket-detailed', trend: '↑ 45% this month', trendColor: 'text-success', iconBg: 'bg-warning text-warning bg-opacity-10' }
    ];

    this.doughnutChartData.datasets[0].data = [this.compliantCount, this.nonCompliantCount, this.inReviewCount];
    
    // Update chart reference (trigger change detection if needed for ng2-charts)
    this.doughnutChartData = { ...this.doughnutChartData };

    this.recentProjects = projects.slice(0, 5).map(p => ({
      name: p.name,
      status: p.status,
      statusClass: p.status === 'Compliant' ? 'text-success' : p.status === 'Non-Compliant' ? 'text-danger' : 'text-warning'
    }));
  }
}
