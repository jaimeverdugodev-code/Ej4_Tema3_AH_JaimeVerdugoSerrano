import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { CamaraService } from '../../services/camara';

@Component({
  selector: 'app-camara',
  templateUrl: './camara.component.html',
  standalone: true,
  imports: [CommonModule, IonicModule],
})
export class CamaraComponent {
  foto: string | undefined;

  constructor(private camaraService: CamaraService) {}

  async tomarFoto() {
    this.foto = await this.camaraService.tomarFoto();
  }
}
