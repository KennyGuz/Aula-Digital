import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { Subject, takeUntil } from 'rxjs';
import { TicketModel } from '../../share/models/TicketModel';
import { TecnicoModel } from '../../share/models/TecnicoModel';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AsignacionService } from '../../share/services/api/asignacion.service';
import { TicketService } from '../../share/services/api/ticket.service';
import { TecnicoService } from '../../share/services/api/tecnico.service';
import { AsignacionModel } from '../../share/models/AsignacionesModel';
import { FileUploadService } from '../../share/services/api/file-upload.service';
import { NotificacionService } from '../../share/services/api/notificacion.service';

@Component({
  selector: 'app-asignacion-manual',
  standalone: false,
  templateUrl: './asignacion-manual.html',
  styleUrl: './asignacion-manual.css',
})
export class AsignacionManual implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

  ticketList = signal<TicketModel[]>([]);
  tecnicoList = signal<TecnicoModel[]>([]);

  asignacionForm!: FormGroup;

  currentFile?: File;
  preview = '';
  nameImage = 'image-not-found.jpg';
  previousImage: string | null = null;


  number4digits = /^\d{4}$/;
  number2decimals = /^[0-9]+[.,]{1,1}[0-9]{2,2}$/;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private vjService: AsignacionService,
    private ticketService: TicketService,
    private fileUploadService: FileUploadService,
    private tecnicoService: TecnicoService,
    private notificacionService: NotificacionService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadTickets();
    this.loadTecnicos();
  }

  private initForm(): void {
    this.asignacionForm = this.fb.group({
      id_ticket: [null, Validators.required],
      id_tecnico: [null, Validators.required],
      fecha_asignacion: [null, Validators.required],
      imagen: [this.nameImage],
      metodo: "Manual",
      justificacion: [null, Validators.required],
      id_regla_autotriage: [null],
    });
  }

  loadTickets() {
    this.ticketService
      .get()
      .pipe(takeUntil(this.destroy$))
      .subscribe((data) => {
        const ticketsPendientes = data.filter((ticket: any) => ticket.estado === 'Pendiente');

        this.ticketList.set(ticketsPendientes);
      });
  }

  loadTecnicos() {
    // Cargar todos los técnicos con sus especialidades
    this.tecnicoService
      .getAll()
      .pipe(takeUntil(this.destroy$))
      .subscribe((tecnicos: TecnicoModel[]) => {
        this.tecnicoList.set(tecnicos);
      });

    // Escuchar cuando el usuario seleccione un ticket
    this.asignacionForm
      .get('id_ticket')
      ?.valueChanges.pipe(takeUntil(this.destroy$))
      .subscribe((idTicket) => {
        if (!idTicket) {
          this.tecnicoList.set([]);
          return;
        }

        const ticketSeleccionado = this.ticketList().find((t) => t.id === Number(idTicket));

        if (!ticketSeleccionado) return;

        this.filtrarTecnicosPorCategoria(ticketSeleccionado.id_categoria);
      });
  }

  private filtrarTecnicosPorCategoria(idCategoria: number) {
    const tecnicosFiltrados = this.tecnicoList().filter((tecnico) => {
      return tecnico.tecnicoEspecialidad?.some((te: any) =>
        te.especialidad?.categoriaEspecialidad?.some((ce: any) => ce.id_categoria === idCategoria)
      );
    });

    this.tecnicoList.set(tecnicosFiltrados);
  }

  private patchFormValues(data: AsignacionModel) {
    this.asignacionForm.patchValue({
      id_ticket: data.id_ticket,
      id_tecnico: data.id_tecnico,
      fecha_asignacion: data.fecha_asignacion,
      metodo: "Manual",
      justificacion: data.justificacion,
      id_regla_autotriage: data.id_regla_autotriage,
    });
  }

  submitAsignacion(){
    this.asignacionForm.markAllAsTouched();

    if(this.asignacionForm.invalid){
      console.log("Error en el formulario");
      return;
    }

    const payload = {
      ...this.asignacionForm.value,
      id_ticket: Number(this.asignacionForm.value.id_ticket),
      id_tecnico: Number(this.asignacionForm.value.id_tecnico),
      fecha_asignacion: this.asignacionForm.value.fecha_asignacion,
      metodo: "Manual",
      justificacion: this.asignacionForm.value.justificacion,
      id_regla_autotriage: null,
    }

    console.log("Payload a enviar:", payload);

    this.vjService.create(payload)
  .pipe(takeUntil(this.destroy$))
  .subscribe({
    next: (resp: any) => {
      console.log("✅ Asignación creada");

      // ✅ CREAR NOTIFICACIÓN AUTOMÁTICA
      this.crearNotificacionAsignacion(
        payload.id_ticket,
        payload.id_tecnico
      );

      this.router.navigate(['/asignacion']);
    },
    error: error => console.error(error)
  });


  }

  onSelectFile(event: any) {
  const file = event.target.files[0];

  if (!file) return;

  this.currentFile = file;

  // ✅ Preview de la imagen
  const reader = new FileReader();
  reader.onload = (e: any) => {
    this.preview = e.target.result;
  };
  reader.readAsDataURL(file);
}
private crearNotificacionAsignacion(idTicket: number, idTecnico: number) {
  const notificacion = {
    tipo: "Asignación Manual",
    id_remitente: 1,
    id_destinatario: idTecnico,
    estado: "No Leida",
    mensaje: "Se le ha asignado el ticket #${idTicket} de forma manual"
  };

  this.notificacionService.create(notificacion as any)
    .pipe(takeUntil(this.destroy$))
    .subscribe({
      next: (resp) => console.log("✅ Notificación creada:", resp),
      error: (err) => console.error("❌ Error creando notificación:", err)
    });
}


  onReset(){
    this.asignacionForm.reset();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
