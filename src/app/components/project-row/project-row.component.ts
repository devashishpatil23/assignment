import { Component, inject, OnInit } from '@angular/core';
import { ProjectListComponent } from '../project-list/project-list.component';
import { ProjectService } from '../../services/project.service';
import { IProject } from '../../model/project';
import { HistoryModalComponent } from "../history-modal/history-modal.component";

@Component({
  selector: 'app-project-row',
  standalone: true,
  imports: [ProjectListComponent, HistoryModalComponent],
  templateUrl: './project-row.component.html',
  styleUrl: './project-row.component.scss',
})
export class ProjectRowComponent implements OnInit {
  projectService = inject(ProjectService);

  projects: IProject[] = [];
  ngOnInit(): void {
    this.projects = this.projectService.getProjectData();
  }
}
