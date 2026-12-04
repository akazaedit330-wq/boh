 import { Component, Input } from '@angular/core'; // <-- Input
@Component({
  imports: [],
  selector: 'app-user-item',
  styleUrl: './user-item.css',
  templateUrl: './user-item.html',
})
export class UserItem {
  @Input() name: string;          // <-- la proprietà name
  constructor() {
    this.name = 'ari'; // la imposta nel costruttore
    console.log('creato', this.name);
  }
}
