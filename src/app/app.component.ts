import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProjectRowComponent } from "./components/project-row/project-row.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ProjectRowComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'securelayer7-assignment';
}
