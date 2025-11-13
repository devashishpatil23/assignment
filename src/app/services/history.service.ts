import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { IProjectHistory } from '../model/project';

@Injectable({
  providedIn: 'root',
})
export class HistoryService {
  constructor() {}

  historyList = new BehaviorSubject<IProjectHistory[]>([]);
  historyList$ = this.historyList.asObservable();

  showModal = new BehaviorSubject<boolean>(false);
  showModal$ = this.showModal.asObservable();

  setHistoryList(list: IProjectHistory[]) {
    this.historyList.next(list);
  }

  setshowModel(value: boolean) {
    this.showModal.next(value);
  }
}
