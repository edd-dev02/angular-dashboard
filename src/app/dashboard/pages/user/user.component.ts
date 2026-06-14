import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop'
import { TitleComponent } from '@shared/title/title.component';
import type { User } from '@interfaces/request-response';
import { switchMap } from 'rxjs';
import { UsersService } from '@services/users.service';

@Component({
  selector: 'app-user',
  imports: [TitleComponent, CommonModule],
  template: `
    <app-title [title]="titleLabel()!"></app-title>

    @if( user() ) {

      <section>
        <img 
          [srcset]="'https://picsum.photos/100?random=' + user()?.id" 
          [alt]="user()?.first_name"
          class=""
        >

        <div>
          <h3>{{ user()?.first_name }} {{ user()?.last_name }}</h3>
          <p>{{ user()?.email }}</p>
        </div>
        
      </section>

    } @else {
      <p>Cargando información...</p>
    }
  `,
  styles: ``,
})
export default class UserComponent {

  private route = inject( ActivatedRoute );
  private usersService = inject( UsersService );

  // public user = signal< User | undefined>(undefined);
  public user = toSignal( // Toma un Observable y regresa una señal
    this.route.params.pipe(
      switchMap( ( { id } ) => this.usersService.getUserById( id ) )
    )
  )

  public titleLabel = computed(() => {

    if( this.user() ) {
      return `Información del usuario: ${this.user()?.first_name} ${this.user()?.last_name}`
    }

    return "Información del usuario"

  })


}
