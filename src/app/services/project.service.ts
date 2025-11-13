import { Injectable } from '@angular/core';
import { projects } from '../constant/dummy-data';
import { IProject } from '../model/project';

@Injectable({
  providedIn: 'root',
})
export class ProjectService {
  constructor() {}

  getProjectData(): IProject[] {
    return projects;
  }
}
