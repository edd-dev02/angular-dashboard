import { Component, input, Input } from '@angular/core';
import { Product } from '@interfaces/product';

@Component({
  selector: 'app-product-card',
  imports: [],
  templateUrl: './product-card.component.html',
})
export class ProductCardComponent {

  // Manera Legacy Input
  // @Input({ required: true }) public product!: Product; 

  // Manera moderna con señales: notar el input en minúscula
  public product = input.required<Product>({ }); // Dato: se puede enviar un objeto de configuraciones del input()

}
