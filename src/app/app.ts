import { Component, signal } from '@angular/core';
import { Menu } from "../app/components/menu/menu";

import { HttpClient } from '@angular/common/http';
import { RouterOutlet } from '@angular/router';



@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Menu, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('ticketing');

  
}
