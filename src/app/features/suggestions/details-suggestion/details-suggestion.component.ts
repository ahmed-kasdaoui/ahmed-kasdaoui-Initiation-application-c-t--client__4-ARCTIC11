import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Suggestion } from '../../../models/suggestion';
import { SuggestionService } from '../../../shared/suggestion.service';

@Component({
  selector: 'app-details-suggestion',
  templateUrl: './details-suggestion.component.html',
  styleUrl: './details-suggestion.component.css'
})
export class DetailsSuggestionComponent {

  constructor(private route: ActivatedRoute, private r: Router){}
id!:number;
sugg!:Suggestion | undefined;
options:any[]=[];
suggestions!: Suggestion[]; 
searchTerm: string = '';
suggS=inject(SuggestionService);

ngOnInit(){
   // this.recupererId();
    this.route.params.subscribe(data => this.id = data['param']);
    this.route.queryParams.subscribe(data => this.options.push(data));
    console.log(this.options);

  //this.sugg = this.suggS.getSuggById(this.id);
  this.suggS.getSuggById(this.id).subscribe(data => {
  this.sugg = data;
});

  }
  like(id: number): void {
    const suggestion = this.suggestions.find(s => s.id === id);
    if (suggestion) {
      suggestion.nbrLike++;
    } 
  }
  // recupererId(){
  // this.id = this.route.snapshot.params['param'];
  // }

  

  back(){
    this.r.navigate(['suggestions']);
    
  }
}
