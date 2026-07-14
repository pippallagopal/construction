import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BaseChartDirective, provideCharts, withDefaultRegisterables } from 'ng2-charts';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './authentication/login/login.component';
import { RegisterComponent } from './authentication/register/register.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { UploadBlueprintComponent } from './upload-blueprint/upload-blueprint.component';
import { ProjectsComponent } from './projects/projects.component';
import { AiAnalysisComponent } from './ai-analysis/ai-analysis.component';
import { DetectedElementsComponent } from './detected-elements/detected-elements.component';
import { ReportsComponent } from './reports/reports.component';
import { ViolationsComponent } from './violations/violations.component';
import { ViolationDetailsComponent } from './violation-details/violation-details.component';
import { EnhancedBlueprintComponent } from './enhanced-blueprint/enhanced-blueprint.component';
import { TicketsComponent } from './tickets/tickets.component';
import { UsersComponent } from './users/users.component';
import { NavbarComponent } from './shared/navbar/navbar.component';
import { SidebarComponent } from './shared/sidebar/sidebar.component';
import { FooterComponent } from './shared/footer/footer.component';
import { LoaderComponent } from './shared/loader/loader.component';
import { PageNotFoundComponent } from './shared/page-not-found/page-not-found.component';
import { SearchPipe } from './shared/search.pipe';
import { StatusPipe } from './shared/status.pipe';
import { HighlightDirective } from './shared/highlight.directive';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    RegisterComponent,
    DashboardComponent,
    UploadBlueprintComponent,
    ProjectsComponent,
    AiAnalysisComponent,
    DetectedElementsComponent,
    ReportsComponent,
    ViolationsComponent,
    ViolationDetailsComponent,
    EnhancedBlueprintComponent,
    TicketsComponent,
    UsersComponent,
    NavbarComponent,
    SidebarComponent,
    FooterComponent,
    LoaderComponent,
    PageNotFoundComponent,
    SearchPipe,
    StatusPipe,
    HighlightDirective
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BaseChartDirective
  ],
  providers: [
    provideCharts(withDefaultRegisterables())
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
