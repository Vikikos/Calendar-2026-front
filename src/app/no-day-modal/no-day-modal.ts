import { Component, inject, Input, signal } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  imports: [],
  selector: 'app-no-day-modal',
  styleUrl: './no-day-modal.css',
  templateUrl: './no-day-modal.html',
  standalone: true,
})
export class NoDayModal {
  private data = inject(MAT_DIALOG_DATA);
    public day = 0;

  isFlipped = signal(false);

  ngOnInit() {
    this.day = this.data.idDay;
  }

  toggleFlip(): void {
    this.isFlipped.update((v) => !v);
  }

  isCardBackVisible(): boolean {
    return this.isFlipped();
  }

  onClose(): void {
    this.isFlipped.set(false);
    // Emitir evento de cierre si lo usas dentro de un modal/diálogo
  }
}
