import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

const API = 'http://localhost:5000/api/chat';

@Injectable({ providedIn: 'root' })
export class ChatService {
  constructor(private http: HttpClient) {}

  sendMessage(message: string, history: any[]): Observable<any> {
    return this.http.post(`${API}/send`, { message, history });
  }

  getHistory(): Observable<any> {
    return this.http.get(`${API}/history`);
  }
}
