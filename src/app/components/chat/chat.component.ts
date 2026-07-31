import { Component, OnInit } from '@angular/core';
import { ChatService } from '../../services/chat.service';

interface ChatBubble {
  role: 'user' | 'assistant';
  content: string;
  level?: string;
}

@Component({ standalone: false,
  selector: 'app-chat',
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.css']
})
export class ChatComponent implements OnInit {
  messages: ChatBubble[] = [];
  draft = '';
  loading = false;
  currentLevel = 'low';

  constructor(private chatService: ChatService) {}

  ngOnInit() {
    this.chatService.getHistory().subscribe((history: any[]) => {
      this.messages = history.map(h => ({
        role: h.sender === 'user' ? 'user' : 'assistant',
        content: h.message
      }));
    });
  }

  send() {
    const text = this.draft.trim();
    if (!text || this.loading) return;

    this.messages.push({ role: 'user', content: text });
    this.draft = '';
    this.loading = true;

    const historyPayload = this.messages
      .slice(-10)
      .map(m => ({ role: m.role === 'user' ? 'user' : 'assistant', content: m.content }));

    this.chatService.sendMessage(text, historyPayload).subscribe({
      next: (res: any) => {
        this.currentLevel = res.analysis.level;
        this.messages.push({ role: 'assistant', content: res.reply, level: res.analysis.level });
        this.loading = false;
      },
      error: () => {
        this.messages.push({ role: 'assistant', content: 'Sorry, something went wrong. Please try again.' });
        this.loading = false;
      }
    });
  }
}
