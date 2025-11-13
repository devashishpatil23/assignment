import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { HistoryListComponent } from '../history-list/history-list.component';
import { HistoryService } from '../../services/history.service';
import { IProjectHistory } from '../../model/project';
import { CommonModule } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { pipe } from 'rxjs';

@Component({
  selector: 'app-history-modal',
  standalone: true,
  imports: [HistoryListComponent, CommonModule],
  templateUrl: './history-modal.component.html',
  styleUrls: ['./history-modal.component.scss'],
})
export class HistoryModalComponent implements OnInit {
  historyService = inject(HistoryService);
  showModal: boolean = false;
  historyList: IProjectHistory[] = [];
  private desRef = inject(DestroyRef);
  ngOnInit(): void {
    this.loadProjectHistory();
    this.getModalVisibility();
  }
  private loadProjectHistory(): void {
    this.historyService.historyList$
      .pipe(takeUntilDestroyed(this.desRef))
      .subscribe({
        next: (list: IProjectHistory[]) => {
          this.historyList = list;
        },
      });
  }

  closeModel() {
    this.historyService.setHistoryList([]);
    this.historyService.setshowModel(false);
  }
  getModalVisibility() {
    this.historyService.showModal$
      .pipe(takeUntilDestroyed(this.desRef))
      .subscribe({
        next: (value: boolean) => {
          this.showModal = value;
        },
      });
  }
}
