import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {
  ventas = [
    { cliente: 'Carlos Mendoza', producto: 'MacBook Air M3', total: '8,999', estado: 'Completada' },
    { cliente: 'Ana García', producto: 'iPhone 15 Pro', total: '7,500', estado: 'Completada' },
    { cliente: 'Roberto Lima', producto: 'PlayStation 5', total: '5,500', estado: 'Completada' },
    { cliente: 'María Pérez', producto: 'Sony WH-1000XM5', total: '1,800', estado: 'Completada' },
    { cliente: 'José Rodríguez', producto: 'Dell XPS 15', total: '12,500', estado: 'Completada' },
  ];

  stockBajo = [
    { nombre: 'PlayStation 5', stock: 5 },
    { nombre: 'Xbox Series X', stock: 7 },
    { nombre: 'MacBook Air M3', stock: 9 },
    { nombre: 'Dell XPS 15', stock: 8 },
  ];
}