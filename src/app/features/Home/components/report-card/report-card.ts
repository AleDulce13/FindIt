import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Reporte } from '../../models/reporte.models';
import { CommonModule, DatePipe } from '@angular/common';

@Component({
  selector: 'app-report-card',
  imports: [CommonModule,DatePipe],
  templateUrl: './report-card.html',
  styleUrl: './report-card.scss',
})
export class ReportCard {
   @Input({ required: true }) reporte!: Reporte;

  @Output() verDetalle = new EventEmitter<number>();

  abrirDetalle(): void {
    this.verDetalle.emit(this.reporte.id);
  }
}
