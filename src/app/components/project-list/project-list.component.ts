import { Component, inject, Input } from '@angular/core';
import { IProject, IProjectHistory } from '../../model/project';
import { CommonModule } from '@angular/common';
import { HistoryService } from '../../services/history.service';

@Component({
  selector: 'app-project-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './project-list.component.html',
  styleUrl: './project-list.component.scss',
})
export class ProjectListComponent {
  historyService = inject(HistoryService);
  @Input() projects: IProject[] = [];

  viewHistory(list: IProjectHistory[]) {
    this.historyService.setHistoryList(list);
    this.historyService.setshowModel(true);
  }
}
