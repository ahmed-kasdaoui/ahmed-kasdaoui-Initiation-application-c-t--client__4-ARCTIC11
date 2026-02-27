import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Suggestion } from '../../../models/suggestion';
import { SuggestionService } from '../../../core/Services/suggestion.service';

@Component({
  selector: 'app-add-suggestion',
  templateUrl: './add-suggestion.component.html',
  styleUrl: './add-suggestion.component.css'
})
export class AddSuggestionComponent implements OnInit {

  isEditMode = false;
  suggestion: Suggestion = {
    id: 0,
    title: '',
    description: '',
    category: '',
    date: new Date(),
    status: '',
    nbrLike: 0
  };

  constructor(
    private service: SuggestionService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    if (id) {
      this.isEditMode = true;
      this.service.getSuggestionById(Number(id)).subscribe(data => {
        this.suggestion = data;
      });
    }
  }

  save(form: NgForm): void {
    if (form.invalid) return;
    if (this.isEditMode) {
      this.service.updateSuggestion(this.suggestion.id, this.suggestion).subscribe(() => {
        this.router.navigate(['/suggestions']);
      });
    } else {
      this.service.addSuggestion(this.suggestion).subscribe(() => {
        this.router.navigate(['/suggestions']);
      });
    }
  }
}
