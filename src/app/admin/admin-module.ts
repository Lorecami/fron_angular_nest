import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing-module';
import { Cliente } from './components/cliente/cliente';
import { Perfil } from '../auth/components/perfil/perfil';
import { Layout } from './layout/layout';


@NgModule({
  declarations: [
    Cliente,
    Layout
  ],
  imports: [
    CommonModule,
    AdminRoutingModule
  ]
})
export class AdminModule { }
