import { Injectable } from '@angular/core';
import { Torch } from '@capawesome/capacitor-torch';

@Injectable({
  providedIn: 'root',
})
export class AudioService {
  private audio = new Audio();

  constructor() {}

  async activarLinterna() {
    const available = await Torch.isAvailable();
    if (available.available) {
      await Torch.enable();
    }
  }

  async desactivarLinterna() {
    await Torch.disable();
  }

  reproducirAudio(url: string) {
    this.audio.src = url;
    this.audio.load();
    this.audio.play();
  }

  detenerAudio() {
    this.audio.pause();
    this.audio.currentTime = 0;
  }
}
