import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Person } from '../person';
import { PersonLs } from '../person-ls';

@Component({
  selector: 'app-list',
  imports: [RouterLink],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List implements OnInit {
  private readonly personLs = inject(PersonLs);
  readonly people = signal<Person[]>([]);

  ngOnInit(): void {
    this.people.set(this.personLs.getAll());
  }

  delete(index: number): void {
    if (confirm('Are you sure?')) {
      this.personLs.deletePerson(index);
      this.people.set(this.personLs.getAll());
    }
  }
}
