import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms'


@Component({
  selector: 'app-product-list',
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent {
  iceCream: any='';
   products = [
    {id:1, name:"Chocolate Ice Cream Tub",price:"P50",kCal:"20kg",size:"large",expiration:"August 6, 2027",stock: 20},
    {id:2, name:"Strawberry Ice Cream Tub",price:"P60",kCal:"26kg",size:"large",expiration:"August 1, 2024", stock: 40},
    {id:3, name:"Matcha Ice Cream Tub",price:"P80",kCal:"30kg",size:"small",expiration:"May 14, 2027", stock: 40},
    {id:4, name:"Wintermelon Ice Cream Tub",price:"P90",kCal:"34kg",size:"large",expiration:"August 6, 2025", stock: 0},
    {id:5, name:"Mango Graham Ice Cream Tub",price:"P100",kCal:"60kg",size:"medium",expiration:"January 8, 2027" , stock: 0},
   ];

   addedCart = [

   ]

   get filteredProducts(){
     return this.products.filter(
       p=>(p.name.toLowerCase()).includes(this.iceCream.toLowerCase())
       );
   }

   addToCart(productName:never,price:never){
     this.addedCart.push(productName,price); 
   }
}
