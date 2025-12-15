import { Component } from '@angular/core';
import { CommonModule} from "@angular/common";
import { Apiservice } from '../apiservice';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-card',
  imports: [CommonModule, RouterLink],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  // repeat = Array.from({length:2});
  product:any=[]=[];
  constructor(private apiservice:Apiservice){}
  ngOnInit(){
    this.apiservice.getProduct().subscribe((data:any)=>{
      this.product= data;
      console.log(this.product);
    })
  }
}
