import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { User } from '@interfaces/request-response';

interface State {
  users: User[];
  loading: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class UsersService {

  private http = inject ( HttpClient );

  /*
 * # crea una propiedad privada nativa de JavaScript.
 * Es más segura que `private` porque no puede accederse
 * desde fuera de la clase ni en tiempo de ejecución.
 */
#state = signal<State>({
  loading: true,
  users: []
});

constructor() {
  console.log("Cargando data");
}
  
}
