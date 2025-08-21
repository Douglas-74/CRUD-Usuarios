import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Usuario {
	id: number;
	nombre: string;
	email: string;
	password: string;
	rol: string;
	edad: number;
	sexo: string;
	creado: Date;
	modificado: Date
}

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {
	
	private apiURL = "http://localhost:8080/api/usuarios";
	
  	constructor(private http: HttpClient) { }
	
	// Obtener todos los usuarios
	getUsuarios(): Observable<Usuario[]> {
		return this.http.get<Usuario[]>(this.apiURL);
	}

	// Verificar si email existe
	checkEmail(email: string): Observable<boolean> {
		return this.http.get<boolean>(`${this.apiURL}/existe?email=${email}`);
	}

	// Agregar usuario
	addUsuario(usuario: Usuario): Observable<Usuario> {
		return this.http.post<Usuario>(`${this.apiURL}/crear`, usuario);
	}

	// Modificar usuario por ID
	updateUsuario(id: number, usuario: Usuario): Observable<Usuario> {
		return this.http.put<Usuario>(`${this.apiURL}/${id}`, usuario);
	}

	// Eliminar usuario por ID
	deleteUsuario(id: number): Observable<void> {
		return this.http.delete<void>(`${this.apiURL}/${id}`);
	}

	// Loguear
	login(email: string, password: string): Observable<Usuario> {
		return this.http.post<Usuario>(`${this.apiURL}/login`, { email, password });
	}
}