import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { Subject, takeUntil } from 'rxjs';
import { CategoriaModel } from '../../share/models/CategoriaModel';
import { EtiquetaModel } from '../../share/models/EtiquetaModel';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TicketService } from '../../share/services/api/ticket.service';
import { EtiquetaService } from '../../share/services/api/etiqueta.service';
import { TicketModel } from '../../share/models/TicketModel';
import { CategoriaService } from '../../share/services/api/categotia.service';

@Component({
  selector: 'app-ticket-form',
  standalone: false,
  templateUrl: './ticket-form.html',
  styleUrl: './ticket-form.css',
})
export class TicketForm implements OnInit, OnDestroy{

  private destroy$ = new Subject<void>();

  // Título del formulario, id del videojuego y bandera de creación/actualización
  titleForm = 'Crear';
  idVideojuego: number | null = null;
  isCreate = true;

  etiquetasList = signal<EtiquetaModel[]>([]);
  categoriasList = signal<CategoriaModel[]>([]);
  
  private idUsuario = 1;

  ticketForm!: FormGroup

  number4digits = /^\d{4}$/;
  number2decimals = /^[0-9]+[.,]{1,1}[0-9]{2,2}$/;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private vjService: TicketService,
    private categoriaService: CategoriaService,
    private etiquetaService: EtiquetaService
  ) { }


  ngOnInit(): void {
    this.initForm();
    this.loadEtiquetas();
    this.loadCategorias();
  }

  private initForm(): void{
    this.ticketForm = this.fb.group({
      id:[null],
      titulo: [null, Validators.required],
      descripcion: [null, Validators.required],
      fecha_creacion: [null],
      estado: [null],
      prioridad: [null, Validators.required],
      id_solicitante: [null],
      id_categoria: [null],
      fecha_cierre: [null],
      etiqueta: [null, Validators.required],
    })
  }

  loadEtiquetas(){
    this.etiquetaService.get().pipe(takeUntil(this.destroy$))
      .subscribe(data => this.etiquetasList.set(data));
  }

  loadCategorias(){
    this.categoriaService.get().pipe(takeUntil(this.destroy$))
      .subscribe(data => this.categoriasList.set(data));
  }

  private patchFormValues(data: TicketModel){
    this.ticketForm.patchValue({
      id: data.id,
      titulo: data.titulo,
      descripcion: data.descripcion,
      fecha_creacion: new Date(),
      estado: "Pendiente",
      prioridad: data.prioridad,
      id_solicitante: this.idUsuario,
      id_categoria: data.id_categoria,
      fecha_cierre: null,
    })
  }

submitTicket(){
  this.ticketForm.markAllAsTouched();

  if(this.ticketForm.invalid){
    console.log("Error en el formulario");
    return;
  }

  const idEtiquetaSeleccionada = this.ticketForm.get('etiqueta')?.value;

  if(!idEtiquetaSeleccionada){
    console.error("No se seleccionó una etiqueta");
    return;
  }

  const categoriaEncontrada = this.categoriasList().find(categoria =>
    categoria.categoriaEtiqueta.some(categoriaEtiqueta => categoriaEtiqueta.id_etiqueta === idEtiquetaSeleccionada)
  );

  if(!categoriaEncontrada){
    console.error("No se encontro la etiqueta");
    return;
  }

  const payload = {
    ...this.ticketForm.value,
    id_categoria: categoriaEncontrada.id,
    id_solicitante: this.idUsuario,
    fecha_creacion: new Date(),
    estado: 'Pendiente',
  };

  console.log("Payload a enviar:", payload);

  this.vjService.create(payload)
    .pipe(takeUntil(this.destroy$))
    .subscribe({
      next: () => {
        console.log("Ticket creado");
        this.router.navigate(['/ticket']);
      },
      error: error => console.error(error)
    });
}


  onReset(){
    this.ticketForm.reset();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
