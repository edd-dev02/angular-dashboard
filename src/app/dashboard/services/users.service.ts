import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { environment } from '@environments/environments';
import type { User, UserResponse, UsersResponse } from '@interfaces/request-response';
import { delay, map, tap } from 'rxjs';

interface State {
  users: User[];
  loading: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class UsersService {

  private http = inject(HttpClient);

  /*
 * # crea una propiedad privada nativa de JavaScript.
 * Es más segura que `private` porque no puede accederse
 * desde fuera de la clase ni en tiempo de ejecución.
 */
  #state = signal<State>({
    loading: true,
    users: []
  });

  public users = computed( () => this.#state().users ); // Acceder a los resultados de los usuarios
  public loading = computed( () => this.#state().loading );

  constructor() {

    this.http.get<UsersResponse>(environment.baseUrl, {
      headers: {
        'x-api-key': environment.api_key
      }
    })
      .pipe(delay(1500))
      .subscribe(res => {

        console.log(res);

        this.#state.set({
          loading: false,
          users: res.data
        })
      })

  }

  getUserById(id: string) {

    return this.http.get<UserResponse>(`${ environment.baseUrl }/${ id }`, {
      headers: {
        'x-api-key': environment.api_key
      }
    })
      .pipe(
        delay( 1500 ),
        map( resp => resp.data )
      )
      
  }

}
