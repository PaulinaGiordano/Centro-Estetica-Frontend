import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ClientesService } from '../../services/clientes.service';
import { Cliente } from '../../models/modelos';

@Component({
  selector: 'app-clientes-admin',
  imports: [FormsModule, RouterLink],
  templateUrl: './clientes.html',
  styleUrl: './clientes.css',
})
export class ClientesAdmin {
  clientes = signal<Cliente[]>([]);
  editando = signal<Cliente | null>(null);
  error = signal('');

  constructor(private clientesService: ClientesService) {
    this.cargar();
  }

  cargar() {
    this.clientesService.listar().subscribe((datos) => this.clientes.set(datos));
  }

  editar(cliente: Cliente) {
    this.editando.set(cliente);
    this.error.set('');
  }

  cancelar(formulario: HTMLFormElement) {
    this.editando.set(null);
    this.error.set('');
    formulario.reset();
  }

  guardar(
    nombre: string,
    apellido: string,
    email: string,
    telefono: string,
    contra: string,
    formulario: HTMLFormElement,
  ) {
    const actual = this.editando();
    const pedido = actual
      ? this.clientesService.modificar(actual.idCliente, { nombre, apellido, email, telefono })
      : this.clientesService.crear({ nombre, apellido, email, telefono, contra });

    pedido.subscribe({
      next: () => {
        this.editando.set(null);
        this.error.set('');
        formulario.reset();
        this.cargar();
      },
      error: (e) => this.error.set(e.error?.mensaje || 'No se pudo guardar el cliente'),
    });
  }

  borrar(id: number) {
    this.clientesService.borrar(id).subscribe({
      next: () => {
        this.error.set('');
        this.cargar();
      },
      error: (e) => this.error.set(e.error?.mensaje || 'No se pudo borrar el cliente'),
    });
  }
}
