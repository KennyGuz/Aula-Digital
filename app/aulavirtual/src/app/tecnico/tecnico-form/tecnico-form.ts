import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { Subject, takeUntil } from 'rxjs';
import { EspecialidadModel } from '../../share/models/EspecialidadModel';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { UsuarioService } from '../../share/services/api/usuario.service';
import { EspecialidadService } from '../../share/services/api/especialidad.service';
import { UsuarioModel } from '../../share/models/UsuarioModel';
import { TecnicoService } from '../../share/services/api/tecnico.service';
import { TecnicoEspecialidadService } from '../../share/services/api/tecnicoespecialidad.service';

@Component({
  selector: 'app-tecnico-form',
  standalone: false,
  templateUrl: './tecnico-form.html',
  styleUrl: './tecnico-form.css',
})
export class TecnicoForm implements OnInit, OnDestroy {
  // Subject para controlar la destrucción de suscripciones y evitar memory leaks
  private destroy$ = new Subject<void>();

  // Título del formulario, id del videojuego y bandera de creación/actualización
  titleForm = 'Crear';
  idUsuario: number | null = null;
  isCreate = true;

  especialidadesList = signal<EspecialidadModel[]>([]);

  usuarioForm!: FormGroup;

  number4digits = /^\d{4}$/;
  number2decimals = /^[0-9]+[.,]{1,1}[0-9]{2,2}$/;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private vjService: UsuarioService,
    private especialidadService: EspecialidadService,
    private tecnicoService: TecnicoService,
    private tecnicoEspecialidadService: TecnicoEspecialidadService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadEspecialidades();

      this.route.params.pipe(takeUntil(this.destroy$)).subscribe(params => {
      this.idUsuario = params['id'] ?? null;
      this.isCreate = this.idUsuario === null;
      this.titleForm = this.isCreate ? 'Crear' : 'Actualizar';

      // Si hay id, cargar los datos del videojuego para actualizar
      if (this.idUsuario) {
        this.vjService
          .getById(this.idUsuario)
          .pipe(takeUntil(this.destroy$))
          .subscribe(data => this.patchFormValues(data));
      }
    }); 
  }
  initForm(): void {
    this.usuarioForm = this.fb.group({
      id: [null],
      nombre: [null, [Validators.required, Validators.minLength(2)]],
      correo: [null, [Validators.required, Validators.minLength(2), Validators.email]],
      contrasena_encriptada: [null, [Validators.required, Validators.minLength(2)]],
      rol: [null, [Validators.required]],
      ultimo_inicio_sesion: [null],
      carga_trabajo: [null],
      estado_disponibilidad: [null, Validators.required],
      especialidades: [[], Validators.required]
    })
  }

  private loadEspecialidades() {
    this.especialidadService.get().pipe(takeUntil(this.destroy$))
    .subscribe(data => this.especialidadesList.set(data));
  }

  private patchFormValues(data: UsuarioModel){
    this.usuarioForm.patchValue({
      id: data.id,
      nombre: data.nombre,
      correo: data.correo,
      contrasena_encriptada: data.contrasena_encriptada,
      rol: data.rol,
      ultimo_inicio_sesion: null,
      carga_trabajo: 0,
      estado_disponibilidad: data.estado_disponibilidad
    })
  }

submitUsuario() {
  this.usuarioForm.markAllAsTouched();

  if (!this.usuarioForm.valid) {
    console.log('Error en el formulario');
    return;
  }

  const payload = this.usuarioForm.value;

  const request$ = this.isCreate 
  ? this.vjService.create(payload): 
  this.vjService.update(payload);

  if(this.isCreate){
    request$
    .pipe(takeUntil(this.destroy$))
    .subscribe({
      next: (usuarioCreado) => {
        console.log("Guardado correctamente");
        this.router.navigate(['/tecnico']);

        const idUsuario = usuarioCreado.id;

        this.tecnicoService.create(idUsuario)

          .pipe(takeUntil(this.destroy$))
          .subscribe({
            next: () => {
              console.log("Técnico creado correctamente");
              this.router.navigate(['/tecnico']);
            },
            error: (err) => {
              console.error("Error creando el técnico", err);
            }
          });

        const especialidades: number[] = this.usuarioForm.value.especialidades || [];

        especialidades.forEach((idEspecialidad: number) => {
          this.tecnicoEspecialidadService
            .create(idUsuario, idEspecialidad)
            .pipe(takeUntil(this.destroy$))
            .subscribe();
        });

      },
      error: (err) => console.error(err)
    });
  }else {
    request$
    .pipe(takeUntil(this.destroy$))
    .subscribe({
      next: (usuarioActualizado) => {

        const idUsuario = usuarioActualizado.id;

        this.tecnicoEspecialidadService.deleteByTecnico(idUsuario)
          .pipe(takeUntil(this.destroy$))
          .subscribe({
            next: () => {
              console.log("Especialidades eliminadas");

              // Crear de nuevo las especialidades seleccionadas
              const especialidades: number[] = this.usuarioForm.value.especialidades || [];

              especialidades.forEach(idEspecialidad => {
                this.tecnicoEspecialidadService
                  .create(idUsuario, idEspecialidad)
                  .pipe(takeUntil(this.destroy$))
                  .subscribe();
              });

              console.log("Especialidades actualizadas correctamente");
              this.router.navigate(['/tecnico']);
            },
            error: (err) => console.error("Error eliminando especialidades", err)
          });

      },
      error: (err) => console.error(err)
    });

}
  
}

  onReset(){
    this.usuarioForm.reset();
  }
  onBack(){
    this.router.navigate(['/tecnicos']);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
