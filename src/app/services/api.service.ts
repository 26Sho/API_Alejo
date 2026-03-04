import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { API } from '../interface/api';

@Injectable({
  providedIn: 'root'
})
export class APIService {

  url: string;

  constructor(private http: HttpClient) {
    this.url = 'https://api.tvmaze.com/shows';
  }

  getNFLToday(){
    return this.http.get<API[]>(this.url);
  }
}