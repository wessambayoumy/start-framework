import { Component } from '@angular/core';

@Component({
  selector: 'app-portfolio',
  imports: [],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.css'
})
export class Portfolio {

  srcLayer: string = ""
  flag: boolean = true;
  imgs: string[] = [
    "poert1.png", "port2.png", "port3.png",
    "poert1.png", "port2.png", "port3.png"
  ]

  hide(e: EventTarget | null, img: HTMLImageElement): void {
    if (e == img) return;
    this.flag = true;


  }


}
