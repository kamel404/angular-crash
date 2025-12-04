import { Component, Output, EventEmitter, inject, OnInit } from '@angular/core';
import { Task } from '../../Task';
import { FormsModule } from '@angular/forms';
import { UiService } from '../../services/ui';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-add-task',
  imports: [FormsModule],
  templateUrl: './add-task.html',
  styleUrl: './add-task.css',
})
export class AddTask implements OnInit {
  private uiService = inject(UiService);
  text: string | undefined;
  day: string | undefined;
  reminder: boolean = false;
  showAddTask: boolean = false;
  subscription: Subscription | undefined;
  @Output() onAddTask: EventEmitter<Task> = new EventEmitter();

  ngOnInit(): void {
    this.subscription = this.uiService.onToggle().subscribe((value) => this.showAddTask = value);
  }

  onSubmit(){
    if(!this.text){
      alert("Please add a task!");
      return;
    }
  
    const newTask = {
      text: this.text,
      day: this.day || '',
      reminder: this.reminder,
    }

    this.onAddTask.emit(newTask)

    this.text = '';
    this.day = '';
    this.reminder = false;
  }
}
