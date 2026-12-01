import { Component, inject, signal } from '@angular/core';
import { CalendarService } from './calendar-service/calendar-service';
import { defer, Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { DayModal } from './day-modal/day-modal';
import { AuthService } from '../auth/auth-service/auth-service';
import { NoDayModal } from '../no-day-modal/no-day-modal';

@Component({
  imports: [CommonModule, RouterLink],
  selector: 'app-calendar-view',
  styleUrl: './calendar-view.css',
  templateUrl: './calendar-view.html',
})
export class CalendarView {
  public isFilterMenuOpen = signal(false);
  private todayDayNumber: number = new Date().getDate();
  private isDecember: boolean = new Date().getMonth() === 11;
  private dialog = inject(MatDialog);

  public days = new Array(24).fill({
    day: 1
  });

  private calendarService = inject(CalendarService);
  private authService = inject(AuthService);

  movies$: Observable<any[]> = defer(() =>
    this.authService.isLoggedIn()
      ? this.calendarService.getUserMovies()
      : this.calendarService.getPublicMovies()
  );

  ngOnInit() {
    console.log(this.authService.token());
  }

  toogleFilterMenu() {
    this.isFilterMenuOpen.update(value => !value);
  }

  isDayUnlocked(day: number): boolean {
    return this.isDecember && day <= this.todayDayNumber;
  }

  viewDay(idDay: number, movie: any) {
    console.log(this.isDayUnlocked(idDay))
    if(this.isDayUnlocked(idDay)) {
      const dialogRef = this.dialog.open(DayModal, {
        panelClass: 'transparent-dialog-panel',
        backdropClass: 'dialog-backDrop',
        data: { movie, idDay },
        width: '650px',
        maxWidth: '650px',
      });
      dialogRef.afterClosed().subscribe(resultado => {
        console.log('dia marcado como visto');
      });
    } else {
      const dialogRef = this.dialog.open(NoDayModal, {
        panelClass: 'transparent-dialog-panel',
        backdropClass: 'dialog-backDrop',
        data: { idDay },
        width: '650px',
        maxWidth: '650px',
      });
      dialogRef.afterClosed().subscribe(resultado => {
        console.log('dia no visto');
      });
    }
  }
}
