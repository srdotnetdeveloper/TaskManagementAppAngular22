import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NgStyle } from '../../node_modules/@angular/common/types/_common_module-chunk';

@Component({
  imports: [RouterOutlet, NgStyle],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('TaskManagement');
}
