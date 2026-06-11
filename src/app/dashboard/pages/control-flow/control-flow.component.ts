import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { TitleComponent } from '@shared/title/title.component';

type Grade = 'A' | 'B' | 'F'

@Component({
  selector: 'app-control-flow',
  imports: [CommonModule, TitleComponent],
  templateUrl: './control-flow.component.html',
  styles: ``,
})
export default class ControlFlow {

  public showContent = signal(false);
  public grade = signal<Grade>('A');
  public frameworks = signal<string[]>(["Angular", "Vue", "Astro", "React"]);
  public frameworks2 = signal<string[]>([]);

  public toggleContent() {
    this.showContent.update(value => !value);
  }

}
