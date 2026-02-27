import { inject, Injectable } from '@angular/core';
import { Suggestion } from '../models/suggestion';
import { HttpClient } from '@angular/common/http';
import { UrlCodec } from '@angular/common/upgrade';

import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SuggestionService {



  URL = "http://localhost:3000/Suggestions";
  http=inject(HttpClient);


  //list!: Suggestion[]
  constructor() { }


  

  getAllsuggestions(): Observable<Suggestion[]> {
  return this.http.get<Suggestion[]>('http://localhost:3000/suggestions');
}


  addSugg(sugg:Suggestion){
    return this.http.post(this.URL, sugg);
  }

  getSuggById(id: number): Observable<Suggestion> {
  return this.http.get<Suggestion>(`http://localhost:3000/suggestions/${id}`);
}


  deleteSugg(id: number){
    return this.http.delete(`${this.URL}/${id}`);
  }

  updateSugg(sugg:Suggestion){
   return this.http.patch(`${this.URL}/${sugg.id}`, sugg);
  }
}
