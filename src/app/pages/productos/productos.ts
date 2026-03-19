import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-productos',
  imports: [CommonModule, FormsModule],
  templateUrl: './productos.html',
  styleUrl: './productos.css'
})
export class Productos {
  busqueda = '';
  mostrarFormulario = false;
  productoEditando: any = null;

  nuevoProducto = { nombre: '', categoria: '', precio: 0, stock: 0 };

  productos = [
    { id: 1, nombre: 'MacBook Air M3', categoria: 'Laptops', precio: 8999, stock: 10 },
    { id: 2, nombre: 'Dell XPS 15', categoria: 'Laptops', precio: 12500, stock: 8 },
    { id: 3, nombre: 'iPhone 15 Pro', categoria: 'Smartphones', precio: 7500, stock: 15 },
    { id: 4, nombre: 'Samsung Galaxy S24 Ultra', categoria: 'Smartphones', precio: 8200, stock: 20 },
    { id: 5, nombre: 'Sony WH-1000XM5', categoria: 'Audio', precio: 1800, stock: 30 },
    { id: 6, nombre: 'AirPods Pro 2', categoria: 'Audio', precio: 1600, stock: 25 },
    { id: 7, nombre: 'PlayStation 5', categoria: 'Gaming', precio: 5500, stock: 5 },
    { id: 8, nombre: 'Xbox Series X', categoria: 'Gaming', precio: 5200, stock: 7 },
    { id: 9, nombre: 'Logitech MX Master 3S', categoria: 'Accesorios', precio: 650, stock: 40 },
    { id: 10, nombre: 'Monitor LG UltraWide 34"', categoria: 'Accesorios', precio: 4200, stock: 10 },
  ];

  productosFiltrados() {
    return this.productos.filter(p =>
      p.nombre.toLowerCase().includes(this.busqueda.toLowerCase()) ||
      p.categoria.toLowerCase().includes(this.busqueda.toLowerCase())
    );
  }

  guardarProducto() {
    if (this.productoEditando) {
      const index = this.productos.findIndex(p => p.id === this.productoEditando.id);
      this.productos[index] = { ...this.productoEditando, ...this.nuevoProducto };
    } else {
      this.productos.push({
        id: this.productos.length + 1,
        ...this.nuevoProducto
      });
    }
    this.cancelar();
  }

  editarProducto(producto: any) {
    this.productoEditando = producto;
    this.nuevoProducto = { ...producto };
    this.mostrarFormulario = true;
  }

  eliminarProducto(id: number) {
    this.productos = this.productos.filter(p => p.id !== id);
  }

  cancelar() {
    this.mostrarFormulario = false;
    this.productoEditando = null;
    this.nuevoProducto = { nombre: '', categoria: '', precio: 0, stock: 0 };
  }
}