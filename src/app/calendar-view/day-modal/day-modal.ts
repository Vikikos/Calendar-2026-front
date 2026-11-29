import { Component, inject, signal } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';

@Component({
  imports: [MatDialogModule, MatButtonModule],
  selector: 'app-day-modal',
  styleUrl: './day-modal.css',
  templateUrl: './day-modal.html',
  standalone: true,
})
export class DayModal {
  public dialogRef = inject(MatDialogRef<DayModal>);
  private data = inject(MAT_DIALOG_DATA);
  public movie: any;
  public day = 0;
  public isFlipped = signal(false);
  public isCardBackVisible = signal(false);

  ngOnInit() {
    this.movie = this.data.movie;
    this.day = this.data.idDay;
  }

  toggleFlip() {
    this.isFlipped.update(flipped => !flipped);
    this.isCardBackVisible.update(visible => !visible);
  }

  onClose(): void {
    this.dialogRef.close();
  }
}
