import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-menu-bar',
  templateUrl: './menu-bar.component.html',
  styleUrls: ['./menu-bar.component.css']
})
export class MenuBarComponent implements OnInit {

  socialLinks = [
    { name: 'LINKEDIN', url: 'https://www.linkedin.com/in/henrique-augusto-5aa974281/' },
    { name: 'GITHUB', url: 'https://github.com/AG13Y' }
  ];

  isDarkTheme = false;

  toggleTheme() {
    this.isDarkTheme = !this.isDarkTheme;
    const body = document.body;
    if (this.isDarkTheme) {
      body.classList.add('dark-theme');
      body.classList.remove('light-theme');
    } else {
      body.classList.add('light-theme');
      body.classList.remove('dark-theme');
    }
  }

  constructor() { }

  ngOnInit(): void {}

}
