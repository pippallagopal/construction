import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { LoginComponent } from './authentication/login/login.component';
import { RegisterComponent } from './authentication/register/register.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ProjectsComponent } from './projects/projects.component';
import { UploadBlueprintComponent } from './upload-blueprint/upload-blueprint.component';
import { AiAnalysisComponent } from './ai-analysis/ai-analysis.component';
import { DetectedElementsComponent } from './detected-elements/detected-elements.component';
import { ReportsComponent } from './reports/reports.component';
import { ViolationsComponent } from './violations/violations.component';
import { ViolationDetailsComponent } from './violation-details/violation-details.component';
import { EnhancedBlueprintComponent } from './enhanced-blueprint/enhanced-blueprint.component';
import { TicketsComponent } from './tickets/tickets.component';
import { UsersComponent } from './users/users.component';
import { PageNotFoundComponent } from './shared/page-not-found/page-not-found.component';

const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'projects', component: ProjectsComponent },
  { path: 'upload-blueprint', component: UploadBlueprintComponent },
  { path: 'ai-analysis', component: AiAnalysisComponent },
  { path: 'detected-elements', component: DetectedElementsComponent },
  { path: 'reports', component: ReportsComponent },
  { path: 'violations', component: ViolationsComponent },
  { path: 'violation-details', component: ViolationDetailsComponent },
  { path: 'enhanced-blueprint', component: EnhancedBlueprintComponent },
  { path: 'tickets', component: TicketsComponent },
  { path: 'users', component: UsersComponent },
  { path: '**', component: PageNotFoundComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
