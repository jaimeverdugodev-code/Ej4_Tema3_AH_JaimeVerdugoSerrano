import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { GPSComponent } from './components/gps/gps.component';
import { SensoresComponent } from './components/sensores/sensores.component';
import { CamaraComponent } from './components/camara/camara.component';
import { AudioService } from './services/audio';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: true,
  imports: [CommonModule, IonicModule, GPSComponent, SensoresComponent, CamaraComponent],
})
export class AppComponent {
  eurekaText = '';

  constructor(private audioService: AudioService) {}

  async onLuminosityLow() {
    this.eurekaText = 'Eureka';
    await this.audioService.activarLinterna();
    this.audioService.reproducirAudio('assets/micancion.mp3');
  }

  onLocationChange(coords: { lat: number; lng: number }) {
    console.log('Ubicación:', coords);
  }
}
