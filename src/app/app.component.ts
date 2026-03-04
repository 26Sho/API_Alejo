import { Component, OnDestroy, OnInit } from '@angular/core';
import { API } from './interface/api';
import { map, Subscription } from 'rxjs';
import { APIService } from './services/api.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit, OnDestroy {
  apis: API[] = [];
  showSeries = true;
  private subscription: Subscription = new Subscription();

  constructor(private apiService: APIService) { }

  ngOnInit(): void {
    this.subscription = this.apiService
      .getNFLToday()
      .pipe(
        map((apis) => {
          return apis.map((API) => {
            return {
              id: API.id,
              name: API.name,
              language: API.language,
              genres: API.genres,
              status: API.status
            };
          });
        }),
      )
      .subscribe({
        next: (data) => {
          this.apis = data;
          console.log('Si cargo');
        },
        error: (error) => {
          console.log(error);
        },
        complete: () => {
          console.log('Proceso completo');
        },
      });
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  hideAPI() {
    this.showSeries = !this.showSeries;
  }
}