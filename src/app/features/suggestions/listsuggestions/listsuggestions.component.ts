import { Component, inject } from '@angular/core';
import { Suggestion } from '../../../models/suggestion';
import { SuggestionService } from '../../../shared/suggestion.service';

@Component({
  selector: 'app-listsuggestions',
  templateUrl: './listsuggestions.component.html',
  styleUrl: './listsuggestions.component.css',
 // providers:[SuggestionService]
})
export class ListsuggestionsComponent {

  suggestions!: Suggestion[];

  suggS = inject( SuggestionService);


  ngOnInit(){
    //this.suggestions= this.suggS.getAllsuggestions();
    this.suggS.getAllsuggestions().subscribe(data => {
  this.suggestions = data;
});

  }
searchTerm: string = '';

  like(id: number): void {
    const suggestion = this.suggestions.find(s => s.id === id);
    if (suggestion) {
      suggestion.nbrLike++;
    } 
  }
}
