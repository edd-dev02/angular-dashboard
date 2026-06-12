import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { TitleComponent } from '@shared/title/title.component';

@Component({
  selector: 'app-change-detection',
  imports: [TitleComponent, CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-title title="Change Detection"></app-title>

    <pre>{{ frameworkAsSignal() | json }}</pre>
    <pre>{{ frameworkAsProperty | json }}</pre>

    <h2 class="text-2xl">Valor actual del frameworkAsSignal: {{ currentFramework() }}</h2>

  `,
  styles: ``,
})
export default class ChangeDetection {

  public frameworkAsSignal = signal({
    name: "Angular",
    releaseDate: 2016
  });

  public frameworkAsProperty = {
    name: "Angular",
    releaseDate: 2016
  };

  public currentFramework = computed(
    () => `Change detection - ${ this.frameworkAsSignal().name }`
  )

  constructor() {
    setTimeout(() => {

      // this.frameworkAsProperty.name = "React";
      this.frameworkAsSignal.update(value => ({
        ...value,
        name: "React"
      }))

      console.log("Hecho")
      
    }, 3000);
  }

}
