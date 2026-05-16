import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { ApiResponse } from '../../shared/models/api-response.model';
import { Tarea } from '../../shared/models/tarea.model';
import { TareaCreate } from '../../shared/models/tarea-create.model';
import { TareaUpdate } from '../../shared/models/tarea-update.model';

@Injectable({
  providedIn: 'root'
})
export class TareaService {

  private readonly apiUrl =
    'https://tareas-api-back-fah8g3bbb0fjb7fn.centralus-01.azurewebsites.net/api';

  constructor(private http: HttpClient) {}

  // LISTAR
  getTareas(): Observable<ApiResponse<Tarea[]>> {

    return this.http.get<ApiResponse<Tarea[]>>(
      `${this.apiUrl}/getTareas?t=${new Date().getTime()}`
    );
  }

  // OBTENER POR ID
  getTareaById(id: number): Observable<ApiResponse<Tarea>> {

    return this.http.get<ApiResponse<Tarea>>(
      `${this.apiUrl}/getTareasId/${id}?t=${new Date().getTime()}`
    );
  }

  // CREAR
  crearTarea(data: TareaCreate): Observable<ApiResponse<Tarea>> {

    return this.http.post<ApiResponse<Tarea>>(
      `${this.apiUrl}/crearTarea`,
      data
    );
  }

  // ACTUALIZAR
  actualizarTarea(
    id: number,
    data: TareaUpdate
  ): Observable<ApiResponse<Tarea>> {

    return this.http.put<ApiResponse<Tarea>>(
      `${this.apiUrl}/actualizarTarea/${id}`,
      data
    );
  }

  // COMPLETAR
  completarTarea(id: number): Observable<ApiResponse<null>> {

    return this.http.put<ApiResponse<null>>(
      `${this.apiUrl}/completarTarea/${id}`,
      {}
    );
  }
}