import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { CoreModule } from './core/core-module';
import { ShareModule } from './share/share-module';
import { HomeModule } from './home/home-module';
import { UsuarioModule } from './usuario/usuario-module';
import { NgxSonnerToaster } from 'ngx-sonner';
import {
  HTTP_INTERCEPTORS,
  provideHttpClient,
  withInterceptors,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { HttpErrorInterceptorService } from './share/interceptor/http-error-interceptor.service';
import { CategoriaModule } from './categoria/categoria-module';
import { TicketModule } from './ticket/ticket-module';
import { TecnicoModule } from './tecnico/tecnico-module';
import { AsignacionModule } from './asignacion/asignacion-module';

import { NotificacionModule } from './notificacion/notificacion-module';
import { HttpAuthInterceptorService } from './share/interceptor/http-auth-interceptor.service';
import { HistorialTicketModule } from './historial-ticket/historial-ticket-module';

@NgModule({
  declarations: [App],
  imports: [
    BrowserModule,
    NgxSonnerToaster,
    CoreModule,
    ShareModule,
    HomeModule,
    UsuarioModule,
    AppRoutingModule,
    NgxSonnerToaster,
    CategoriaModule,
    TicketModule,
    TecnicoModule,
    AsignacionModule,
    NotificacionModule,
    HistorialTicketModule,
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(withInterceptorsFromDi()),
    {
      provide: HTTP_INTERCEPTORS,
      useClass: HttpErrorInterceptorService,
      multi: true,
    },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: HttpAuthInterceptorService,
      multi: true,
    },
  ],
  bootstrap: [App],
})
export class AppModule {}
