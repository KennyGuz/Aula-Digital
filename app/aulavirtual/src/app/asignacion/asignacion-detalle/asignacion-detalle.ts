import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AsignacionService } from '../../share/services/api/asignacion.service';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-asignacion-detalle',
  standalone: false,
  templateUrl: './asignacion-detalle.html',
  styleUrl: './asignacion-detalle.css',
})
export class AsignacionDetalle implements OnInit, OnDestroy {

  private destroy$ = new Subject<void>();

  asignacion: any = null;
  cargando = true;

  constructor(
    private route: ActivatedRoute,
    private asignacionService: AsignacionService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.cargarDetalle(id);
  }

  cargarDetalle(id: number) {
    this.asignacionService.getById(id)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          console.log("Detalle recibido:", data);
          this.asignacion = data;
          this.cargando = false;
        },
        error: err => {
          console.error("Error cargando detalle", err);
          this.cargando = false;
        }
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
