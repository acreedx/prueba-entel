import { Component } from '@angular/core';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';

@Component({
  selector: 'app-generador-reportes',
  templateUrl: './generador-reportes.component.html',
  styleUrls: ['./generador-reportes.component.css'],
})
export class GeneradorReportesComponent {
  usuarios = [
    {
      id: 1,
      nombre: 'Juan Pérez',
      email: 'juan.perez@example.com',
      rol: 'Admin',
    },
    {
      id: 2,
      nombre: 'María López',
      email: 'maria.lopez@example.com',
      rol: 'Editor',
    },
    {
      id: 3,
      nombre: 'Carlos Ramírez',
      email: 'carlos.ramirez@example.com',
      rol: 'Usuario',
    },
    {
      id: 4,
      nombre: 'Ana Torres',
      email: 'ana.torres@example.com',
      rol: 'Usuario',
    },
    {
      id: 5,
      nombre: 'Luis Gómez',
      email: 'luis.gomez@example.com',
      rol: 'Moderador',
    },
  ];
  generarPDF() {
    const doc = new jsPDF();

    doc.text('Reporte de Usuarios', 14, 15);

    autoTable(doc, {
      startY: 20,
      head: [['ID', 'Nombre', 'Email', 'Rol']],
      body: this.usuarios.map((u) => [u.id, u.nombre, u.email, u.rol]),
    });

    doc.save('usuarios.pdf');
  }
  verPDF() {
    const doc = new jsPDF();

    doc.text('Reporte de Usuarios', 14, 15);

    autoTable(doc, {
      startY: 20,
      head: [['ID', 'Nombre', 'Email', 'Rol']],
      body: this.usuarios.map((u) => [u.id, u.nombre, u.email, u.rol]),
    });
    doc.output('bloburl'); // devuelve una URL
    window.open(doc.output('bloburl'), '_blank');
  }
  // === Generar Excel ===
  generarExcel() {
    const worksheet = XLSX.utils.json_to_sheet(this.usuarios);
    const workbook = { Sheets: { data: worksheet }, SheetNames: ['data'] };
    const excelBuffer = XLSX.write(workbook, {
      bookType: 'xlsx',
      type: 'array',
    });
    const data = new Blob([excelBuffer], { type: 'application/octet-stream' });
    saveAs(data, 'usuarios.xlsx');
  }
  // === Generar CSV ===
  generarCSV() {
    const cabecera = Object.keys(this.usuarios[0]).join(',') + '\n';
    const filas = this.usuarios
      .map((u) => `${u.id},${u.nombre},${u.email},${u.rol}`)
      .join('\n');
    const csv = '\ufeff' + cabecera + filas;
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    saveAs(blob, 'usuarios.csv');
  }
}
