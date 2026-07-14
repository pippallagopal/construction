import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Project } from '../models/project';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {

  private mockProjects: Project[] = [
    { id: 'P001', name: 'Commercial Complex', status: 'Compliant', violations: 0, tickets: 0, createdAt: new Date() },
    { id: 'P002', name: 'Residential Building A', status: 'Non-Compliant', violations: 5, tickets: 2, createdAt: new Date() },
    { id: 'P003', name: 'Office Building', status: 'In Review', violations: 1, tickets: 1, createdAt: new Date() },
    { id: 'P004', name: 'Shopping Mall', status: 'Compliant', violations: 0, tickets: 0, createdAt: new Date() },
    { id: 'P005', name: 'Industrial Shed', status: 'Non-Compliant', violations: 3, tickets: 1, createdAt: new Date() }
  ];

  constructor() { }

  getProjects(): Observable<Project[]> {
    return of(this.mockProjects);
  }
}
