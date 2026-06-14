import { Component, EventEmitter, input, Input, output, Output } from '@angular/core';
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

  // Manera Legacy Output
  // @Output()
  // public onIncrementQuantity = new EventEmitter<number>();

  // Manera moderna con señales: notar el output en minúscula
  public onIncrementQuantity = output<number>({ }); // Dato: se puede enviar un objeto de configuraciones del output()

  public incrementQuantity(): void {
    this.onIncrementQuantity.emit( this.product().quantity + 1 );
  }

}
