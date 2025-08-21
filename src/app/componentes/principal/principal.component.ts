import { Component } from '@angular/core';
import { Usuario, UsuarioService } from '../../servicios/usuario.service';

@Component({
  selector: 'app-principal',
  standalone: false,
  templateUrl: './principal.component.html',
  styleUrl: './principal.component.css'
})
export class PrincipalComponent {

  usuarios: Usuario[] = [];
  modalLogin: boolean = false;
  modalRegister: boolean = false;
  modalUpdated: boolean = false;

  smsErrorPass: string = "";

  newUser: any = {};

  constructor(private userService: UsuarioService) { }

  ngOnInit() {
    this.cargarUsuarios();
  }

  cargarUsuarios() {
    this.userService.getUsuarios().subscribe(
      data => this.usuarios = data,
    );
  }

  cerrarModal() {
    this.modalLogin = false;
    this.modalRegister = false;
    this.modalUpdated = false;
  }

  abrirModalLogin() {
    this.newUser = { email: '', password: '' };
    this.modalLogin = true;
    this.smsErrorPass = "";
  }

  abrirModalRegister() {
    this.newUser = { nombre: '', email: '', password: '', edad: null, sexo: '' };
    this.modalRegister = true;

    this.smsErrorPass = "";
  }

  abriModalUpdated(usuario: any) {
    this.newUser = { ...usuario };
    this.modalUpdated = true;

    this.smsErrorPass = "";
  }

  crearUsuario() {
    this.userService.addUsuario(this.newUser).subscribe(
      data => {
        alert("Usuario creado exitosamente.");
        this.cerrarModal();
        this.cargarUsuarios();
      },
      error => {
        this.smsErrorPass = "Error al crear el usuario. Verifique los datos.";
      }
    );
  }

  modificarUsuario() {
    this.userService.updateUsuario(this.newUser.id!, this.newUser).subscribe(() => {
      alert("Usuario modificado exitosamente.");
      this.cerrarModal();
      this.cargarUsuarios();
    })
  }

  eliminarUsuario(id: number) {
    this.userService.deleteUsuario(id).subscribe(() => {
      alert("Usuario eliminado exitosamente.");
      this.cargarUsuarios();
    })
  }

  iniciarSesion() {
    this.userService.login(this.newUser.email, this.newUser.password).subscribe(
      data => {
        alert(`Bienvenido ${data.nombre}`);
        this.cerrarModal();
      },
      error => {
        this.smsErrorPass = "Correo o contraseña incorrecta.";
      }
    );
  }
}
