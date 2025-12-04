import { Component, OnInit, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { Task } from '../../Task';
import { TaskItem } from "../task-item/task-item";
import { TaskService } from '../../services/task.service';
import { AddTask } from "../add-task/add-task";

@Component({
  selector: 'app-tasks',
  imports: [TaskItem, AddTask],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks implements OnInit {
  private taskService = inject(TaskService);
  tasks = signal<Task[]>([]);

  ngOnInit(): void {
    this.taskService.getTasks().subscribe((tasks) => this.tasks.set(tasks));
  }

  deleteTask(task: Task) {
    this.taskService.deleteTask(task).subscribe(() => {this.tasks.update(tasks => tasks.filter(t => t.id !== task.id))});
  }

  toggleReminder(task: Task) {
    task.reminder = !task.reminder;
    this.taskService.updateReminder(task).subscribe();
  }

  addTask(task: Task) {
    this.taskService.addTask(task).subscribe((task) => {
      this.tasks.update(tasks => [...tasks, task]);
    });
  }
}
