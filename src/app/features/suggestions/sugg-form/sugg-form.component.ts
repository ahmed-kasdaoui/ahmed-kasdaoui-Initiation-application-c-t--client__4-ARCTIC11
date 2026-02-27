import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Suggestion } from '../../../models/suggestion';
import { SuggestionService } from '../../../shared/suggestion.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sugg-form',
  templateUrl: './sugg-form.component.html',
  styleUrl: './sugg-form.component.css',
})
export class SuggFormComponent {


  sugg!:Suggestion;
  
constructor(private suggS: SuggestionService,
  private R:Router)
{}

  suggForm= new FormGroup({

        id:new FormControl(0),
        title:new FormControl('', [Validators.required, Validators.minLength(3)]),
        description:new FormControl('', [Validators.required, Validators.minLength(10)]),
        category:new FormControl('', Validators.required),
        date:new FormControl(new Date(), Validators.required),
        status:new FormControl('pending'),
        nbrLike:new FormControl(0)  
      })

  get title(){
    return this.suggForm.get('title');
  }


getFormValues(){
 
this.suggForm.controls['id'].patchValue(Math.floor(Math.random() * 1000))
this.sugg= this.suggForm.value as Suggestion;
console.log(this.sugg);
this.suggS.addSugg(this.sugg);
this.R.navigate(['/suggestions'])
}
}
