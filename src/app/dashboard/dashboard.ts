import { Component } from '@angular/core';
import { Footer } from "./footer/footer";
import { MainContent } from "./main-content/main-content";
import { Navbar } from "./navbar/navbar";
import { Sidebar } from "./sidebar/sidebar";

@Component({
  selector: 'app-dashboard',
  imports: [Footer, MainContent, Navbar, Sidebar],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {

}
