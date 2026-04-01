import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Order  } from './components/order/order';
import { Navbar } from './components/navbar/navbar';
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Order, Navbar, Footer],
  standalone: true,
  providers: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Courses');
}
