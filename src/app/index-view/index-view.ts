import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-index-view',
  styleUrl: './index-view.css',
  templateUrl: './index-view.html',
  host: {
    class: 'flex-1 flex justify-center items-center'
  }
})
export class IndexView {}
