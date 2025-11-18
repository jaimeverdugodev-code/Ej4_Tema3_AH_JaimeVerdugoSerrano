import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class SensoresService {
  constructor() {}

  getAcelerometro() {
    return { x: Math.random(), y: Math.random(), z: Math.random() };
  }

  getHumedad() {
    return Math.floor(Math.random() * 100);
  }

  getLuminosidad() {
    return Math.floor(Math.random() * 100);
  }
}
