import { Component, EventEmitter, Output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { GpsService } from '../../services/gps';

@Component({
  selector: 'app-gps',
  templateUrl: './gps.component.html',
  standalone: true,
  imports: [CommonModule, IonicModule],
})
export class GPSComponent implements OnInit {
  lat!: number;
  lng!: number;

  @Output() locationChange = new EventEmitter<{ lat: number; lng: number }>();

  constructor(private gpsService: GpsService) {}

  ngOnInit() {
    setInterval(async () => {
      const position = await this.gpsService.getCurrentPosition();
      this.lat = position.coords.latitude;
      this.lng = position.coords.longitude;
      this.locationChange.emit({ lat: this.lat, lng: this.lng });
    }, 2000);
  }
}
