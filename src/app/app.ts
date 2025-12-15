import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from "./navbar/navbar";
import { Footer } from './footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Navbar,Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  collegename="Amal Jyothi College of Engineering"
  person={
    name:'Alan Thomas',
    Email:"Abc@nig",
    phone:"7584933587"
  }
  protected readonly title = signal('project');
}
