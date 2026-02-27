import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Suggestion } from '../../../models/suggestion';
import { SuggestionService } from '../../../core/Services/suggestion.service';

@Component({
  selector: 'app-listsuggestions',
  templateUrl: './listsuggestions.component.html',
  styleUrl: './listsuggestions.component.css',
})
export class ListsuggestionsComponent implements OnInit {

  suggestions: Suggestion[] = [];
  searchTerm: string = '';

  constructor(private service: SuggestionService, private router: Router) {}

  ngOnInit(): void {
    this.loadSuggestions();
  }

  loadSuggestions(): void {
    this.service.getAllsuggestions().subscribe(data => {
      this.suggestions = data;
    });
  }

  delete(id: number): void {
    this.service.deleteSuggestion(id).subscribe(() => {
      this.loadSuggestions();
    });
  }

  like(id: number): void {
    const suggestion = this.suggestions.find(s => s.id === id);
    if (suggestion) {
      const newLikes = suggestion.nbrLike + 1;
      this.service.updateLikes(id, newLikes).subscribe(updated => {
        suggestion.nbrLike = updated.nbrLike;
      });
    }
  }
}
