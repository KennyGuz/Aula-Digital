import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { Subject, takeUntil } from 'rxjs';
import { EspecialidadModel } from '../../share/models/EspecialidadModel';
import { EtiquetaModel } from '../../share/models/EtiquetaModel';
import { TicketModel } from '../../share/models/TicketModel';
import { FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CategoriaService } from '../../share/services/api/categotia.service';
import { EtiquetaService } from '../../share/services/api/etiqueta.service';
import { EspecialidadService } from '../../share/services/api/especialidad.service';
import { TicketService } from '../../share/services/api/ticket.service';
import { CategoriaModel } from '../../share/models/CategoriaModel';
import { CategoriaEspecialidadService } from '../../share/services/api/categoriaespecialidad.service';
import { CategoriaEtiquetaService } from '../../share/services/api/categoriaetiqueta.service';
import { AcuerdoNivelServicioService } from '../../share/services/api/acuerdonivelsevicio.service';
import { AcuerdoNivelServicioModel } from '../../share/models/AcuerdoNivelServicioModel';

@Component({
  selector: 'app-categoria-form',
  standalone: false,
  templateUrl: './categoria-form.html',
  styleUrl: './categoria-form.css',
})
export class CategoriaForm implements OnInit, OnDestroy {
  // Subject para controlar la destrucción de suscripciones y evitar memory leaks
  private destroy$ = new Subject<void>();

  // Título del formulario, id del videojuego y bandera de creación/actualización
  titleForm = 'Crear';
  idCategoria: number | null = null;
  isCreate = true;

  // Listas de etiquetas y especialidades manejadas con Angular 20 signals
  etiquetasList = signal<EtiquetaModel[]>([]);
  especialidadesList = signal<EspecialidadModel[]>([]);
  acuerdoNivelServicioList = signal<AcuerdoNivelServicioModel[]>([]);
  ticketsRelacionadosList = signal<TicketModel[]>([]);

  // Formulario reactivo
  categoriaForm!: FormGroup;

