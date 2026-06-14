import { Component, OnDestroy, signal } from '@angular/core';
import { ProductCardComponent } from './ui/product-card/product-card.component';
import { Product } from '@interfaces/product';
import { interval, take, tap } from 'rxjs';

@Component({
  selector: 'app-input-output',
  imports: [ProductCardComponent],
  templateUrl: './input-output.component.html',
  styleUrl: './input-output.component.css',
})
export default class InputOutput implements OnDestroy {

  ngOnDestroy(): void {
    
    this.intervalSubscription.unsubscribe(); // Importante para liberar memoria

  }
  
  public products = signal<Product[]>([
    {
      id: 1,
      name: "Product 1",
      quantity: 0
    },
    {
      id: 2,
      name: "Product 2",
      quantity: 0
    },
    {
      id: 3,
      name: "Product 3",
      quantity: 0
    },
  ])

  private intervalSubscription = interval( 1000 ).pipe(

    tap( () => {
      this.products.update( (products => [
        ...products,
        {
          id: products.length + 1,
          name: `Product ${products.length + 1}`,
          quantity: 0
        }
      ]) )
    }),
    take( 9 ) // El take le dice al Observable: después de 9 emisiones limpia todo y ya no hagas nada más

  ).subscribe();

  public updateProduct(product: Product, newQuantity: number) {

    this.products.update( (products) => 
      products.map((p) => 
        p.id === product.id ? { ...p, quantity: newQuantity} : p
      )
    );

  }

}