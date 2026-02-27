import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Suggestion } from '../../../models/suggestion';
import { SuggestionService } from '../../../core/Services/suggestion.service';

@Component({
  selector: 'app-details-suggestion',
  templateUrl: './details-suggestion.component.html',
  styleUrl: './details-suggestion.component.css'
})
export class DetailsSuggestionComponent implements OnInit {

  id!: number;
  sugg!: Suggestion;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private service: SuggestionService
  ) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.params['id']);
    this.service.getSuggestionById(this.id).subscribe(data => {
      this.sugg = data;
    });
  }

  delete(): void {
    this.service.deleteSuggestion(this.id).subscribe(() => {
      this.router.navigate(['/suggestions']);
    });
  }

  update(): void {
    this.router.navigate(['/suggestions/edit', this.id]);
  }

  back(): void {
    this.router.navigate(['/suggestions']);
  }
}
