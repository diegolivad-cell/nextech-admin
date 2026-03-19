import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-clientes',
  imports: [CommonModule, FormsModule],
  templateUrl: './clientes.html',
  styleUrl: './clientes.css'
})
export class Clientes {
  busqueda = '';
  mostrarFormulario = false;
  nuevoCliente = { nombre: '', email: '', telefono: '', totalCompras: 0 };

  clientes = [
    { id: 1, nombre: 'Carlos Mendoza', email: 'carlos@gmail.com', telefono: '5555-1234', compras: 2, totalCompras: 16499 },
    { id: 2, nombre: 'Ana García', email: 'ana@gmail.com', telefono: '5555-5678', compras: 2, totalCompras: 14700 },
    { id: 3, nombre: 'Roberto Lima', email: 'roberto@gmail.com', telefono: '5555-9012', compras: 2, totalCompras: 6150 },
    { id: 4, nombre: 'María Pérez', email: 'maria@gmail.com', telefono: '5555-3456', compras: 1, totalCompras: 1800 },
    { id: 5, nombre: 'José Rodríguez', email: 'jose@gmail.com', telefono: '5555-7890', compras: 1, totalCompras: 12500 },
  ];

  clientesFiltrados() {
    return this.clientes.filter(c =>
      c.nombre.toLowerCase().includes(this.busqueda.toLowerCase()) ||
      c.email.toLowerCase().includes(this.busqueda.toLowerCase())
    );
  }

  guardarCliente() {
    this.clientes.push({
      id: this.clientes.length + 1,
      ...this.nuevoCliente,
      compras: 0
    });
    this.cancelar();
  }

  eliminarCliente(id: number) {
    this.clientes = this.clientes.filter(c => c.id !== id);
  }

  cancelar() {
    this.mostrarFormulario = false;
    this.nuevoCliente = { nombre: '', email: '', telefono: '', totalCompras: 0 };
  }
}