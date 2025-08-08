// chat.component.ts
import { Component, OnInit, OnDestroy } from '@angular/core';
import { WebSocketService } from '../../services/web-socket.service';
import { Subscription } from 'rxjs';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { expandCollapse } from './expandCollapse';

@Component({
  selector: 'app-chat',
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.css'],
  standalone: true,
  animations: [ expandCollapse ],
  imports: [
      CommonModule,
      FormsModule
    ],
})
export class ChatComponent implements OnInit, OnDestroy {
  messages: Array<{ sender: string, avatar?: string, text: string, time: Date }> = [{text: 'Welcome to the chat!', sender: 'system', time: new Date() }];
  newMsg = '';
  currentUser = 'me';
  isOpen = false;
  sub: Subscription = new Subscription();

  constructor(private ws: WebSocketService) {}

  toggleChat() {
    this.isOpen = !this.isOpen;
  }

  ngOnInit() {
    this.sub = this.ws.messages$().subscribe(msg => {
      this.messages.push(msg);
      setTimeout(() => {
        const el = document.querySelector('.messages-container');
        el?.scrollTo(0, el.scrollHeight);
      }, 0);
    });
  }

  send() {
    if (!this.newMsg) return;
    const msg = { sender: 'me', text: this.newMsg, time: new Date(), avatar: null };
    this.ws.sendMessage(msg);
    this.newMsg = '';
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
    this.ws.close();
  }
}
