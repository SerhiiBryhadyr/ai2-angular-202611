import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Person } from '../person';
import { PersonLs } from '../person-ls';

@Component({
  selector: 'app-add-person',
  imports: [FormsModule],
  templateUrl: './add-person.html',
  styleUrl: './add-person.css',
})
export class AddPerson {
  private readonly personLs = inject(PersonLs);
  private readonly router = inject(Router);
  person: Person = {
    address: {}
  };

  save(): void {
    this.personLs.addPerson(this.person);
    this.router.navigate(['/list']);
  }
}
