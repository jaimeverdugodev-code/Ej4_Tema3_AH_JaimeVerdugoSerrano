import { Component, EventEmitter, Output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { SensoresService } from '../../services/sensores';

@Component({
  selector: 'app-sensores',
  templateUrl: './sensores.component.html',
  standalone: true,
  imports: [CommonModule, IonicModule],
})
export class SensoresComponent implements OnInit {
  acelerometro: any = { x: 0, y: 0, z: 0 };
  humedad: number = 0;
  luminosidad: number = 100;

  @Output() luminosityLow = new EventEmitter<void>();

  constructor(private sensoresService: SensoresService) {}

  ngOnInit() {
    setInterval(() => {
      this.acelerometro = this.sensoresService.getAcelerometro();
      this.humedad = this.sensoresService.getHumedad();
      this.luminosidad = this.sensoresService.getLuminosidad();

      if (this.luminosidad < 30) {
        this.luminosityLow.emit();
      }
    }, 2000);
  }
}
