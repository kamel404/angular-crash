import { Component, signal, inject } from '@angular/core';
import { Button } from "../button/button";
import { UiService } from '../../services/ui';

@Component({
  selector: 'app-header',
  imports: [Button],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  private uiService = inject(UiService);
  protected readonly title = signal('Task Tracker');
  
  toggleAddTask(){
    this.uiService.toggleAddTask();
  }
}
