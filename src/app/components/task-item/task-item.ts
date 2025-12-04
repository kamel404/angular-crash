import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Task } from '../../Task';
import { faTimes } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeModule } from "@fortawesome/angular-fontawesome";
import { NgStyle, NgClass } from '@angular/common';

@Component({
  selector: 'app-task-item',
  imports: [FontAwesomeModule, NgStyle, NgClass],
  templateUrl: './task-item.html',
  styleUrl: './task-item.css',
})
export class TaskItem {
  faTimes = faTimes;
  @Input() task: Task | undefined;
  @Output() onDeleteTask: EventEmitter<Task> = new EventEmitter();
  @Output() onToggleReminder: EventEmitter<Task> = new EventEmitter();
  
  onDelete (task: Task | undefined) {
    this.onDeleteTask.emit(task);
  }

  onToggle (task: Task | undefined){
    this.onToggleReminder.emit(task);
  }
}
