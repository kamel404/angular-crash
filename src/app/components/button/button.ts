import { NgStyle } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { faPlus } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeModule } from "@fortawesome/angular-fontawesome";

@Component({
  selector: 'app-button',
  imports: [NgStyle, FontAwesomeModule],
  templateUrl: './button.html',
  styleUrl: './button.css',
})
export class Button {
  faPlus = faPlus;
  @Input() text: string | undefined;
  @Input() color: string | undefined;
  @Output() btnClick = new EventEmitter();

  onClick(){
    this.btnClick.emit();
  }
}
