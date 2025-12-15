import { Component } from '@angular/core';
import { ActivatedRoute, Data, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Apiservice } from '../apiservice';

@Component({
  selector: 'app-single-listview',
  imports: [CommonModule, RouterLink],
  templateUrl: './single-listview.html',
  styleUrl: './single-listview.css',
})
export class SingleListview {
singleproduct: any;
constructor(private route:ActivatedRoute,private apiservice:Apiservice){}
  ngOnInit(){
    const productid=this.route.snapshot.paramMap.get('titleid');
    if(productid){
      this.apiservice.getSingleProduct(productid).subscribe((data)=>
      {
        this.singleproduct=data;
        console.log(data);})
    }
  }
}