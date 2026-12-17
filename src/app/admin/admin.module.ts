import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing.module';
import { PerfilComponent } from './componets/perfil/perfil.component';
import { ClienteComponent } from './componets/cliente/cliente.component';
import { InventarioModule } from './inventario/inventario.module';
import { LayoutComponent } from './layout/layout.component';

@NgModule({
  declarations: [
    PerfilComponent,
    ClienteComponent,
    LayoutComponent
  ],
  imports: [
    CommonModule,
    AdminRoutingModule,
    InventarioModule
  ]
})
export class AdminModule { }