  // Expresiones regulares para validaciones
  number4digits = /^\d{4}$/;
  number2decimals = /^[0-9]+[.,]{1,1}[0-9]{2,2}$/;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private vjService: CategoriaService,
    private etiquetaService: EtiquetaService,
    private acuerdoNivelServicioService: AcuerdoNivelServicioService,
    private especialidadService: EspecialidadService,
    private categoriaEspecialidadService: CategoriaEspecialidadService,
    private categoriaEtiquetaService: CategoriaEtiquetaService
  ) {}

  /**
   * Ciclo de vida OnInit: inicializa el formulario, carga listas y verifica si es actualización
   */
  ngOnInit(): void {
    this.initForm();
    this.loadEtiquetas();
    this.loadEspecialidades();
    this.loadAcuerdosNivelServicio();

    this.route.params.pipe(takeUntil(this.destroy$)).subscribe((params) => {
      this.idCategoria = params['id'] ?? null;
      this.isCreate = this.idCategoria === null;
      this.titleForm = this.isCreate ? 'Crear' : 'Actualizar';

      if (this.idCategoria) {
        this.vjService
          .getById(this.idCategoria)
          .pipe(takeUntil(this.destroy$))
          .subscribe((data) => this.patchFormValues(data));
      }
    });
  }

  private initForm(): void {
    this.categoriaForm = this.fb.group({
      id: [null],
      nombre: [null, [Validators.required, Validators.minLength(2)]],
      id_acuerdo_nivel_servicio: [null, [Validators.required]],
      etiquetas: [null, [Validators.required]],
      especialidades: [null, [Validators.required]],
    });
  }

  /**
   * Carga las etiquetas desde el API y actualiza la signal
   */
  private loadEtiquetas() {
    this.etiquetaService
      .get()
      .pipe(takeUntil(this.destroy$))
      .subscribe((data) => this.etiquetasList.set(data));
  }

  private loadEspecialidades() {
    this.especialidadService
      .get()
      .pipe(takeUntil(this.destroy$))
      .subscribe((data) => this.especialidadesList.set(data));
  }

  private loadAcuerdosNivelServicio() {
    this.acuerdoNivelServicioService
      .get()
      .pipe(takeUntil(this.destroy$))
      .subscribe((data) => {
        this.acuerdoNivelServicioList.set(data);
      });
  }

  /**
   * Carga los valores del formulario con los datos del videojuego a actualizar
   * @param data Datos del videojuego obtenidos del API
   */
  private patchFormValues(data: CategoriaModel) {
    this.categoriaForm.patchValue({
      id: data.id,
      nombre: data.nombre,
      id_acuerdo_nivel_servicio: Number(data.id_acuerdo_nivel_servicio),
      etiquetas: data.categoriaEtiqueta ? data.categoriaEtiqueta.map((ct) => ct.id_etiqueta) : [],
      especialidades: data.categoriaEspecialidad
        ? data.categoriaEspecialidad.map((ce) => ce.id_especialidad)
        : [],
    });
  }

  submitCategoria() {
    this.categoriaForm.markAllAsTouched();

    if (!this.categoriaForm.valid) {
      console.log('Error en el formulario');
      return;
    }

    const formValue = this.categoriaForm.value;

    const especialidadesSeleccionadas: number[] = formValue.especialidades;
    const etiquetasSeleccionadas: number[] = formValue.etiquetas;

    const payload = {
  id: formValue.id,
  nombre: formValue.nombre,
  id_acuerdo_nivel_servicio: formValue.id_acuerdo_nivel_servicio,

  // Estos nombres SÍ están en CategoriaModel
  categoriaEtiqueta: etiquetasSeleccionadas.map(id => ({
    id_etiqueta: id
  })),

  categoriaEspecialidad: especialidadesSeleccionadas.map(id => ({
    id_especialidad: id
  }))
} as any;


    if (this.isCreate) {
      this.vjService
        .create(payload)
        .pipe(takeUntil(this.destroy$)) //Mantiene la suscripción hasta que se termine el proceso (crear)
        //El subcribe espera la respuesta del servidor
        .subscribe({
          //El next es como un try catch
          next: (categoriaCreada) => {
            const id_categoria = categoriaCreada.id;
            especialidadesSeleccionadas.forEach((id_especialidad) => {
              this.categoriaEspecialidadService
                .create({ id_categoria, id_especialidad })
                .pipe(takeUntil(this.destroy$))
                .subscribe();
            });

            etiquetasSeleccionadas.forEach((id_etiqueta) => {
              this.categoriaEtiquetaService
                .create({ id_categoria, id_etiqueta })
                .pipe(takeUntil(this.destroy$))
                .subscribe();
            });
            this.onBack();
          },
          //Este seria un catch
          error: (error) => {
            console.error('Error al crear la categoría:', error);
          },
        });
    }
    // Por si es actualización
    else {
      // Armar payload con id y las relaciones en el formato que espera el backend
      const payloadUpdate = {
        id: formValue.id,
        nombre: formValue.nombre,
        id_acuerdo_nivel_servicio: formValue.id_acuerdo_nivel_servicio,
        categoriaEtiqueta: etiquetasSeleccionadas.map((id) => ({ id_etiqueta: id })),
        categoriaEspecialidad: especialidadesSeleccionadas.map((id) => ({ id_especialidad: id })),
      } as any;

      this.vjService
        .update(payloadUpdate)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: (categoriaActualizada) => {
            const id_categoria = formValue.id!; // id del form (asegurado)

            // Primero borramos relaciones previas en backend y luego las recreamos
            this.categoriaEspecialidadService
              .deleteByCategoria(id_categoria)
              .pipe(takeUntil(this.destroy$))
              .subscribe({
                next: () => {
                  // crear nuevas especialidades
                  especialidadesSeleccionadas.forEach((id_especialidad) => {
                    this.categoriaEspecialidadService
                      .create({ id_categoria, id_especialidad })
                      .pipe(takeUntil(this.destroy$))
                      .subscribe();
                  });
                },
              });

            this.categoriaEtiquetaService
              .deleteByCategoria(id_categoria)
              .pipe(takeUntil(this.destroy$))
              .subscribe({
                next: () => {
                  // crear nuevas etiquetas
                  etiquetasSeleccionadas.forEach((id_etiqueta) => {
                    this.categoriaEtiquetaService
                      .create({ id_categoria, id_etiqueta })
                      .pipe(takeUntil(this.destroy$))
                      .subscribe();
                  });
                },
              });

            this.onBack();
          },
          error: (err) => console.error('Error al actualizar categoría:', err),
        });
    }
  }

  /**
   * Resetea el formulario a valores iniciales
   */
  onReset() {
    this.categoriaForm.reset();
  }

  /**
   * Navega de regreso a la lista de videojuegos
   */
  onBack() {
    this.router.navigate(['/categoria']);
  }

  /**
   * Ciclo de vida OnDestroy: limpia las suscripciones para evitar memory leaks
   */
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
