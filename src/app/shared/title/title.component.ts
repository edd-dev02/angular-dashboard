import { booleanAttribute, Component, Input } from '@angular/core';

@Component({
  selector: 'app-title',
  imports: [],
  templateUrl: './title.component.html',
  styleUrl: './title.component.css',
})
export class TitleComponent {

  @Input({ required: true }) // Es obligatorio mandar el valor
  public title!: string;

  @Input({ transform: booleanAttribute }) 
  public withShadow: boolean = false;


}
