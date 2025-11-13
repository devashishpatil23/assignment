import { Component, Input } from '@angular/core';
import { IProjectHistory } from '../../model/project';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-history-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './history-list.component.html',
  styleUrls: ['./history-list.component.scss'],
})
export class HistoryListComponent {
  @Input() historyList: IProjectHistory[] = [];
}
