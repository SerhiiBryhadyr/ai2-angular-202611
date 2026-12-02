import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { forkJoin } from 'rxjs';
import { Task } from '../task';
import { Tasks as TasksService } from '../tasks';

@Component({
  selector: 'app-tasks',
  imports: [DatePipe, FormsModule],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css'
})
export class Tasks implements OnInit {
  tasks: Task[] = [];
  newTask: Task = {};

  constructor(
    private tasksService: TasksService,
  ) {
  }

  ngOnInit(): void {
    this.tasksService.index(false).subscribe(tasks => {
      this.tasks = tasks;
    });
  }

  addTask(): void {
    const title = this.newTask.title?.trim();
    if (!title) {
      return;
    }
    const task: Task = {
      title: title,
      deadline: this.newTask.deadline || undefined,
      completed: false,
      archived: false,
    };
    this.tasksService.post(task).subscribe(() => {
      this.newTask = {};
      this.ngOnInit();
    });
  }

  handleChange(task: Task): void {
    this.tasksService.put(task).subscribe();
  }

  archiveCompleted(): void {
    const requests = this.tasks
      .filter(task => task.completed)
      .map(task => this.tasksService.put({ ...task, archived: true }));
    if (!requests.length) {
      return;
    }
    forkJoin(requests).subscribe(() => {
      this.ngOnInit();
    });
  }
}
