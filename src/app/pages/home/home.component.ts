import { Component } from '@angular/core';
import { ProjectRowComponent } from "../../components/project-row/project-row.component";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [ProjectRowComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

}
