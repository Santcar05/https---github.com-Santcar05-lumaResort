import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header-component/header-component';
import { BannerLandingPageComponent } from './banner-landing-page-component/banner-landing-page-component';
import { DescubrimientoComponent } from './descubrimiento-component/descubrimiento-component';
import { CatalogoServiciosComponent } from './catalogo-servicios-component/catalogo-servicios-component';
import { ActividadesComponent } from './actividades-component/actividades-component';
import { CarruselTiposHabitacionComponent } from './carrusel-tipos-habitacion-component/carrusel-tipos-habitacion-component';
import { TestimoniosComponent } from './testimonios-component/testimonios-component';
@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    HeaderComponent,
    BannerLandingPageComponent,
    DescubrimientoComponent,
    CatalogoServiciosComponent,
    ActividadesComponent,
    CarruselTiposHabitacionComponent,
    TestimoniosComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('lumaResortAngular');
}
